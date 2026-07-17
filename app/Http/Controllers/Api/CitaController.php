<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cita;
use Illuminate\Http\Request;

class CitaController extends Controller
{
    public function index()
{
    return response()->json(Cita::with(['paciente', 'odontologo'])->get(), 200);
}

    public function store(Request $request)
    {
        $request->validate([
            'idcita' => 'required|string|max:4',
            'idodontologo' => 'required|string|max:4',
            'idpaciente' => 'required|numeric',
            'fecha' => 'required|date',
            'hora' => 'required',
            'motivo' => 'nullable|string|max:250',
            'estado' => 'nullable|string|max:20'
        ]);

        $cita = Cita::create($request->all());

        return response()->json([
            'mensaje' => 'Cita registrada correctamente',
            'data' => $cita
        ], 201);
    }

    public function show(string $id)
{
    return response()->json(Cita::with(['paciente', 'odontologo'])->findOrFail($id), 200);
}

    public function update(Request $request, string $id)
    {
        $cita = Cita::findOrFail($id);

        $request->validate([
            'idodontologo' => 'sometimes|required|string|max:4',
            'idpaciente' => 'sometimes|required|numeric',
            'fecha' => 'sometimes|required|date',
            'hora' => 'sometimes|required',
            'motivo' => 'nullable|string|max:250',
            'estado' => 'nullable|string|max:20'
        ]);

        $cita->update($request->all());

        return response()->json([
            'mensaje' => 'Cita actualizada correctamente',
            'data' => $cita
        ], 200);
    }

    public function destroy(string $id)
    {
        Cita::findOrFail($id)->delete();

        return response()->json([
            'mensaje' => 'Cita eliminada correctamente'
        ], 200);
    }
}