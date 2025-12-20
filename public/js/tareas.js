//console.log(estoy conec);
let tareas = [{ titulo: "Estudiar JS", estado: true },{ titulo: "Hacer deber", estado: false },{ titulo: "Leer", estado: true },{ titulo: "Estudiar JS", estado: true },{ titulo: "Hacer deber", estado: false },{ titulo: "Leer", estado: true }];

function mostrarTareas() {
    let contenedor = document.getElementById("tablaTareas");
    contenedor.innerHTML = "";

    for (let i = 0; i < tareas.length; i++) {

        if (tareas[i].estado === true) {
            contenedor.innerHTML =
                contenedor.innerHTML +
                "<p>" + tareas[i].titulo + " - Completada</p>";
        }

        if (tareas[i].estado === false) {
            contenedor.innerHTML =
                contenedor.innerHTML +
                "<p>" + tareas[i].titulo + " - Pendiente</p>";
        }
    }
}


function contarTareas() {
    let completadas = 0;
    let pendientes = 0;

    for (let i = 0; i < tareas.length; i++) {

        if (tareas[i].estado === true) {
            completadas = completadas + 1;
        }

        if (tareas[i].estado === false) {
            pendientes = pendientes + 1;
        }
    }

    document.getElementById("resultado").innerText =
        "Completadas: " + completadas +
        " | Pendientes: " + pendientes;
}

