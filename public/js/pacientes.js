// Como el frontend ahora se sirve desde el mismo Laravel que la API,
// usamos una ruta relativa: evita configurar CORS y problemas de puerto.
const API = "/api/pacientes";

const modal = document.getElementById("modalPaciente");
const btnNuevo = document.getElementById("btnNuevo");
const cerrarModal = document.getElementById("cerrarModal");
const guardarPaciente = document.getElementById("guardarPaciente");
const tablaPacientes = document.getElementById("tablaPacientes");
const buscarPaciente = document.getElementById("buscarPaciente");

let editando = false;

// Abrir modal para nuevo paciente
btnNuevo.addEventListener("click", () => {

    limpiarFormulario();

    editando = false;

    document.getElementById("tituloModal").textContent = "Nuevo Paciente";

    document.getElementById("idPaciente").disabled = false;

    modal.style.display = "block";

});

// Cerrar modal
cerrarModal.addEventListener("click", () => {

    modal.style.display = "none";

    limpiarFormulario();

    editando = false;

    document.getElementById("idPaciente").disabled = false;

});

// Cerrar al hacer clic fuera
window.addEventListener("click", (e) => {

    if (e.target == modal) {

        modal.style.display = "none";

    }

});

// Cerrar con ESC
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        modal.style.display = "none";

        limpiarFormulario();

        editando = false;

    }

});

// Limpiar formulario
function limpiarFormulario() {

    document.getElementById("idPaciente").value = "";
    document.getElementById("nompaciente").value = "";
    document.getElementById("direccion").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("dni").value = "";
    document.getElementById("correo").value = "";

}

// Mostrar todos los pacientes
async function listarPacientes() {

    try {

        const respuesta = await fetch(API);

        const pacientes = await respuesta.json();

        tablaPacientes.innerHTML = "";

        pacientes.forEach(paciente => {

            tablaPacientes.innerHTML += `

                <tr>

                    <td>${paciente.idpaciente}</td>

                    <td>${paciente.nompaciente}</td>

                    <td>${paciente.direccion}</td>

                    <td>${paciente.dni}</td>

                    <td>${paciente.telefono}</td>

                    <td>${paciente.correo ?? ""}</td>

                    <td>

                        <button
                            class="btn edit"
                            onclick="editarPaciente('${paciente.idpaciente}')">

                            Editar

                        </button>

                        <button
                            class="btn delete"
                            onclick="eliminarPaciente('${paciente.idpaciente}')">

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
guardarPaciente.addEventListener("click", async () => {

    const paciente = {

        idpaciente: document.getElementById("idPaciente").value.trim(),
        nompaciente: document.getElementById("nompaciente").value.trim(),
        direccion: document.getElementById("direccion").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        dni: document.getElementById("dni").value.trim(),
        correo: document.getElementById("correo").value.trim()

    };

    if (
        paciente.idpaciente === "" ||
        paciente.nompaciente === "" ||
        paciente.direccion === "" ||
        paciente.telefono === "" ||
        paciente.dni === ""
    ) {

        alert("Complete todos los campos obligatorios.");

        return;

    }

    try {

        let respuesta;

        if (editando) {

            respuesta = await fetch(API + "/" + paciente.idpaciente, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(paciente)

            });

        } else {

            respuesta = await fetch(API, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(paciente)

            });

        }

        if (!respuesta.ok) {

            const error = await respuesta.json();

            console.log(error);

            alert("Ocurrió un error al guardar el paciente.");

            return;

        }

        modal.style.display = "none";

        limpiarFormulario();

        listarPacientes();

        alert(editando ? "Paciente actualizado correctamente." : "Paciente registrado correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error de conexión con la API.");

    }

});

// Editar paciente
async function editarPaciente(id) {

    try {

        const respuesta = await fetch(API + "/" + id);

        const paciente = await respuesta.json();

        document.getElementById("tituloModal").textContent = "Editar Paciente";

        document.getElementById("idPaciente").value = paciente.idpaciente;
        document.getElementById("nompaciente").value = paciente.nompaciente;
        document.getElementById("direccion").value = paciente.direccion;
        document.getElementById("telefono").value = paciente.telefono;
        document.getElementById("dni").value = paciente.dni;
        document.getElementById("correo").value = paciente.correo;

        document.getElementById("idPaciente").disabled = true;

        editando = true;

        modal.style.display = "block";

    }
    catch (error) {

        console.error(error);

        alert("No se pudo cargar el paciente.");

    }

}

// Eliminar paciente
async function eliminarPaciente(id) {

    const confirmar = confirm("¿Desea eliminar este paciente?");

    if (!confirmar) {

        return;

    }

    try {

        const respuesta = await fetch(API + "/" + id, {

            method: "DELETE"

        });

        if (!respuesta.ok) {

            alert("No se pudo eliminar el paciente.");

            return;

        }

        listarPacientes();

        alert("Paciente eliminado correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error al eliminar el paciente.");

    }

}

// Buscar paciente (filtro en vivo)
buscarPaciente.addEventListener("keyup", function () {

    const texto = this.value.toLowerCase();

    const filas = tablaPacientes.querySelectorAll("tr");

    filas.forEach(fila => {

        const contenido = fila.textContent.toLowerCase();

        fila.style.display = contenido.includes(texto) ? "" : "none";

    });

});

// Inicializar
document.addEventListener("DOMContentLoaded", () => {

    listarPacientes();

});