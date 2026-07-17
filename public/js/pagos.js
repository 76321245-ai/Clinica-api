const API = "/api/pagos";
const API_TRATAMIENTOS = "/api/tratamientos";

const modal = document.getElementById("modalPago");
const btnNuevo = document.getElementById("btnNuevo");
const cerrarModal = document.getElementById("cerrarModal");
const guardarPago = document.getElementById("guardarPago");
const tablaPagos = document.getElementById("tablaPagos");
const buscarPago = document.getElementById("buscarPago");
const selectTratamiento = document.getElementById("selectTratamiento");

let editando = false;

btnNuevo.addEventListener("click", () => {

    limpiarFormulario();

    editando = false;

    document.getElementById("tituloModal").textContent = "Nuevo Pago";

    document.getElementById("idPago").disabled = false;

    modal.style.display = "block";

});

cerrarModal.addEventListener("click", () => {

    modal.style.display = "none";

    limpiarFormulario();

    editando = false;

    document.getElementById("idPago").disabled = false;

});

window.addEventListener("click", (e) => {

    if (e.target == modal) {

        modal.style.display = "none";

    }

});

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        modal.style.display = "none";

        limpiarFormulario();

        editando = false;

    }

});

function limpiarFormulario() {

    document.getElementById("idPago").value = "";
    selectTratamiento.value = "";
    document.getElementById("cuota").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("importe").value = "";

}

// Llenar el select de tratamientos
async function cargarTratamientos() {

    try {

        const respuesta = await fetch(API_TRATAMIENTOS);

        const tratamientos = await respuesta.json();

        tratamientos.forEach(t => {

            const opcion = document.createElement("option");

            opcion.value = t.idtratamiento;

            opcion.textContent = `${t.idtratamiento} - ${t.descripcion}`;

            selectTratamiento.appendChild(opcion);

        });

    }
    catch (error) {

        console.error(error);

    }

}

// Mostrar todos los pagos
async function listarPagos() {

    try {

        const respuesta = await fetch(API);

        const pagos = await respuesta.json();

        tablaPagos.innerHTML = "";

        pagos.forEach(p => {

            const descripcionTratamiento = p.tratamiento ? p.tratamiento.descripcion : p.idtratamiento;

            const nombrePaciente = (p.tratamiento && p.tratamiento.cita && p.tratamiento.cita.paciente)
                ? p.tratamiento.cita.paciente.nompaciente
                : "";

            tablaPagos.innerHTML += `

                <tr>

                    <td>${p.idpago}</td>

                    <td>${descripcionTratamiento}</td>

                    <td>${nombrePaciente}</td>

                    <td>${p.cuota}</td>

                    <td>${p.fecha}</td>

                    <td>${p.importe}</td>

                    <td>

                        <button
                            class="btn edit"
                            onclick="editarPago('${p.idpago}')">

                            Editar

                        </button>

                        <button
                            class="btn delete"
                            onclick="eliminarPago('${p.idpago}')">

                            Eliminar

                        </button>

                    </td>

                </tr>

            `;

        });

    }
    catch (error) {

        console.error(error);

        alert("No se pudo conectar con la API.");

    }

}

// Guardar (Registrar o Actualizar)
guardarPago.addEventListener("click", async () => {

    const pago = {

        idpago: document.getElementById("idPago").value.trim(),
        idtratamiento: selectTratamiento.value,
        cuota: document.getElementById("cuota").value.trim(),
        fecha: document.getElementById("fecha").value,
        importe: document.getElementById("importe").value.trim()

    };

    if (
        pago.idpago === "" ||
        pago.idtratamiento === "" ||
        pago.cuota === "" ||
        pago.fecha === "" ||
        pago.importe === ""
    ) {

        alert("Complete todos los campos obligatorios.");

        return;

    }

    if (Number(pago.importe) <= 100) {

        alert("El importe debe ser mayor a 100.");

        return;

    }

    try {

        let respuesta;

        if (editando) {

            respuesta = await fetch(API + "/" + pago.idpago, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(pago)

            });

        } else {

            respuesta = await fetch(API, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(pago)

            });

        }

        if (!respuesta.ok) {

            const error = await respuesta.json();

            console.log(error);

            alert("Ocurrió un error al guardar el pago.");

            return;

        }

        modal.style.display = "none";

        limpiarFormulario();

        listarPagos();

        alert(editando ? "Pago actualizado correctamente." : "Pago registrado correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error de conexión con la API.");

    }

});

// Editar pago
async function editarPago(id) {

    try {

        const respuesta = await fetch(API + "/" + id);

        const pago = await respuesta.json();

        document.getElementById("tituloModal").textContent = "Editar Pago";

        document.getElementById("idPago").value = pago.idpago;
        selectTratamiento.value = pago.idtratamiento;
        document.getElementById("cuota").value = pago.cuota;
        document.getElementById("fecha").value = pago.fecha;
        document.getElementById("importe").value = pago.importe;

        document.getElementById("idPago").disabled = true;

        editando = true;

        modal.style.display = "block";

    }
    catch (error) {

        console.error(error);

        alert("No se pudo cargar el pago.");

    }

}

// Eliminar pago
async function eliminarPago(id) {

    const confirmar = confirm("¿Desea eliminar este pago?");

    if (!confirmar) {

        return;

    }

    try {

        const respuesta = await fetch(API + "/" + id, {

            method: "DELETE"

        });

        if (!respuesta.ok) {

            alert("No se pudo eliminar el pago.");

            return;

        }

        listarPagos();

        alert("Pago eliminado correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error al eliminar el pago.");

    }

}

// Buscar pago
buscarPago.addEventListener("keyup", function () {

    const texto = this.value.toLowerCase();

    const filas = tablaPagos.querySelectorAll("tr");

    filas.forEach(fila => {

        const contenido = fila.textContent.toLowerCase();

        fila.style.display = contenido.includes(texto) ? "" : "none";

    });

});

// Inicializar
document.addEventListener("DOMContentLoaded", () => {

    cargarTratamientos();
    listarPagos();

});