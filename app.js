// Array donde guardamos los nombres de los amigos
let amigos = [];

// Función para agregar un amigo
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  // Validar que no esté vacío
  if (!nombre) {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // Validar duplicados
  if (amigos.includes(nombre)) {
    alert("Ese nombre ya fue agregado.");
    input.value = "";
    input.focus();
    return;
  }

  // Agregar al array
  amigos.push(nombre);

  // Mostrar en pantalla
  mostrarLista();

  // Limpiar input
  input.value = "";
  input.focus();
}

// Función para mostrar la lista de amigos
function mostrarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i] + " ";

    // Botón eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.style.marginLeft = "10px";
    btnEliminar.onclick = function () {
      eliminarAmigo(i);
    };

    li.appendChild(btnEliminar);
    lista.appendChild(li);
  }
}

// Función para eliminar un amigo
function eliminarAmigo(indice) {
  amigos.splice(indice, 1);
  mostrarLista();
}

// Función para sortear un amigo
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos para sortear. Por favor, agrega al menos uno.");
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const amigoSorteado = amigos[indiceAleatorio];

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}

// Detectar Enter en el input
document.getElementById("amigo").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    agregarAmigo();
  }
});
