window.onload = function() {

    obtenerJuegos().then(function(juegos) {
        mostrarJuegos(juegos);
    });

    cargarJuegosPropios();

};


// MOSTRAR VIDEOJUEGOS DE RAWG
function mostrarJuegos(juegos) {

    var contenedor = document.getElementById("contenedorJuegos");

    contenedor.innerHTML = "";

    juegos.forEach(function(juego) {

        contenedor.innerHTML +=
            '<div class="col-md-4 col-lg-3">' +
                '<div class="card game-card">' +
                    '<img src="' + juego.background_image + '">' +
                    '<div class="card-body">' +
                        '<h5>' + juego.name + '</h5>' +
                        '<p>Calificación: ' + juego.rating + '</p>' +
                        '<p>Fecha: ' + juego.released + '</p>' +
                    '</div>' +
                '</div>' +
            '</div>';

    });

}

// BUSCAR VIDEOJUEGOS EN RAWG
function buscarJuegos() {

    var busqueda = document.getElementById("buscar").value;

    obtenerJuegos(busqueda).then(function(juegos) {
        mostrarJuegos(juegos);
    });

}


// MOSTRAR VIDEOJUEGOS AGREGADOS POR BLACKGAME
function cargarJuegosPropios() {

    listarVideojuegos().then(function(juegos) {

        var contenedor = document.getElementById("juegosPropios");

        contenedor.innerHTML = "";

        // FILTRAR REGISTROS INCOMPLETOS
        juegos = juegos.filter(function(juego) {

            return juego.nombre &&
                   juego.genero &&
                   juego.plataforma &&
                   juego.desarrolladora &&
                   juego.imagen;

        });

        juegos.forEach(function(juego) {

            contenedor.innerHTML +=
                '<div class="col-md-4 col-lg-3">' +
                    '<div class="card game-card">' +
                        '<img src="' + juego.imagen + '">' +
                        '<div class="card-body">' +
                            '<h5>' + juego.nombre + '</h5>' +
                            '<p>Género: ' + juego.genero + '</p>' +
                            '<p>Plataforma: ' + juego.plataforma + '</p>' +
                            '<p>Desarrolladora: ' + juego.desarrolladora + '</p>' +
                        '</div>' +
                    '</div>' +
                '</div>';

        });

    });

}