<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Tratamiento;
use Illuminate\Http\Request;

class TratamientoController extends Controller
{
    public function index()
    {
    return response()->json(Tratamiento::with(['cita.paciente', 'cita.odontologo'])->get(), 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'idtratamiento' => 'required|string|max:4',
            'idcita' => 'required|string|max:4',
            'descripcion' => 'required|string|max:250',
            'costo' => 'required|numeric',
            'observaciones' => 'nullable|string|max:150'
        ]);

        $tratamiento = Tratamiento::create($request->all());

        return response()->json([
            'mensaje' => 'Tratamiento registrado correctamente',
            'data' => $tratamiento
        ], 201);
    }

    public function show(string $id)
    {
    return response()->json(Tratamiento::with(['cita.paciente', 'cita.odontologo'])->findOrFail($id), 200);
    }

    public function update(Request $request, string $id)
    {
        $tratamiento = Tratamiento::findOrFail($id);

        $request->validate([
            'idcita' => 'sometimes|required|string|max:4',
            'descripcion' => 'sometimes|required|string|max:250',
            'costo' => 'sometimes|required|numeric',
            'observaciones' => 'nullable|string|max:150'
        ]);

        $tratamiento->update($request->all());

        return response()->json([
            'mensaje' => 'Tratamiento actualizado correctamente',
            'data' => $tratamiento
        ], 200);
    }

    public function destroy(string $id)
    {
        Tratamiento::findOrFail($id)->delete();

        return response()->json([
            'mensaje' => 'Tratamiento eliminado correctamente'
        ], 200);
    }
}