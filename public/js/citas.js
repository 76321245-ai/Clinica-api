const API = "/api/citas";
const API_PACIENTES = "/api/pacientes";
const API_ODONTOLOGOS = "/api/odontologos";

const modal = document.getElementById("modalCita");
const btnNuevo = document.getElementById("btnNuevo");
const cerrarModal = document.getElementById("cerrarModal");
const guardarCita = document.getElementById("guardarCita");
const tablaCitas = document.getElementById("tablaCitas");
const buscarCita = document.getElementById("buscarCita");
const selectPaciente = document.getElementById("selectPaciente");
const selectOdontologo = document.getElementById("selectOdontologo");

let editando = false;

btnNuevo.addEventListener("click", () => {

    limpiarFormulario();

    editando = false;

    document.getElementById("tituloModal").textContent = "Nueva Cita";

    document.getElementById("idCita").disabled = false;

    modal.style.display = "block";

});

cerrarModal.addEventListener("click", () => {

    modal.style.display = "none";

    limpiarFormulario();

    editando = false;

    document.getElementById("idCita").disabled = false;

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

    document.getElementById("idCita").value = "";
    selectPaciente.value = "";
    selectOdontologo.value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("hora").value = "";
    document.getElementById("motivo").value = "";
    document.getElementById("estado").value = "pendiente";

}

// Llenar el select de pacientes
async function cargarPacientes() {

    try {

        const respuesta = await fetch(API_PACIENTES);

        const pacientes = await respuesta.json();

        pacientes.forEach(p => {

            const opcion = document.createElement("option");

            opcion.value = p.idpaciente;

            opcion.textContent = `${p.idpaciente} - ${p.nompaciente}`;

            selectPaciente.appendChild(opcion);

        });

    }
    catch (error) {

        console.error(error);

    }

}

// Llenar el select de odontólogos
async function cargarOdontologos() {

    try {

        const respuesta = await fetch(API_ODONTOLOGOS);

        const odontologos = await respuesta.json();

        odontologos.forEach(o => {

            const opcion = document.createElement("option");

            opcion.value = o.idodontologo;

            opcion.textContent = `${o.idodontologo} - ${o.nomodontologo}`;

            selectOdontologo.appendChild(opcion);

        });

    }
    catch (error) {

        console.error(error);

    }

}

// Mostrar todas las citas
async function listarCitas() {

    try {

        const respuesta = await fetch(API);

        const citas = await respuesta.json();

        tablaCitas.innerHTML = "";

        citas.forEach(c => {

            const nombrePaciente = c.paciente ? c.paciente.nompaciente : c.idpaciente;
            const nombreOdontologo = c.odontologo ? c.odontologo.nomodontologo : c.idodontologo;

            tablaCitas.innerHTML += `

                <tr>

                    <td>${c.idcita}</td>

                    <td>${nombrePaciente}</td>

                    <td>${nombreOdontologo}</td>

                    <td>${c.fecha}</td>

                    <td>${c.hora}</td>

                    <td>${c.motivo ?? ""}</td>

                    <td>${c.estado ?? ""}</td>

                    <td>

                        <button
                            class="btn edit"
                            onclick="editarCita('${c.idcita}')">

                            Editar

                        </button>

                        <button
                            class="btn delete"
                            onclick="eliminarCita('${c.idcita}')">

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
guardarCita.addEventListener("click", async () => {

    const cita = {

        idcita: document.getElementById("idCita").value.trim(),
        idpaciente: selectPaciente.value,
        idodontologo: selectOdontologo.value,
        fecha: document.getElementById("fecha").value,
        hora: document.getElementById("hora").value,
        motivo: document.getElementById("motivo").value.trim(),
        estado: document.getElementById("estado").value

    };

    if (
        cita.idcita === "" ||
        cita.idpaciente === "" ||
        cita.idodontologo === "" ||
        cita.fecha === "" ||
        cita.hora === ""
    ) {

        alert("Complete todos los campos obligatorios.");

        return;

    }

    try {

        let respuesta;

        if (editando) {

            respuesta = await fetch(API + "/" + cita.idcita, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(cita)

            });

        } else {

            respuesta = await fetch(API, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(cita)

            });

        }

        if (!respuesta.ok) {

            const error = await respuesta.json();

            console.log(error);

            alert("Ocurrió un error al guardar la cita.");

            return;

        }

        modal.style.display = "none";

        limpiarFormulario();

        listarCitas();

        alert(editando ? "Cita actualizada correctamente." : "Cita registrada correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error de conexión con la API.");

    }

});

// Editar cita
async function editarCita(id) {

    try {

        const respuesta = await fetch(API + "/" + id);

        const cita = await respuesta.json();

        document.getElementById("tituloModal").textContent = "Editar Cita";

        document.getElementById("idCita").value = cita.idcita;
        selectPaciente.value = cita.idpaciente;
        selectOdontologo.value = cita.idodontologo;
        document.getElementById("fecha").value = cita.fecha;
        document.getElementById("hora").value = cita.hora;
        document.getElementById("motivo").value = cita.motivo ?? "";
        document.getElementById("estado").value = cita.estado ?? "pendiente";

        document.getElementById("idCita").disabled = true;

        editando = true;

        modal.style.display = "block";

    }
    catch (error) {

        console.error(error);

        alert("No se pudo cargar la cita.");

    }

}

// Eliminar cita
async function eliminarCita(id) {

    const confirmar = confirm("¿Desea eliminar esta cita?");

    if (!confirmar) {

        return;

    }

    try {

        const respuesta = await fetch(API + "/" + id, {

            method: "DELETE"

        });

        if (!respuesta.ok) {

            alert("No se pudo eliminar la cita.");

            return;

        }

        listarCitas();

        alert("Cita eliminada correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error al eliminar la cita.");

    }

}

// Buscar cita
buscarCita.addEventListener("keyup", function () {

    const texto = this.value.toLowerCase();

    const filas = tablaCitas.querySelectorAll("tr");

    filas.forEach(fila => {

        const contenido = fila.textContent.toLowerCase();

        fila.style.display = contenido.includes(texto) ? "" : "none";

    });

});

// Inicializar
document.addEventListener("DOMContentLoaded", () => {

    cargarPacientes();
    cargarOdontologos();
    listarCitas();

});