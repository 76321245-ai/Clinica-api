<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index()
    {
        $users = User::with(['odontologo', 'paciente'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json($users, 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:100|unique:users,email',
            'password' => 'required|string|min:6',
            'rol' => 'required|in:administrador,odontologo,paciente',
            'idodontologo' => 'nullable|string|max:4',
            'idpaciente' => 'nullable|numeric',
        ]);

        $userData = [
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'rol' => $request->rol,
            'idodontologo' => $request->rol === 'odontologo' ? $request->idodontologo : null,
            'idpaciente' => $request->rol === 'paciente' ? $request->idpaciente : null,
        ];

        $user = User::create($userData);

        return response()->json([
            'mensaje' => 'Usuario creado exitosamente',
            'data' => $user->load(['odontologo', 'paciente'])
        ], 201);
    }

    public function show(string $id)
    {
        $user = User::with(['odontologo', 'paciente'])->findOrFail($id);

        return response()->json($user, 200);
    }

    public function update(Request $request, string $id)
    {
        $user = User::findOrFail($id);

        $request->validate([
            'name' => 'sometimes|required|string|max:100',
            'email' => 'sometimes|required|email|max:100|unique:users,email,' . $id,
            'password' => 'nullable|string|min:6',
            'rol' => 'sometimes|required|in:administrador,odontologo,paciente',
            'idodontologo' => 'nullable|string|max:4',
            'idpaciente' => 'nullable|numeric',
        ]);

        $userData = [
            'name' => $request->name ?? $user->name,
            'email' => $request->email ?? $user->email,
            'rol' => $request->rol ?? $user->rol,
        ];

        if ($request->filled('password')) {
            $userData['password'] = Hash::make($request->password);
        }

        if ($request->has('rol')) {
            $userData['idodontologo'] = $request->rol === 'odontologo' ? $request->idodontologo : null;
            $userData['idpaciente'] = $request->rol === 'paciente' ? $request->idpaciente : null;
        }

        $user->update($userData);

        return response()->json([
            'mensaje' => 'Usuario actualizado correctamente',
            'data' => $user->fresh(['odontologo', 'paciente'])
        ], 200);
    }

    public function destroy(string $id)
    {
        if (auth()->check() && auth()->id() == $id) {
            return response()->json([
                'error' => 'No puedes eliminar tu propia cuenta en uso.'
            ], 422);
        }

        $user = User::findOrFail($id);

        // Protección para no quedarse sin administradores
        if ($user->rol === 'administrador' && User::where('rol', 'administrador')->count() <= 1) {
            return response()->json([
                'error' => 'No puedes eliminar el único administrador del sistema.'
            ], 422);
        }

        $user->delete();

        return response()->json([
            'mensaje' => 'Usuario eliminado correctamente'
        ], 200);
    }
}
