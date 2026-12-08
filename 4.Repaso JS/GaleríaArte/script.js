const cuadros = [
  {
    titulo: "La noche estrellada",
    autor: "Vincent van Gogh",
    anio: 1889,
    imagen: "noche.jpg",
  },
  {
    titulo: "Impresión, sol naciente",
    autor: "Claude Monet",
    anio: 1872,
    imagen: "impresion.jpg",
  },
  {
    titulo: "El beso",
    autor: "Gustav Klimt",
    anio: 1907,
    imagen: "beso.jpg",
  },
  {
    titulo: "El grito",
    autor: "Edvard Munch",
    anio: 1893,
    imagen: "grito.jpg",
  },
  {
    titulo: "La joven de la perla",
    autor: "Johannes Vermeer",
    anio: 1665,
    imagen: "perla.jpg",
  },
  {
    titulo: "La gran ola",
    autor: "Katsushika Hokusai",
    anio: 1831,
    imagen: "ola.jpg",
  },
];


// solucion con document.createElement()

const contenedorGaleria = document.querySelector("#galeria")


cuadros.forEach(cuadro => {

  const contenedorCuadro = document.createElement("div");
  contenedorCuadro.classList.add("cuadro");

  let imagenSRC = "./img/" + cuadro.imagen;
  let titulo = cuadro.titulo;
  let autorAño = cuadro.autor + " - " + cuadro.anio;

  // la imagen
  const etiquetaIMG = document.createElement("img");
  etiquetaIMG.src = imagenSRC;
  etiquetaIMG.alt = titulo;

  const etiquetaTitulo = document.createElement("h2");
  etiquetaTitulo.textContent = cuadro.titulo;

  const etiquetaAutor = document.createElement("p");
  etiquetaAutor.textContent = autorAño;

  contenedorCuadro.appendChild(etiquetaIMG);
  contenedorCuadro.appendChild(etiquetaTitulo);
  contenedorCuadro.appendChild(etiquetaAutor);

  contenedorGaleria.appendChild(contenedorCuadro);
});


// solución usando .innerHTML


const contenedorGaleriaV2 = document.querySelector("#galeriaV2")

cuadros.forEach(c => {
  contenedorGaleriaV2.innerHTML += `
      <div class="cuadro">
        <img src="${"./img/" + c.imagen}" alt="${c.titulo}"></img>
        <h2>${c.titulo}</h2>
        <p>${c.autor}</p>
        <p>${c.anio}</p>
      </div>
    `;
});

