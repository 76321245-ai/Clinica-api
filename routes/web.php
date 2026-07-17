<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PageController;
use App\Http\Controllers\AuthController;

Route::get('/login', [AuthController::class, 'mostrarLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

Route::middleware('auth')->group(function () {

    Route::get('/', [PageController::class, 'dashboard'])->name('dashboard');
    Route::get('/pacientes', [PageController::class, 'pacientes'])->name('pacientes');
    Route::get('/odontologos', [PageController::class, 'odontologos'])->name('odontologos');
    Route::get('/citas', [PageController::class, 'citas'])->name('citas');
    Route::get('/tratamientos', [PageController::class, 'tratamientos'])->name('tratamientos');
    Route::get('/pagos', [PageController::class, 'pagos'])->name('pagos');

});