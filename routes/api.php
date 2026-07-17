<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PacienteController;
use App\Http\Controllers\Api\OdontologoController;
use App\Http\Controllers\Api\CitaController;
use App\Http\Controllers\Api\TratamientoController;
use App\Http\Controllers\Api\PagoController;

Route::apiResource('pacientes', PacienteController::class)
    ->parameters(['pacientes' => 'id']);

Route::apiResource('odontologos', OdontologoController::class);
Route::apiResource('citas', CitaController::class);
Route::apiResource('tratamientos', TratamientoController::class);
Route::apiResource('pagos', PagoController::class);