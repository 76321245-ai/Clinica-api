@extends('layouts.app')

@section('titulo', 'Odontólogos')
@section('titulo_pagina', 'Odontólogos')

@section('content')

    <div class="actions-bar">

        <div class="input-box">
            <i class="fa fa-search"></i>
            <input type="text" id="buscarOdontologo" placeholder="Buscar odontólogo">
        </div>

        <button class="btn edit" id="btnNuevo">
            <i class="fa fa-plus"></i>
            Nuevo Odontólogo
        </button>

    </div>

    <div class="table-container">

        <table>

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Especialidad</th>
                    <th>Teléfono</th>
                    <th>Tarifa</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody id="tablaOdontologos">
            </tbody>

        </table>

    </div>

    <div id="modalOdontologo" class="modal">

        <div class="modal-content">

            <div class="modal-header">
                <h2 id="tituloModal">Nuevo Odontólogo</h2>
                <span id="cerrarModal">&times;</span>
            </div>

            <div class="modal-body">

                <label>ID Odontólogo</label>
                <input type="text" id="idOdontologo" maxlength="4" placeholder="Ej: O010">

                <label>Nombre</label>
                <input type="text" id="nomodontologo">

                <label>Especialidad</label>
                <input type="text" id="especialidad">

                <label>Teléfono</label>
                <input type="text" id="telefono">

                <label>Tarifa</label>
                <input type="number" id="tarifa" step="0.01">

                <br><br>

                <button class="btn edit" id="guardarOdontologo">
                    Guardar
                </button>

            </div>

        </div>

    </div>

@endsection

@push('scripts')
    <script src="{{ asset('js/odontologos.js') }}"></script>
@endpush