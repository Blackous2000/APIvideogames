document.getElementById("formLogin").onsubmit = function(event) {

    event.preventDefault();

    var usuario = document.getElementById("usuario").value;
    var password = document.getElementById("password").value;

    if (usuario == "Pablo" && password == "12345") {

        localStorage.setItem("sesion", "activa");

        window.location.href = "administrador.html";

    } 
    if (usuario == "Emiliano" && password == "12345") {

        localStorage.setItem("sesion", "activa");

        window.location.href = "administrador.html";

    }else {

        document.getElementById("mensaje").innerHTML = "Usuario o contraseña incorrectos.";

    }

};
