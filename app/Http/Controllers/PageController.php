<?php

namespace App\Http\Controllers;

class PageController extends Controller
{
    public function dashboard()
    {
        return view('dashboard');
    }

    public function pacientes()
    {
        return view('pacientes.index');
    }

    public function odontologos()
    {
    return view('odontologos.index');
    }

    public function citas()
    {
    return view('citas.index');
    }

    public function tratamientos()
    {
    return view('tratamientos.index');
    }

    public function pagos()
    {
    return view('pagos.index');
    }
}