@extends('layouts.app')

@section('titulo', 'Tratamientos')
@section('titulo_pagina', 'Tratamientos')

@section('content')

    <div class="actions-bar">

        <div class="input-box">
            <i class="fa fa-search"></i>
            <input type="text" id="buscarTratamiento" placeholder="Buscar tratamiento">
        </div>

        <button class="btn edit" id="btnNuevo">
            <i class="fa fa-plus"></i>
            Nuevo Tratamiento
        </button>

    </div>

    <div class="table-container">

        <table>

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Cita</th>
                    <th>Paciente</th>
                    <th>Descripción</th>
                    <th>Costo</th>
                    <th>Observaciones</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody id="tablaTratamientos">
            </tbody>

        </table>

    </div>

    <div id="modalTratamiento" class="modal">

        <div class="modal-content">

            <div class="modal-header">
                <h2 id="tituloModal">Nuevo Tratamiento</h2>
                <span id="cerrarModal">&times;</span>
            </div>

            <div class="modal-body">

                <label>ID Tratamiento</label>
                <input type="text" id="idTratamiento" maxlength="4" placeholder="Ej: T026">

                <label>Cita</label>
                <select id="selectCita">
                    <option value="">Seleccione una cita</option>
                </select>

                <label>Descripción</label>
                <input type="text" id="descripcion">

                <label>Costo</label>
                <input type="number" id="costo" step="0.01">

                <label>Observaciones</label>
                <input type="text" id="observaciones">

                <br><br>

                <button class="btn edit" id="guardarTratamiento">
                    Guardar
                </button>

            </div>

        </div>

    </div>

@endsection

@push('scripts')
    <script src="{{ asset('js/tratamientos.js') }}"></script>
@endpush