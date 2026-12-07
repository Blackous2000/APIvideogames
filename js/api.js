var API_KEY = "2d6c56e3929a425092e01068cb791111";
var API_RAWG = "https://api.rawg.io/api/games";

var API_MOCK = "https://6b12381f346a7b14ea74bd81.mockapi.io/api/v1/Videojuegos";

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

function listarVideojuegos() {

    return fetch(API_MOCK)
    .then(function(respuesta) {
        return respuesta.json();
    });

}

function agregarVideojuego(juego) {

    return fetch(API_MOCK, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(juego)
    });

}

function actualizarVideojuego(id, juego) {

    return fetch(API_MOCK + "/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(juego)
    });

}

function eliminarVideojuego(id) {

    return fetch(API_MOCK + "/" + id, {
        method: "DELETE"
    });

}
