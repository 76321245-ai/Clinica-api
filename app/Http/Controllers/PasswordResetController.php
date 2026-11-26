<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;

class PasswordResetController extends Controller
{
    // Muestra el formulario donde se escribe el correo
    public function showForgotForm()
    {
        return view('auth.forgot-password');
    }

    // Envía el enlace de recuperación al correo
    public function sendResetLink(Request $request)
    {
        $request->validate(
            ['email' => 'required|email'],
            [
                'email.required' => 'Escribe tu correo electrónico.',
                'email.email' => 'Escribe un correo válido, por ejemplo nombre@correo.com.',
            ]
        );

        $status = Password::sendResetLink($request->only('email'));

        if ($status === Password::RESET_LINK_SENT) {
            return back()->with('status', 'Te enviamos el enlace de recuperación a tu correo.');
        }

        if ($status === Password::RESET_THROTTLED) {
            return back()->withErrors(['email' => 'Espera un momento antes de volver a intentarlo.'])->onlyInput('email');
        }

        return back()->withErrors([
            'email' => 'No pudimos enviar el enlace. Verifica el correo ingresado.',
        ])->onlyInput('email');
    }

    // Muestra el formulario para escribir la nueva contraseña
    public function showResetForm(Request $request, string $token)
    {
        return view('auth.reset-password', [
            'token' => $token,
            'email' => $request->query('email'),
        ]);
    }

    // Guarda la nueva contraseña
    public function resetPassword(Request $request)
    {
        $request->validate(
            [
                'token' => 'required',
                'email' => 'required|email',
                'password' => 'required|min:8|confirmed',
            ],
            [
                'email.required' => 'Escribe tu correo electrónico.',
                'email.email' => 'Escribe un correo válido, por ejemplo nombre@correo.com.',
                'password.required' => 'Escribe la nueva contraseña.',
                'password.min' => 'La contraseña debe tener al menos 8 caracteres.',
                'password.confirmed' => 'Las contraseñas no coinciden.',
            ]
        );

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(60),
                ])->save();

                event(new PasswordReset($user));
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return redirect()->route('login')->with('status', 'Tu contraseña fue restablecida. Ya puedes iniciar sesión.');
        }

        return back()->withErrors([
            'email' => 'El enlace no es válido o ya venció. Solicita uno nuevo.',
        ])->onlyInput('email');
    }
}
