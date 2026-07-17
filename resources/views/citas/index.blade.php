@extends('layouts.app')

@section('titulo', 'Citas')
@section('titulo_pagina', 'Citas')

@section('content')

    <div class="actions-bar">

        <div class="input-box">
            <i class="fa fa-search"></i>
            <input type="text" id="buscarCita" placeholder="Buscar cita">
        </div>

        <button class="btn edit" id="btnNuevo">
            <i class="fa fa-plus"></i>
            Nueva Cita
        </button>

    </div>

    <div class="table-container">

        <table>

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Paciente</th>
                    <th>Odontólogo</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Motivo</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody id="tablaCitas">
            </tbody>

        </table>

    </div>

    <div id="modalCita" class="modal">

        <div class="modal-content">

            <div class="modal-header">
                <h2 id="tituloModal">Nueva Cita</h2>
                <span id="cerrarModal">&times;</span>
            </div>

            <div class="modal-body">

                <label>ID Cita</label>
                <input type="text" id="idCita" maxlength="4" placeholder="Ej: C026">

                <label>Paciente</label>
                <select id="selectPaciente">
                    <option value="">Seleccione un paciente</option>
                </select>

                <label>Odontólogo</label>
                <select id="selectOdontologo">
                    <option value="">Seleccione un odontólogo</option>
                </select>

                <label>Fecha</label>
                <input type="date" id="fecha">

                <label>Hora</label>
                <input type="time" id="hora">

                <label>Motivo</label>
                <input type="text" id="motivo">

                <label>Estado</label>
                <select id="estado">
                    <option value="pendiente">Pendiente</option>
                    <option value="atendido">Atendido</option>
                </select>

                <br><br>

                <button class="btn edit" id="guardarCita">
                    Guardar
                </button>

            </div>

        </div>

    </div>

@endsection

@push('scripts')
    <script src="{{ asset('js/citas.js') }}"></script>
@endpush