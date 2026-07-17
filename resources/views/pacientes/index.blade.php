@extends('layouts.app')

@section('titulo', 'Pacientes')
@section('titulo_pagina', 'Pacientes')

@section('content')

    <div class="actions-bar">

        <div class="input-box">
            <i class="fa fa-search"></i>
            <input type="text" id="buscarPaciente" placeholder="Buscar paciente">
        </div>

        <button class="btn edit" id="btnNuevo">
            <i class="fa fa-plus"></i>
            Nuevo Paciente
        </button>

    </div>

    <div class="table-container">

        <table>

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Dirección</th>
                    <th>DNI</th>
                    <th>Teléfono</th>
                    <th>Correo</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody id="tablaPacientes">
            </tbody>

        </table>

    </div>

    <div id="modalPaciente" class="modal">

        <div class="modal-content">

            <div class="modal-header">
                <h2 id="tituloModal">Nuevo Paciente</h2>
                <span id="cerrarModal">&times;</span>
            </div>

            <div class="modal-body">

                <label>ID Paciente</label>
                <input type="number" id="idPaciente">

                <label>Nombre</label>
                <input type="text" id="nompaciente">

                <label>Dirección</label>
                <input type="text" id="direccion">

                <label>DNI</label>
                <input type="text" id="dni">

                <label>Teléfono</label>
                <input type="text" id="telefono">

                <label>Correo</label>
                <input type="email" id="correo">

                <br><br>

                <button class="btn edit" id="guardarPaciente">
                    Guardar
                </button>

            </div>

        </div>

    </div>

@endsection

@push('scripts')
    <script src="{{ asset('js/pacientes.js') }}"></script>
@endpush