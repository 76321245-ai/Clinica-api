const API = "/api/tratamientos";
const API_CITAS = "/api/citas";

const modal = document.getElementById("modalTratamiento");
const btnNuevo = document.getElementById("btnNuevo");
const cerrarModal = document.getElementById("cerrarModal");
const guardarTratamiento = document.getElementById("guardarTratamiento");
const tablaTratamientos = document.getElementById("tablaTratamientos");
const buscarTratamiento = document.getElementById("buscarTratamiento");
const selectCita = document.getElementById("selectCita");

let editando = false;

btnNuevo.addEventListener("click", () => {

    limpiarFormulario();

    editando = false;

    document.getElementById("tituloModal").textContent = "Nuevo Tratamiento";

    document.getElementById("idTratamiento").disabled = false;

    modal.style.display = "block";

});

cerrarModal.addEventListener("click", () => {

    modal.style.display = "none";

    limpiarFormulario();

    editando = false;

    document.getElementById("idTratamiento").disabled = false;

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

    document.getElementById("idTratamiento").value = "";
    selectCita.value = "";
    document.getElementById("descripcion").value = "";
    document.getElementById("costo").value = "";
    document.getElementById("observaciones").value = "";

}

// Llenar el select de citas
async function cargarCitas() {

    try {

        const respuesta = await fetch(API_CITAS);

        const citas = await respuesta.json();

        citas.forEach(c => {

            const nombrePaciente = c.paciente ? c.paciente.nompaciente : c.idpaciente;

            const opcion = document.createElement("option");

            opcion.value = c.idcita;

            opcion.textContent = `${c.idcita} - ${nombrePaciente} (${c.fecha})`;

            selectCita.appendChild(opcion);

        });

    }
    catch (error) {

        console.error(error);

    }

}

// Mostrar todos los tratamientos
async function listarTratamientos() {

    try {

        const respuesta = await fetch(API);

        const tratamientos = await respuesta.json();

        tablaTratamientos.innerHTML = "";

        tratamientos.forEach(t => {

            const nombrePaciente = t.cita && t.cita.paciente ? t.cita.paciente.nompaciente : "";

            tablaTratamientos.innerHTML += `

                <tr>

                    <td>${t.idtratamiento}</td>

                    <td>${t.idcita}</td>

                    <td>${nombrePaciente}</td>

                    <td>${t.descripcion}</td>

                    <td>${t.costo}</td>

                    <td>${t.observaciones ?? ""}</td>

                    <td>

                        <button
                            class="btn edit"
                            onclick="editarTratamiento('${t.idtratamiento}')">

                            Editar

                        </button>

                        <button
                            class="btn delete"
                            onclick="eliminarTratamiento('${t.idtratamiento}')">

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
guardarTratamiento.addEventListener("click", async () => {

    const tratamiento = {

        idtratamiento: document.getElementById("idTratamiento").value.trim(),
        idcita: selectCita.value,
        descripcion: document.getElementById("descripcion").value.trim(),
        costo: document.getElementById("costo").value.trim(),
        observaciones: document.getElementById("observaciones").value.trim()

    };

    if (
        tratamiento.idtratamiento === "" ||
        tratamiento.idcita === "" ||
        tratamiento.descripcion === "" ||
        tratamiento.costo === ""
    ) {

        alert("Complete todos los campos obligatorios.");

        return;

    }

    try {

        let respuesta;

        if (editando) {

            respuesta = await fetch(API + "/" + tratamiento.idtratamiento, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(tratamiento)

            });

        } else {

            respuesta = await fetch(API, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(tratamiento)

            });

        }

        if (!respuesta.ok) {

            const error = await respuesta.json();

            console.log(error);

            alert("Ocurrió un error al guardar el tratamiento.");

            return;

        }

        modal.style.display = "none";

        limpiarFormulario();

        listarTratamientos();

        alert(editando ? "Tratamiento actualizado correctamente." : "Tratamiento registrado correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error de conexión con la API.");

    }

});

// Editar tratamiento
async function editarTratamiento(id) {

    try {

        const respuesta = await fetch(API + "/" + id);

        const tratamiento = await respuesta.json();

        document.getElementById("tituloModal").textContent = "Editar Tratamiento";

        document.getElementById("idTratamiento").value = tratamiento.idtratamiento;
        selectCita.value = tratamiento.idcita;
        document.getElementById("descripcion").value = tratamiento.descripcion;
        document.getElementById("costo").value = tratamiento.costo;
        document.getElementById("observaciones").value = tratamiento.observaciones ?? "";

        document.getElementById("idTratamiento").disabled = true;

        editando = true;

        modal.style.display = "block";

    }
    catch (error) {

        console.error(error);

        alert("No se pudo cargar el tratamiento.");

    }

}

// Eliminar tratamiento
async function eliminarTratamiento(id) {

    const confirmar = confirm("¿Desea eliminar este tratamiento?");

    if (!confirmar) {

        return;

    }

    try {

        const respuesta = await fetch(API + "/" + id, {

            method: "DELETE"

        });

        if (!respuesta.ok) {

            alert("No se pudo eliminar el tratamiento.");

            return;

        }

        listarTratamientos();

        alert("Tratamiento eliminado correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error al eliminar el tratamiento.");

    }

}

// Buscar tratamiento
buscarTratamiento.addEventListener("keyup", function () {

    const texto = this.value.toLowerCase();

    const filas = tablaTratamientos.querySelectorAll("tr");

    filas.forEach(fila => {

        const contenido = fila.textContent.toLowerCase();

        fila.style.display = contenido.includes(texto) ? "" : "none";

    });

});

// Inicializar
document.addEventListener("DOMContentLoaded", () => {

    cargarCitas();
    listarTratamientos();

});