<!DOCTYPE html>
<html lang="es">
<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Iniciar Sesión - Clínica Odontológica</title>

    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

</head>

<body>

<div class="login-container">

    <div class="login-box">

        <div class="logo">
            <i class="fa-solid fa-heart-circle-plus"></i>
            <h2>CLÍNICA ODONTOLÓGICA</h2>
        </div>

        @if ($errors->any())
            <div class="alert-error">
                {{ $errors->first() }}
            </div>
        @endif

        <form method="POST" action="{{ route('login') }}">

            @csrf

            <label>Correo</label>
            <input type="email" name="email" value="{{ old('email') }}" required autofocus>

            <label>Contraseña</label>
            <input type="password" name="password" required>

            <br><br>

            <button type="submit" class="btn edit">
                Iniciar Sesión
            </button>

        </form>

    </div>

</div>

</body>
</html>