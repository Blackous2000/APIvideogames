window.onload = function() {

    if (localStorage.getItem("sesion") != "activa") {
        window.location.href = "index.html";
    }

    cargarTabla();

    document.getElementById("formJuego").onsubmit = function(event) {
        event.preventDefault();
        guardarJuego();
    };

};


// MOSTRAR VIDEOJUEGOS
function cargarTabla() {

    listarVideojuegos().then(function(juegos) {

        var tabla = document.getElementById("tablaJuegos");

        tabla.innerHTML = "";

        juegos.forEach(function(juego) {

            tabla.innerHTML +=
                "<tr>" +
                "<td>" + juego.nombre + "</td>" +
                "<td>" + juego.genero + "</td>" +
                "<td>" + juego.plataforma + "</td>" +
                "<td>" +
                '<button onclick="editarJuego(' + juego.id + ')">Editar</button> ' +
                '<button onclick="borrarJuego(' + juego.id + ')">Eliminar</button>' +
                "</td>" +
                "</tr>";

        });

    });

}


// GUARDAR VIDEOJUEGO
function guardarJuego() {

    var id = document.getElementById("idJuego").value;

    var juego = {
        nombre: document.getElementById("nombre").value,
        genero: document.getElementById("genero").value,
        plataforma: document.getElementById("plataforma").value,
        desarrolladora: document.getElementById("desarrolladora").value,
        lanzamiento: document.getElementById("lanzamiento").value,
        imagen: document.getElementById("imagen").value,
        descripcion: document.getElementById("descripcion").value
    };

    if (id == "") {

        agregarVideojuego(juego).then(function() {
            limpiarFormulario();
            cargarTabla();
        });

    } else {

        actualizarVideojuego(id, juego).then(function() {
            limpiarFormulario();
            cargarTabla();
        });

    }

}


// EDITAR VIDEOJUEGO
function editarJuego(id) {

    listarVideojuegos().then(function(juegos) {

        juegos.forEach(function(juego) {

            if (juego.id == id) {

                document.getElementById("idJuego").value = juego.id;
                document.getElementById("nombre").value = juego.nombre;
                document.getElementById("genero").value = juego.genero;
                document.getElementById("plataforma").value = juego.plataforma;
                document.getElementById("desarrolladora").value = juego.desarrolladora;
                document.getElementById("lanzamiento").value = juego.lanzamiento;
                document.getElementById("imagen").value = juego.imagen;
                document.getElementById("descripcion").value = juego.descripcion;

            }

        });

    });

}


// ELIMINAR VIDEOJUEGO
function borrarJuego(id) {

    if (confirm("¿Deseas eliminar este videojuego?")) {

        eliminarVideojuego(id).then(function() {
            cargarTabla();
        });

    }

}


// LIMPIAR FORMULARIO
function limpiarFormulario() {

    document.getElementById("idJuego").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("genero").value = "";
    document.getElementById("plataforma").value = "";
    document.getElementById("desarrolladora").value = "";
    document.getElementById("lanzamiento").value = "";
    document.getElementById("imagen").value = "";
    document.getElementById("descripcion").value = "";

}


// CERRAR SESIÓN
function cerrarSesion() {

    localStorage.removeItem("sesion");

    window.location.href = "index.html";

}