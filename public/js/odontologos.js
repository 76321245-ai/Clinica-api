const API = "/api/odontologos";

const modal = document.getElementById("modalOdontologo");
const btnNuevo = document.getElementById("btnNuevo");
const cerrarModal = document.getElementById("cerrarModal");
const guardarOdontologo = document.getElementById("guardarOdontologo");
const tablaOdontologos = document.getElementById("tablaOdontologos");
const buscarOdontologo = document.getElementById("buscarOdontologo");

let editando = false;

btnNuevo.addEventListener("click", () => {

    limpiarFormulario();

    editando = false;

    document.getElementById("tituloModal").textContent = "Nuevo Odontólogo";

    document.getElementById("idOdontologo").disabled = false;

    modal.style.display = "block";

});

cerrarModal.addEventListener("click", () => {

    modal.style.display = "none";

    limpiarFormulario();

    editando = false;

    document.getElementById("idOdontologo").disabled = false;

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

    document.getElementById("idOdontologo").value = "";
    document.getElementById("nomodontologo").value = "";
    document.getElementById("especialidad").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("tarifa").value = "";

}

async function listarOdontologos() {

    try {

        const respuesta = await fetch(API);

        const odontologos = await respuesta.json();

        tablaOdontologos.innerHTML = "";

        odontologos.forEach(o => {

            tablaOdontologos.innerHTML += `

                <tr>

                    <td>${o.idodontologo}</td>

                    <td>${o.nomodontologo}</td>

                    <td>${o.especialidad}</td>

                    <td>${o.telefono ?? ""}</td>

                    <td>${o.tarifa}</td>

                    <td>

                        <button
                            class="btn edit"
                            onclick="editarOdontologo('${o.idodontologo}')">

                            Editar

                        </button>

                        <button
                            class="btn delete"
                            onclick="eliminarOdontologo('${o.idodontologo}')">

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

guardarOdontologo.addEventListener("click", async () => {

    const odontologo = {

        idodontologo: document.getElementById("idOdontologo").value.trim(),
        nomodontologo: document.getElementById("nomodontologo").value.trim(),
        especialidad: document.getElementById("especialidad").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        tarifa: document.getElementById("tarifa").value.trim()

    };

    if (
        odontologo.idodontologo === "" ||
        odontologo.nomodontologo === "" ||
        odontologo.especialidad === "" ||
        odontologo.tarifa === ""
    ) {

        alert("Complete todos los campos obligatorios.");

        return;

    }

    try {

        let respuesta;

        if (editando) {

            respuesta = await fetch(API + "/" + odontologo.idodontologo, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(odontologo)

            });

        } else {

            respuesta = await fetch(API, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(odontologo)

            });

        }

        if (!respuesta.ok) {

            const error = await respuesta.json();

            console.log(error);

            alert("Ocurrió un error al guardar el odontólogo.");

            return;

        }

        modal.style.display = "none";

        limpiarFormulario();

        listarOdontologos();

        alert(editando ? "Odontólogo actualizado correctamente." : "Odontólogo registrado correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error de conexión con la API.");

    }

});

async function editarOdontologo(id) {

    try {

        const respuesta = await fetch(API + "/" + id);

        const odontologo = await respuesta.json();

        document.getElementById("tituloModal").textContent = "Editar Odontólogo";

        document.getElementById("idOdontologo").value = odontologo.idodontologo;
        document.getElementById("nomodontologo").value = odontologo.nomodontologo;
        document.getElementById("especialidad").value = odontologo.especialidad;
        document.getElementById("telefono").value = odontologo.telefono;
        document.getElementById("tarifa").value = odontologo.tarifa;

        document.getElementById("idOdontologo").disabled = true;

        editando = true;

        modal.style.display = "block";

    }
    catch (error) {

        console.error(error);

        alert("No se pudo cargar el odontólogo.");

    }

}

async function eliminarOdontologo(id) {

    const confirmar = confirm("¿Desea eliminar este odontólogo?");

    if (!confirmar) {

        return;

    }

    try {

        const respuesta = await fetch(API + "/" + id, {

            method: "DELETE"

        });

        if (!respuesta.ok) {

            alert("No se pudo eliminar el odontólogo.");

            return;

        }

        listarOdontologos();

        alert("Odontólogo eliminado correctamente.");

    }
    catch (error) {

        console.error(error);

        alert("Error al eliminar el odontólogo.");

    }

}

buscarOdontologo.addEventListener("keyup", function () {

    const texto = this.value.toLowerCase();

    const filas = tablaOdontologos.querySelectorAll("tr");

    filas.forEach(fila => {

        const contenido = fila.textContent.toLowerCase();

        fila.style.display = contenido.includes(texto) ? "" : "none";

    });

});

document.addEventListener("DOMContentLoaded", () => {

    listarOdontologos();

});