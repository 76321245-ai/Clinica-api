<!DOCTYPE html>
<html lang="es">
<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>@yield('titulo', 'Clínica Odontológica')</title>

    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

    @stack('estilos')

</head>

<body>

<div class="container">

    <aside class="sidebar">

        <div class="logo">
            <i class="fa-solid fa-heart-circle-plus"></i>
            <h2>CLÍNICA ODONTOLÓGICA</h2>
        </div>

        <ul>

            <li class="{{ request()->routeIs('dashboard') ? 'active' : '' }}">
                <a href="{{ route('dashboard') }}">
                    <i class="fa fa-home"></i>
                    Dashboard
                </a>
            </li>

            <li class="{{ request()->routeIs('pacientes') ? 'active' : '' }}">
                <a href="{{ route('pacientes') }}">
                    <i class="fa fa-users"></i>
                    Pacientes
                </a>
            </li>

            <li class="{{ request()->routeIs('odontologos') ? 'active' : '' }}">
                <a href="{{ route('odontologos') }}">
                    <i class="fa fa-user-doctor"></i>
                    Odontólogos
                </a>
            </li>

            <li class="{{ request()->routeIs('citas') ? 'active' : '' }}">
                <a href="{{ route('citas') }}">
                    <i class="fa fa-calendar"></i>
                    Citas
                </a>
            </li>

            <li class="{{ request()->routeIs('tratamientos') ? 'active' : '' }}">
                <a href="{{ route('tratamientos') }}">
                    <i class="fa fa-file-medical"></i>
                    Tratamientos
                </a>
            </li>

            <li class="{{ request()->routeIs('pagos') ? 'active' : '' }}">
                <a href="{{ route('pagos') }}">
                    <i class="fa fa-money-bill"></i>
                     Pagos
               </a>
            </li>

        </ul>
        
<form method="POST" action="{{ route('logout') }}" style="padding: 20px;">
    @csrf
    <button type="submit" class="btn delete" style="width: 100%;">
        <i class="fa fa-right-from-bracket"></i>
        Cerrar sesión
    </button>
</form>

    </aside>

    <main class="main-content">

        <header class="top-bar">
            <h1>@yield('titulo_pagina')</h1>
        </header>

        @yield('content')

    </main>

</div>

@stack('scripts')

</body>
</html>