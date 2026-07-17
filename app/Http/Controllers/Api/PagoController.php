<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pago;
use Illuminate\Http\Request;

class PagoController extends Controller
{
    public function index()
    {
    return response()->json(Pago::with(['tratamiento.cita.paciente'])->get(), 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'idpago' => 'required|string|max:4',
            'idtratamiento' => 'required|string|max:4',
            'cuota' => 'required|integer',
            'fecha' => 'required|date',
            'importe' => 'required|numeric|min:101'
        ]);

        $pago = Pago::create($request->all());

        return response()->json([
            'mensaje' => 'Pago registrado correctamente',
            'data' => $pago
        ], 201);
    }

    public function show(string $id)
    {
    return response()->json(Pago::with(['tratamiento.cita.paciente'])->findOrFail($id), 200);
    }

    public function update(Request $request, string $id)
    {
        $pago = Pago::findOrFail($id);

        $request->validate([
            'idtratamiento' => 'sometimes|required|string|max:4',
            'cuota' => 'sometimes|required|integer',
            'fecha' => 'sometimes|required|date',
            'importe' => 'sometimes|required|numeric|min:101'
        ]);

        $pago->update($request->all());

        return response()->json([
            'mensaje' => 'Pago actualizado correctamente',
            'data' => $pago
        ], 200);
    }

    public function destroy(string $id)
    {
        Pago::findOrFail($id)->delete();

        return response()->json([
            'mensaje' => 'Pago eliminado correctamente'
        ], 200);
    }
}