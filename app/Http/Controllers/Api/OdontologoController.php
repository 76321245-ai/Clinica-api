<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Odontologo;
use Illuminate\Http\Request;

class OdontologoController extends Controller
{
    public function index()
    {
        return response()->json(Odontologo::all(), 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'idodontologo' => 'required|string|max:4',
            'nomodontologo' => 'required|string|max:40',
            'especialidad' => 'required|string|max:40',
            'telefono' => 'nullable|string|max:15',
            'tarifa' => 'required|numeric'
        ]);

        $odontologo = Odontologo::create($request->all());

        return response()->json([
            'mensaje' => 'Odontólogo registrado correctamente',
            'data' => $odontologo
        ], 201);
    }

    public function show(string $id)
    {
        return response()->json(Odontologo::findOrFail($id), 200);
    }

    public function update(Request $request, string $id)
    {
        $odontologo = Odontologo::findOrFail($id);

        $request->validate([
            'nomodontologo' => 'sometimes|required|string|max:40',
            'especialidad' => 'sometimes|required|string|max:40',
            'telefono' => 'nullable|string|max:15',
            'tarifa' => 'sometimes|required|numeric'
        ]);

        $odontologo->update($request->all());

        return response()->json([
            'mensaje' => 'Odontólogo actualizado correctamente',
            'data' => $odontologo
        ], 200);
    }

    public function destroy(string $id)
    {
        Odontologo::findOrFail($id)->delete();

        return response()->json([
            'mensaje' => 'Odontólogo eliminado correctamente'
        ], 200);
    }
}