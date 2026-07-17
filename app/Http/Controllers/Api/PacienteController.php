<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Paciente;
use Illuminate\Http\Request;

class PacienteController extends Controller
{
    // Listar todos los pacientes
    public function index()
    {
        return response()->json(Paciente::all(), 200);
    }

    // Registrar un nuevo paciente
    public function store(Request $request)
    {
        $request->validate([
            'idpaciente'   => 'required|numeric',
            'nompaciente'  => 'required|string|max:40',
            'direccion'    => 'required|string|max:40',
            'telefono'     => 'required|string|max:15|unique:paciente,telefono',
            'dni'          => 'required|numeric',
            'correo'       => 'nullable|email|max:50'
        ]);

        $datos = $request->only([
            'idpaciente',
            'nompaciente',
            'direccion',
            'telefono',
            'dni',
            'correo'
        ]);

        $paciente = Paciente::create($datos);

        return response()->json([
            'mensaje' => 'Paciente registrado correctamente',
            'data' => $paciente
        ], 201);
    }

    // Buscar un paciente por ID
    public function show(string $id)
    {
        $paciente = Paciente::findOrFail($id);

        return response()->json($paciente, 200);
    }

    // Actualizar un paciente
    public function update(Request $request, string $id)
    {
        $paciente = Paciente::findOrFail($id);

        $request->validate([
            'nompaciente'  => 'sometimes|required|string|max:40',
            'direccion'    => 'sometimes|required|string|max:40',
            'telefono'     => 'sometimes|required|string|max:15|unique:paciente,telefono,' . $id . ',idpaciente',
            'dni'          => 'sometimes|required|numeric',
            'correo'       => 'nullable|email|max:50'
        ]);

        $datos = $request->only([
            'nompaciente',
            'direccion',
            'telefono',
            'dni',
            'correo'
        ]);

        $paciente->update($datos);

        return response()->json([
            'mensaje' => 'Paciente actualizado correctamente',
            'data' => $paciente
        ], 200);
    }

    // Eliminar un paciente
    public function destroy(string $id)
    {
        $paciente = Paciente::findOrFail($id);

        $paciente->delete();

        return response()->json([
            'mensaje' => 'Paciente eliminado correctamente'
        ], 200);
    }
}