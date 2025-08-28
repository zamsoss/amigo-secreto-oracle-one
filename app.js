// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombres = [];

function agregarNombre() {
  let nombre = document.getElementById("amigo").value;
  if (nombre) {
    nombres.push(nombre);
    document.getElementById("amigo").value = "";
    mostrarNombres();
  } else {
    alert("Por favor, ingresa un nombre.");
  }
}

function mostrarNombres() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    nombres.forEach((nombre) => {
        let li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });
}


function sortearAmigo() {
  if (nombres.length < 2) {
    alert("Necesitas al menos dos nombres para realizar el sorteo.");
    return;
  } 
  let indiceAleatorio = Math.floor(Math.random() * nombres.length);
  let amigoSecreto = nombres[indiceAleatorio];
  document.getElementById("resultado").textContent = `Tu amigo secreto es: ${amigoSecreto}`;
}

function nuevoJuego() {
  nombres = [];
  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").textContent = "";
  document.getElementById("amigo").value = "";
}