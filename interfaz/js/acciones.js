window.onload = init;
var headers = {};
var url = "http://localhost:3000";

function init() {
    if (localStorage.getItem("token")) {
        headers = {
            headers: {
                'Authorization': "bearer " + localStorage.getItem("token")
            }
        };
        loadEmpleados();
    }
    else {
        window.location.href = "login.html";
    }
}

function loadEmpleados() {
    document.getElementById("input-buscar").value = "";
    axios.get(url + "/empleados", headers)
    .then(function(res) {
        displayEmpleados(res.data.message);
    }).catch(function(err) {
        console.log(err);
    });
}

function buscarEmpleado() {
    var nombre = document.getElementById("input-buscar").value;
    if (!nombre) {
        return loadEmpleados();
    }
    axios.get(url + "/empleados/" + nombre, headers)
    .then(function(res) {
        displayEmpleados(res.data.message);
    }).catch(function(err) {
        alert("Empleado no encontrado");
    });
}

function guardarEmpleado() {
    var id = document.getElementById("input-id").value;
    var data = {
        nombre: document.getElementById("input-nombre").value,
        apellido: document.getElementById("input-apellido").value,
        telefono: document.getElementById("input-telefono").value,
        correo: document.getElementById("input-correo").value,
        direccion: document.getElementById("input-direccion").value
    };

    if (id) {
        axios.put(url + "/empleados/" + id, data, headers)
        .then(function(res) {
            alert(res.data.message);
            limpiarFormulario();
            loadEmpleados();
        }).catch(function(err) {
            alert("Error al actualizar");
        });
    } else {
        axios.post(url + "/empleados", data, headers)
        .then(function(res) {
            alert(res.data.message);
            limpiarFormulario();
            loadEmpleados();
        }).catch(function(err) {
            alert("Error al agregar");
        });
    }
}

function eliminarEmpleado(id) {
    if (confirm("¿Seguro que deseas eliminar este empleado?")) {
        axios.delete(url + "/empleados/" + id, headers)
        .then(function(res) {
            alert(res.data.message);
            loadEmpleados();
        }).catch(function(err) {
            console.log(err);
        });
    }
}

function displayEmpleados(empleados) {
    var tabla = document.getElementById("tabla-empleados");
    tabla.innerHTML = "";
    for (var i = 0; i < empleados.length; i++) {
        tabla.innerHTML += `
            <tr>
                <td>${empleados[i].id}</td>
                <td>${empleados[i].nombre}</td>
                <td>${empleados[i].apellido}</td>
                <td>${empleados[i].telefono}</td>
                <td>${empleados[i].correo}</td>
                <td>${empleados[i].direccion}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="prepararEdicion(${empleados[i].id}, '${empleados[i].nombre}', '${empleados[i].apellido}', '${empleados[i].telefono}', '${empleados[i].correo}', '${empleados[i].direccion}')">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarEmpleado(${empleados[i].id})">Eliminar</button>
                </td>
            </tr>
        `;
    }
}

function prepararEdicion(id, nombre, apellido, telefono, correo, direccion) {
    document.getElementById("input-id").value = id;
    document.getElementById("input-nombre").value = nombre;
    document.getElementById("input-apellido").value = apellido;
    document.getElementById("input-telefono").value = telefono;
    document.getElementById("input-correo").value = correo;
    document.getElementById("input-direccion").value = direccion;

    document.getElementById("titulo-formulario").innerText = "Editando Empleado #" + id;
    document.getElementById("btn-guardar").innerText = "Actualizar Empleado";
    document.getElementById("btn-cancelar").classList.remove("d-none");
}

function limpiarFormulario() {
    document.getElementById("input-id").value = "";
    document.getElementById("input-nombre").value = "";
    document.getElementById("input-apellido").value = "";
    document.getElementById("input-telefono").value = "";
    document.getElementById("input-correo").value = "";
    document.getElementById("input-direccion").value = "";

    document.getElementById("titulo-formulario").innerText = "Agregar Empleado";
    document.getElementById("btn-guardar").innerText = "Guardar Empleado";
    document.getElementById("btn-cancelar").classList.add("d-none");
}

function cerrarSesion() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}