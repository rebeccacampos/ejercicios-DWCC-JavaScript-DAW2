const sesiones = [
  { id: 10, titulo: "Laboratorio de <form>", sala: "B2", confirmada: true },
  { id: 20, titulo: "Diseño de iconos", sala: "A1", confirmada: false },
  { id: 30, titulo: "Teclados abiertos", sala: "C3", confirmada: true }
];
const modelo = document.querySelector("#modelo");
const cartelera = document.querySelector("#cartelera");
const resumen = document.querySelector("#resumen");

function pintar(visibles) {
  // TODO: limpiar, clonar, rellenar e insertar. 
  // Trabaja con visibles, no siempre con sesiones.

  cartelera.replaceChildren() // al llamarlo sin argumentos borra todos los hijos del elemento y lo deja vacio
  visibles.forEach(sesion => {
    const copiaModelo = modelo.cloneNode(true);
    copiaModelo.removeAttribute("id");
    copiaModelo.hidden = false;

    copiaModelo.querySelector(".titulo").textContent = sesion.titulo;
    copiaModelo.querySelector(".sala").textContent = sesion.sala;
    copiaModelo.dataset.id = sesion.id;
    
    if (sesion.confirmada) {
      copiaModelo.querySelector(".estado").classList.add("destacada");
      copiaModelo.classList.add("destacada");
      copiaModelo.querySelector(".estado").textContent = "Confirmada"
    } else {
            copiaModelo.querySelector(".estado").textContent = "Pendiente"

    }
    
    cartelera.appendChild(copiaModelo);
  });

  resumen.textContent = visibles.length ?  visibles.length  : "Sin sesiones";

}

// El cableado se facilita para que puedas centrarte en el DOM.
document.querySelector("#todas").addEventListener("click", () => pintar(sesiones));
document.querySelector("#confirmadas").addEventListener("click", () => pintar(sesiones.filter(s => s.confirmada)));
document.querySelector("#vacia").addEventListener("click", () => pintar([]));
pintar(sesiones);
