@extends('layouts.app')

@section('titulo', 'Pagos')
@section('titulo_pagina', 'Pagos')

@section('content')

    <div class="actions-bar">

        <div class="input-box">
            <i class="fa fa-search"></i>
            <input type="text" id="buscarPago" placeholder="Buscar pago">
        </div>

        <button class="btn edit" id="btnNuevo">
            <i class="fa fa-plus"></i>
            Nuevo Pago
        </button>

    </div>

    <div class="table-container">

        <table>

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Tratamiento</th>
                    <th>Paciente</th>
                    <th>Cuota</th>
                    <th>Fecha</th>
                    <th>Importe</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody id="tablaPagos">
            </tbody>

        </table>

    </div>

    <div id="modalPago" class="modal">

        <div class="modal-content">

            <div class="modal-header">
                <h2 id="tituloModal">Nuevo Pago</h2>
                <span id="cerrarModal">&times;</span>
            </div>

            <div class="modal-body">

                <label>ID Pago</label>
                <input type="text" id="idPago" maxlength="4" placeholder="Ej: P026">

                <label>Tratamiento</label>
                <select id="selectTratamiento">
                    <option value="">Seleccione un tratamiento</option>
                </select>

                <label>Cuota</label>
                <input type="number" id="cuota" min="1">

                <label>Fecha</label>
                <input type="date" id="fecha">

                <label>Importe (mínimo 101)</label>
                <input type="number" id="importe" step="0.01" min="101">

                <br><br>

                <button class="btn edit" id="guardarPago">
                    Guardar
                </button>

            </div>

        </div>

    </div>

@endsection

@push('scripts')
    <script src="{{ asset('js/pagos.js') }}"></script>
@endpush