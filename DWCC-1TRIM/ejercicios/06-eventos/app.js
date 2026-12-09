const pistas = document.querySelector("#pistas");
const estado = document.querySelector("#estado");

// Herramienta de prueba: añade elementos después de registrar tus manejadores.
let siguiente = 1;
document.querySelector("#nueva").addEventListener("click", () => {
  const boton = pistas.querySelector("button").cloneNode(true);
  boton.dataset.pista = `Directo ${siguiente++}`;
  boton.querySelector("span").textContent = `▶ ${boton.dataset.pista}`;
  pistas.appendChild(boton);
});

// TODO: selecciona mediante delegación, observa la captura y responde a Escape.
pistas.addEventListener("click", e => {
  const boton = e.target.closest("button[data-pista]");
  if (!boton) { 
    return // si fue en el fondo, salimos y no imprimimos "selección"
  } 
  else {
    estado.textContent ="Preparada: " + boton.dataset.pista;
    console.log("seleccion")
  }
})

pistas.addEventListener("click", () => console.log("captura"), {capture: true}) 
// { capture: true } en #pistas sirve para comprobar en la consola que la bajada (captura) ocurre antes que la subida (selección) cuando pulsas una pista.

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    estado.textContent = "Ninguna pista";
  }
})