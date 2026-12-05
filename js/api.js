var API_KEY = "2d6c56e3929a425092e01068cb791111";
var API_RAWG = "https://api.rawg.io/api/games";

// API DE MOCKAPI
var API_MOCK = "https://6b12381f346a7b14ea74bd81.mockapi.io/api/v1/Videojuegos";

// MOSTRAR Y BUSCAR VIDEOJUEGOS EN RAWG
function obtenerJuegos(busqueda) {

    if (busqueda == undefined) {
        busqueda = "";
    }

    return fetch(API_RAWG + "?key=" + API_KEY + "&search=" + busqueda + "&page_size=12")
    .then(function(respuesta) {
        return respuesta.json();
    })
    .then(function(datos) {
        return datos.results;
    });

}


// MOSTRAR VIDEOJUEGOS DE MOCKAPI
function listarVideojuegos() {

    return fetch(API_MOCK)
    .then(function(respuesta) {
        return respuesta.json();
    });

}


// AGREGAR VIDEOJUEGO
function agregarVideojuego(juego) {

    return fetch(API_MOCK, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(juego)
    });

}


// EDITAR VIDEOJUEGO
function actualizarVideojuego(id, juego) {

    return fetch(API_MOCK + "/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(juego)
    });

}


// ELIMINAR VIDEOJUEGO
function eliminarVideojuego(id) {

    return fetch(API_MOCK + "/" + id, {
        method: "DELETE"
    });

}
