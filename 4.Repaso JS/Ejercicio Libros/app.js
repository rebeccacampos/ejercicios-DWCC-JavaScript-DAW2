"use strict";

/*
 * CATÁLOGO DE LIBROS — 32 TODOs, sin soluciones ocultas ni dependencias.
 * Lee en orden: teoría → objetivo → pista → comprobación.
 * Los return provisionales solo permiten cargar el archivo sin errores.
 * Sustitúyelos al resolver cada función: NO son implementaciones correctas.
 *
 * Bloque 1: datos y strings (01–10).
 * Bloque 2: objetos y arrays (11–20), practicables en consola.
 * Bloque 3: DOM y eventos (21–32).
 * Abre index.html y las herramientas de desarrollo del navegador.
 */

const librosIniciales = [
  {
    id: "1",
    titulo: "  JavaScript desde cero  ",
    autor: "Ana López",
    precio: 20,
    disponible: true,
    etiquetas: "javascript, fundamentos, web",
    detalles: { idioma: "español" },
  },
  {
    id: "2",
    titulo: "CSS moderno",
    autor: "Luis Pérez",
    precio: 25,
    disponible: false,
    etiquetas: "css, diseño, web",
  },
  {
    id: "3",
    titulo: "DOM en acción",
    autor: "Marta Ruiz",
    precio: 15,
    disponible: true,
    etiquetas: "javascript, dom, web",
  },
  {
    id: "4",
    titulo: "JavaScript avanzado",
    autor: "Ana López",
    precio: 30,
    disponible: true,
    etiquetas: "javascript, avanzado",
  },
];

// Bloque 1: Datos y Strings (TODO 01 al 10)

// TODO 01 — Copiar un array con spread.
// TEORÍA: asignar un array a otra variable comparte su referencia. [...array]
// crea otro array, pero conserva las referencias de los objetos que contiene.
// OBJETIVO: sustituye [] por una copia superficial de librosIniciales.
// COMPRUEBA: libros !== librosIniciales, pero libros[0] === librosIniciales[0].
let libros = [...librosIniciales];

if (libros !== librosIniciales && libros[0] === librosIniciales[0]) {
  console.log(`TODO 01 CORRECTO`);
  console.log(`LIBROS INICIALES:`);
  console.log(librosIniciales);
  console.log(`LIBROS INICIALES: `);
  console.log(libros);
}

function leerCampo(libro, campo) {
  // TODO 02 — Acceso a propiedades.
  // TEORÍA: objeto.precio usa una clave fija; objeto[variable] evalúa la variable.
  // OBJETIVO: devuelve la propiedad indicada por campo sin usar condicionales.
  // COMPRUEBA: leerCampo(librosIniciales[0], "precio") devuelve 20.

  return libro[campo];
}

console.log(`TODO 02: ${leerCampo(libros[0], "etiquetas")}`);
console.log(`TODO 02: ${leerCampo(libros[0], "precio")}`);

function normalizarLibro(libro) {
  // TODO 03 — Desestructurar con alias y valores por defecto; trim.
  // TEORÍA: { propiedad: alias = valor } extrae y renombra una propiedad.
  // El valor por defecto se aplica a undefined, no a null ni a "".
  // OBJETIVO: extrae titulo como tituloOriginal, autor y etiquetas; extrae
  // editorial con "Desconocida" por defecto. Limpia título y autor con trim().
  // Los datos de entrada tienen etiquetas como string; esta función recibe
  // siempre datos sin normalizar, también cuando vienen del formulario.

  //libro.titulo = libro.tituloOriginal;
  let {
    autor,
    detalles,
    disponible,
    etiquetas,
    id,
    precio,
    titulo: tituloOriginal, // con los dos puntos estamos extrayendo la propiedad original titulo en la variable de nombre tituloOriginal
    editorial = "Desconocida",
  } = libro;

  console.log(`TODO 03`);
  console.log(`Titulo y autor SIN LIMPIAR: ${autor} | ${tituloOriginal}`);

  tituloOriginal = tituloOriginal.trim();
  autor = autor.trim();

  console.log(
    `Titulo y autor LIMPIOS: ${autor} | ${tituloOriginal} | Editorial: ${editorial}`,
  );

  // TODO 04 — Crear un slug con métodos de string.
  // TEORÍA: los strings son inmutables; los métodos devuelven nuevos strings.
  // OBJETIVO: título limpio → minúsculas → espacios sustituidos por guiones.
  // PISTA: encadena toLowerCase() y replaceAll(" ", "-"). No hace falta quitar
  // tildes ni tratar espacios interiores repetidos en este ejercicio.
  // COMPRUEBA: el primer libro produce "javascript-desde-cero".

  let slug = tituloOriginal.toLowerCase().replaceAll(" ", "-");
  console.log(`TODO 04 ${slug}`);

  // TODO 05 — Convertir un string en un array de etiquetas.
  // TEORÍA: split separa; map transforma; filter conserva o descarta elementos.
  // OBJETIVO: separa por comas, aplica trim y minúsculas a cada etiqueta,
  // y descarta etiquetas vacías. Conserva duplicadas si las hay.
  // COMPRUEBA: " JS, , DOM " se convierte en ["js", "dom"].

  let arrayEtiquetas = etiquetas
    .split(",")
    .map((etiqueta) => etiqueta.trim().toLowerCase()) // Limpiamos y ponemos en minúsculas cada elemento
    .filter((etiqueta) => etiqueta !== ""); // Descartamos los vacíos

  // TODO 06 — Construir un objeto sin modificar el original.
  // TEORÍA: en { ...objeto, propiedad: nuevoValor }, la última propiedad gana.
  // OBJETIVO: devuelve una copia con titulo y autor limpios, etiquetas como
  // array, slug y editorial. Conserva id, precio, disponible y detalles.
  // COMPRUEBA: normalizarLibro(librosIniciales[0]) !== librosIniciales[0].

  libro = {
    ...libro,
    titulo: tituloOriginal,
    autor,
    etiquetas: arrayEtiquetas,
    slug,
    editorial,
  };

  return libro;
}

console.log(normalizarLibro(libros[0]));

function prepararLibros(datos) {
  // TODO 07 — Transformar una colección con map.
  // TEORÍA: map devuelve un array nuevo, con un resultado por elemento.
  // OBJETIVO: aplica normalizarLibro a cada libro y devuelve el nuevo array.
  // COMPRUEBA: prepararLibros(librosIniciales)[0].etiquetas es un array.
  datos = datos.map((libro) => normalizarLibro(libro));

  return datos;
}

console.log(prepararLibros(librosIniciales)[0].etiquetas);
console.log(prepararLibros(librosIniciales));

function resumirTitulo(titulo, limite = 24) {
  // TODO 08 — length y slice.
  // TEORÍA: length es una propiedad (sin paréntesis); slice(inicio, fin)
  // extrae hasta fin sin incluirlo. Para estos títulos no necesitamos tratar emojis.
  // OBJETIVO: si supera limite, devuelve los primeros limite caracteres + "…";
  // en caso contrario, devuelve el título completo. No alteres el string original.
  // COMPRUEBA: resumirTitulo("JavaScript", 4) devuelve "Java…".

  if (titulo.length > limite) {
    titulo = titulo.slice(0, limite) + "…";
  }

  return titulo;
}

console.log(resumirTitulo("JavaScript", 4));

function obtenerIniciales(autor) {
  // TODO 09 — Encadenar split, filter, map, at, toUpperCase y join.
  // TEORÍA: at(0) obtiene el primer elemento; join es de ARRAYS, no de strings.
  // OBJETIVO: "  ana   lópez  " → "AL". Para "" devuelve "".
  // PISTA: limpia, separa por espacios, elimina partes vacías, transforma
  // cada palabra en su inicial mayúscula y une sin separador.

  /*console.log(autor + " - antes de trim()")

  // limpiamos espacios
  autor = autor.trim();
  console.log(autor + " - despues de trim()")

  // Separamos por espacios
  autor = autor.split(" ")
  console.log(autor)

  // Usamos filter para quitar los elementos vacíos (por si hay espacios dobles)
  autor = autor.filter(
    (elemento) => elemento != "")
  console.log(autor)

  autor = autor.map(
    (palabra) => palabra.at(0).toUpperCase() 
  ).join("")
  console.log(autor)*/

  if (!autor || autor.trim() == "") {
    return "";
  } else {
    //limpiamos espacios
    autor = autor.trim();

    // Separamos por espacios
    autor = autor
      .split(" ")
      .filter((elemento) => elemento != "")
      .map((palabra) => palabra.at(0).toUpperCase())
      .join("");
    return autor;
  }
}

console.log(obtenerIniciales("  ana   lópez  "));
console.log(obtenerIniciales(""));

function analizarTexto(texto) {
  // TODO 10 — startsWith, endsWith e indexOf.
  // TEORÍA: includes responde sí/no; indexOf devuelve la posición o -1.
  // startsWith/endsWith comprueban prefijos/sufijos. Distinguen mayúsculas.
  // OBJETIVO: devuelve { empiezaPorJS, terminaEnPDF, posicionDOM } usando
  // una copia del texto sin espacios exteriores y en minúsculas. Comprueba
  // el prefijo "javascript", el sufijo ".pdf" y la posición de "dom".
  // COMPRUEBA: " JavaScript DOM.pdf " produce true, true y 11 respectivamente.

  let limpio = texto.trim().toLowerCase();

  return {
    empiezaPorJS: limpio.startsWith("javascript"),
    terminaEnPDF: limpio.endsWith(".pdf"),
    posicionDOM: limpio.indexOf("dom"),
  };
}

console.log(analizarTexto(" JavaScript DOM.pdf "));

// Bloque 2: Objetos y Arrays (TODO 11 al 20)

function quitarId(libro) {
  // TODO 11 — Rest en objetos.
  // TEORÍA: { clave, ...resto } separa una propiedad y agrupa las demás.
  // Spread expande; rest recoge. delete, en cambio, modificaría el objeto destino.
  // OBJETIVO: devuelve otro objeto sin id, conservando el original intacto.
  // PISTA: extrae id y devuelve el resto. No uses delete sobre libro.

  let { id, ...resto } = libro;
  return resto;
}

console.log(quitarId(libros[0]));

function inspeccionarObjeto(libro) {
  // TODO 12 — Object.keys, Object.values, Object.entries y Object.hasOwn.
  // TEORÍA: producen claves, valores y pares [clave, valor]; hasOwn comprueba
  // si una propiedad pertenece al propio objeto, aunque su valor sea undefined.
  // OBJETIVO: devuelve { claves, valores, entradas, tienePrecio }.
  // COMPRUEBA: para { precio: 0 }, obtienes ["precio"], [0], [["precio", 0]], true.

  return {
    claves: Object.keys(libro),
    valores: Object.values(libro),
    entradas: Object.entries(libro),
    tienePrecio: Object.hasOwn(libro, "precio"),
  };
}

console.log("TODO12");
console.log(inspeccionarObjeto(libros[1]));

function obtenerIdioma(libro) {
  // TODO 13 — Acceso opcional ?. y valor alternativo ??.
  // TEORÍA: ?. evita fallar ante null/undefined; ?? usa el valor alternativo
  // solo ante null/undefined. || también reemplazaría 0, false y "".
  // OBJETIVO: lee detalles.idioma, o devuelve "Sin especificar" si falta.
  // COMPRUEBA: obtenerIdioma({}) no lanza errores; un idioma "" se conserva.

  return libro.detalles?.idioma ?? "Sin especificar";
}

console.log(obtenerIdioma(libros[2]));

// TODO 13 EXTENSION: devolver todos los idiomas de los libros

function obtenerIdiomasLibros(datos) {
  let idiomasLibros = [];
  datos.forEach((libro) =>
    idiomasLibros.push([libro.id, obtenerIdioma(libro)]),
  );

  return idiomasLibros;
}

console.log("TODO 13 EXTENSION");
console.log(obtenerIdiomasLibros(libros));

function explorarCopia(libro) {
  // TODO 14 — Referencias y copia superficial.
  // OBJETIVO: copia libro con spread y devuelve { copia, esOtroObjeto, comparteDetalles }.
  // Compara con !== y ===, sin modificar nada.
  // COMPRUEBA con el primer libro: esOtroObjeto y comparteDetalles son true.
  // Una copia superficial NO independiza detalles. Para datos compatibles,

  // structuredClone hace copia profunda; no hace falta implementarla aquí.

  let copia = { ...libro };

  return {
    copia,
    esOtroObjeto: libro !== copia, // true porque son variables distintas (guardadas en espacios de memoria distintos)
    comparteDetalles: libro.detalles === copia.detalles,
  };
}

console.log("TODO 14");
console.log(explorarCopia(libros[2]));

function cambiarPrecio(datos, id, nuevoPrecio) {
  // TODO 15 — Actualización inmutable con map y spread.
  // OBJETIVO: si nuevoPrecio es un número finito >= 0, devuelve un nuevo array
  // con una copia del libro indicado y su precio actualizado. Los demás libros
  // mantienen su referencia. Si el precio es inválido, devuelve datos sin cambios.
  // PISTA: Number.isFinite, map, comparación por id y spread de objeto.
  // COMPRUEBA: el precio del libro original nunca cambia; 0 es válido.

  if (Number.isFinite(nuevoPrecio) && nuevoPrecio >= 0) {
    return datos.map((libro) =>
      libro.id === id ? { ...libro, precio: nuevoPrecio } : libro,
    );
  } else {
    return datos;
  }
}

console.log(libros[1]);
console.log(cambiarPrecio(libros, "2", 50));
console.log(cambiarPrecio(libros, "4", 500));

// no existen estos ID por lo que el map recorre y crea un nuevo array igual a datos
console.log(cambiarPrecio(libros, "-1", 50));
console.log(cambiarPrecio(libros, "0", 80));

function buscarPorId(datos, id) {
  // TODO 16 — find frente a filter.
  // TEORÍA: find devuelve el PRIMER elemento coincidente o undefined;
  // filter devuelve un ARRAY con todas las coincidencias.
  // OBJETIVO: devuelve el libro con ese id. Los identificadores son strings.
  return datos.find((libro) => libro.id === id);
}

let libroEncontrado = buscarPorId(libros, "2");
console.log(libroEncontrado);

function comprobarDisponibilidad(datos) {
  // TODO 17 — some y every.
  // TEORÍA: some pregunta "¿alguno?"; every pregunta "¿todos?".
  // OBJETIVO: devuelve { hayDisponibles, todosDisponibles }.
  // COMPRUEBA: para los datos iniciales, true y false.
  // En un array vacío: some da false y every da true. Compruébalo en consola.

  let hayDisponibles = datos.some((libro) => libro.disponible === true); // comprueba si al menos un elemento del array cumple con la condición dada.
  let todosDisponibles = datos.every((libro) => libro.disponible === true); // comprueba si todos los elementos del array cumplen con la condición dada.

  return { hayDisponibles, todosDisponibles };
}

console.log(comprobarDisponibilidad(libros));
let datosPrueba = [];
console.log(comprobarDisponibilidad(datosPrueba));

function ordenarLibros(datos, orden) {
  // TODO 18 — Ordenación sin mutar.
  // TEORÍA: sort modifica el array; toSorted devuelve uno nuevo. Sin comparador,
  // los números se ordenan como texto (10 aparece antes que 2).
  // OBJETIVO: "original" conserva el orden; "precio-asc" ordena por precio;
  // "titulo-asc" ordena alfabéticamente por título.

  // PISTA: toSorted((a, b) => ...); resta para números y localeCompare para texto.
  // Alternativa si tu navegador no tiene toSorted: copia con spread y usa sort.
  // COMPRUEBA: precios iniciales ordenados → [15, 20, 25, 30]; datos no cambia.

  let arraySorted;
  if (orden === "precio-asc") {
    // Resta para ordenar números de menor a mayor
    arraySorted = datos.toSorted((a, b) => a.precio - b.precio);
  } else if (orden === "titulo-asc") {
    // localeCompare para ordenar texto alfabéticamente
    arraySorted = datos.toSorted((a, b) =>
      a.titulo.toLowerCase().localeCompare(b.titulo.toLowerCase()),
    );
  } else if (orden === "original") {
    // Devolvemos una copia para mantener el orden original sin mutar
    arraySorted = [...datos];
  }

  return arraySorted; // Crea y devuelve un array nuevo ya ordenado, protegiendo tus datos originales de cambios accidentales (lo que se conoce como mutación)
}

let librosPrueba = prepararLibros(libros); // importante quitar los espacios y normalizar los datos que se van a comparar sino no da bien el resultado
console.log("TODO 18");
console.log(ordenarLibros(librosPrueba, "precio-asc"));
console.log(ordenarLibros(librosPrueba, "titulo-asc"));
console.log(ordenarLibros(librosPrueba, "original"));

/*

Cuando usas toSorted(), le pasas una función flecha (a, b) => .... 
Esta función le dice a JavaScript cómo debe comparar dos elementos del array 
para saber cuál va antes y cuál va después.


JavaScript va recorriendo tu lista de libros de dos en dos.

  a representa un elemento (un libro).

  b representa el siguiente elemento (el otro libro).

JavaScript necesita que tu función devuelva un número para saber el orden entre esos dos:

  Si devuelve un número negativo, significa que a debe ir antes que b.

  Si devuelve un número positivo, significa que b debe ir antes que a.

  Si devuelve (0), se quedan tal como están porque son iguales.

  Nuevamente dos libros, pero ahora comparamos su propiedad titulo (que es un texto/string).


¿Por qué usamos localeCompare? 

  Con los textos no podemos usar el signo menos (-) porque JavaScript no sabe restar letras. 
  localeCompare es un método especial de los strings que compara alfabéticamente dos palabras 
  y devuelve automáticamente un número negativo, cero o positivo según corresponda 
  (teniendo en cuenta incluso acentos y eñes).

*/

function filtrarLibros(datos, filtros) {
  // TODO 19 — filter, includes y condiciones combinadas.
  // CONTRATO: filtros = { busqueda: string, soloDisponibles: boolean,
  // precioMaximo: number }. El precio llega como string desde el input.
  // OBJETIVO: busca por título O autor, sin mayúsculas ni espacios exteriores;
  // combina eso con disponibilidad Y precio máximo. "" significa sin límite.
  // PISTA: desestructura filtros y normaliza la búsqueda una sola vez.
  // No conviertas "" directamente: Number("") es 0. Un límite no vacío debe
  // ser finito y >= 0; si es inválido, devuelve [] para no mostrar datos engañosos.
  // COMPRUEBA: buscar " ANA " y máximo "25" deja solo el libro "1".

  let { busqueda = "", soloDisponibles = false, precioMaximo = "" } = filtros;

  busqueda = busqueda.trim().toLowerCase();

  let limitePrecio = null;
  if (precioMaximo !== "") {
    limitePrecio = Number(precioMaximo);
    if (!Number.isFinite(limitePrecio) || limitePrecio < 0) {
      return [];
    }
  }

  return datos.filter((libro) => {
    const coincideTexto =
      busqueda === "" ||
      libro.titulo.toLowerCase().includes(busqueda) ||
      libro.autor.toLowerCase().includes(busqueda);

    const coincidePrecio =
      limitePrecio === null || libro.precio <= limitePrecio;

    const coincideDisponibilidad = !soloDisponibles || libro.disponible;

    return coincideTexto && coincidePrecio && coincideDisponibilidad;
  });
}

let filtros = { busqueda: "ANA", soloDisponibles: true, precioMaximo: 25 };
console.log("TODO 19");
console.log(filtrarLibros(libros, filtros));

function filtrarLibrosV2(datos, filtros) {
  // Usando un solo filter como hicimos en clase

  const { busqueda, soloDisponibles, precioMaximo } = filtros;
  const busquedaLimpia = busqueda.trim().toLowerCase();

  return datos.filter((libro) => {
    let coincideTexto =
      libro.autor.trim().toLowerCase().includes(busquedaLimpia) ||
      libro.titulo.trim().toLowerCase().includes(busquedaLimpia);

    let coincideDisponibilidad = libro.disponible && soloDisponibles;
    let coincideRangoPrecio = libro.precio <= precioMaximo;

    return coincideTexto && coincideDisponibilidad && coincideRangoPrecio; // este es el predicado logico que decide si el libro se devuelve o no
  });
}

function calcularResumen(datos) {
  // TODO 20 — reduce y acumuladores.
  // TEORÍA: reduce combina elementos en un valor; proporciona un valor inicial
  // para que también funcione con []. Cada vuelta debe devolver el acumulador.
  // OBJETIVO: devuelve { cantidad, total, media }, con media 0 si no hay libros.
  // PISTA: suma los precios con reduce y usa length para la cantidad.
  // COMPRUEBA: datos iniciales → { cantidad: 4, total: 90, media: 22.5 }.
  // Aquí practicamos aritmética; en una app financiera real usaríamos céntimos.

  const total = datos.reduce((acc, libro) => acc + libro.precio, 0);
  const cantidad = datos.length;

  // usar reduce() -> con la variable acc
  return { cantidad: cantidad, total: total, media: cantidad === 0 ? 0 : total/cantidad };
  // media: cantidad === 0 ? 0 : total/cantidad
}

// Un selector resuelto sirve de ejemplo; completa el resto en el siguiente paso.
const elementos = {
  formulario: document.querySelector("#formulario-libro"),
  busqueda: null, // document.querySelector("#busqueda")
  precioMaximo: null, // document.querySelector("#precio-maximo")
  soloDisponibles: null, // document.querySelector("#solo-disponibles")
  orden: null, // document.querySelector("#orden")
  catalogo: null, // document.querySelector("#catalogo")
  resumen: null, // document.querySelector("#resumen")
  sinResultados: null, // document.querySelector("#sin-resultados")
  mensaje: null, // document.querySelector("#mensaje-formulario")
};

// Bloque 3: DOM y Eventos (TODO 21 al 32)

function conectarDOM(elementos) {
  // TODO 21 — querySelector y referencias al DOM.
  // TEORÍA: querySelector devuelve el primer elemento coincidente o null.
  // OBJETIVO: sustituye los null de elementos por sus nodos. Puedes hacerlo
  // arriba o asignar aquí. Los id están en index.html; mensaje corresponde
  // a #mensaje-formulario. No necesitas seleccionar lo mismo en cada render.
  // COMPRUEBA: elementos.catalogo es un HTMLUListElement, no un string.

  //const claves = Object.keys(elementos) // aqui tengo todas las claves por orden
  elementos.busqueda = document.querySelector("#busqueda");
  elementos.precioMaximo = document.querySelector("#precio-maximo");
  elementos.soloDisponibles = document.querySelector("#solo-disponibles");
  elementos.orden = document.querySelector("#orden");
  elementos.catalogo = document.querySelector("#catalogo");
  elementos.resumen = document.querySelector("#resumen");
  elementos.sinResultados = document.querySelector("#sin-resultados");
  elementos.mensaje = document.querySelector("#mensaje-formulario");
  elementos.prueba = document.querySelector("#prueba"); //lo creamos primero en el html y ahora creamos el selector

  /*
  for (let clave in elementos) {
    console.log(`${clave}: ${elementos[clave]}`)
  }
    */

  return elementos;
}

console.log("TODO 21");
console.log(conectarDOM(elementos));

function crearTarjeta(libro) {
  // TODO 22 — Crear elementos y separar datos de presentación.
  // OBJETIVO: desestructura el libro y crea un <li> con clase "tarjeta".
  // Crea un <h3>, párrafos y un botón usando document.createElement.
  // PISTA: classList.add y textContent. No uses innerHTML con datos de usuarios.

  const { id, titulo, autor, precio, disponible, etiquetas, editorial, slug = "" } = libro;
  const li = document.createElement("li");
  li.classList.add("tarjeta");

  // crear los nodos que indica
  const h3 = document.createElement("h3");
  const autorDOM = document.createElement("p");
  const importe = document.createElement("p");
  const editorialDOM = document.createElement("p");
  const idiomaDOM = document.createElement("p");
  const disponibilidadDOM = document.createElement("p");
  const etiquetasDOM = document.createElement("p");
  const detalleDOM = document.createElement("p");

  const boton = document.createElement("button");

  // TODO 23 — Rellenar nodos, propiedades, dataset y append.
  // OBJETIVO: muestra título abreviado, autor con iniciales, precio, editorial,
  // idioma, disponibilidad, etiquetas unidas por " · ", slug y longitud del título.
  // PISTA: reutiliza resumirTitulo, obtenerIniciales, obtenerIdioma y join.
  // El botón tendrá texto "Eliminar", type="button" y dataset.id = id.
  // Usa append para introducir los nodos en el <li> y devuelve ese <li>.
  // COMPRUEBA: un título "<img src=x>" se muestra como texto, nunca como HTML.

  h3.textContent = resumirTitulo(titulo);
  h3.title = titulo;
  const textoEtiquetas = Array.isArray(etiquetas) ? etiquetas.join(" · ") : String(etiquetas ?? "");

  autorDOM.textContent = `Autor/a: ${obtenerIniciales(autor)}`;
  importe.textContent = `Precio: ${precio}`;
  editorialDOM.textContent = `${editorial}`;
  idiomaDOM.textContent = `${obtenerIdioma(libro)}`;
  disponibilidadDOM.textContent = disponible ? "Disponible" : "No disponible";;
  //etiquetasDOM.textContent = `${etiquetas.join(" · ")}`; // da error porque hay que aplicarle la normalización al libro (join funciona solo con arrays no con cadenas de texto)
  etiquetasDOM.textContent = textoEtiquetas;
  detalleDOM.textContent = `${slug} · ${titulo.length}`;
  boton.textContent = "Eliminar";
  boton.type = "button";
  boton.dataset.id = id;

  // añadimos los nodos creados a li
  li.append(
    h3,
    autorDOM,
    importe,
    editorialDOM,
    idiomaDOM,
    disponibilidadDOM,
    etiquetasDOM,
    detalleDOM,
    boton,
  );

  return li;
}

//console.log(crearTarjeta(libros[0]));

function renderizarLibros(datos) {
  // TODO 24 — Vaciar y reconstruir el listado; hidden y classList.
  // TEORÍA: replaceChildren() vacía un nodo; append acepta varios nodos.
  // OBJETIVO: crea tarjetas con map, reemplaza las anteriores y muestra
  // #sin-resultados solo si datos.length === 0. Usa hidden para ese mensaje.
  // PISTA: puedes pasar un array de nodos usando spread como argumentos.
  // Activa la clase "sin-libros" en el catálogo con classList.toggle(clase, condición).
  // COMPRUEBA: ejecutar dos veces el render no duplica tarjetas.

  // REVISAR ESTO EN CASA
  elementos.catalogo.replaceChildren(...datos.map(crearTarjeta)); // creamos la copia para asegurarnos de que no cambiamos los datos originales (programación defensiva)
  elementos.sinResultados.hidden = datos.length !== 0;
  elementos.catalogo.classList.toggle("sin-libros", datos.length === 0);
}

function renderizarResumen(datos) {
  // TODO 25 — Desestructuración y template literals en el DOM.
  // OBJETIVO: usa calcularResumen y muestra cantidad, total y media en #resumen.
  // PISTA: desestructura el resultado, usa `${expresion}` y toFixed(2) en importes.
  // toFixed devuelve un string: úsalo para presentar, no para seguir sumando.

  const { cantidad, total, media } = calcularResumen(datos);
  elementos.resumen.textContent = `Cantidad: ${cantidad} | Total: ${total.toFixed(2)} | Media: ${media.toFixed(2)}`;
}

function actualizarVista(libros) {
  // TODO 26 — Conectar el flujo completo.
  // OBJETIVO: lee value de búsqueda/precio/orden y checked del checkbox;
  // construye filtros, filtra libros, ordena el resultado y pásalo a ambos renders.
  // TEORÍA: los inputs dan strings con value; checked proporciona un booleano.
  // Cada actualización parte de libros, no del último resultado filtrado.

  // filtrosLibros
  // tengo que usar renderizarLibros() + renderizarLibros()
  // boton que llama a actualizarVista() para probar que recogemos correctamente los values de los inputs

  // prueba con el botón #prueba de que reogemos bien los inputs del formulario -> importante saber usar .addEventListener()
  /*elementos.prueba.addEventListener("click", () => {
    console.log("Inputs del formulario");
    console.log(elementos.busqueda.value);
    console.log(elementos.precioMaximo.value);
    console.log(elementos.orden.value);
    console.log(elementos.soloDisponibles.checked);
  });*/

  const busquedaValue = elementos.busqueda.value;
  const precioValue = elementos.precioMaximo.value;
  const ordenValue = elementos.orden.value;
  const disponibleValue = elementos.soloDisponibles.checked;

  const filtros = {
    busqueda: busquedaValue,
    precioMaximo: precioValue,
    soloDisponibles: disponibleValue,
  };

  const librosCumplenFiltros = filtrarLibros(libros, filtros);
  const librosFiltradosYOrdenados = ordenarLibros(
    librosCumplenFiltros,
    ordenValue,
  );
  // librosFiltradosYOrdenadosPro = ordenarLibros(filtrarLibros(libros, filtros), ordenValue);

  // ordenamos los libros una vez ya estan filtrados -> más optimizado -> no ordenamos libros que no necesitamos

  renderizarLibros(librosFiltradosYOrdenados);
  renderizarResumen(librosFiltradosYOrdenados);

  // ver por qué da error al pulsar el botón
}

conectarDOM(elementos); // importante para que exista el boton #prueba
//elementos.prueba.addEventListener("click", actualizarVista); // .addEventListener tiene dos argumentos -> la accion y una función

function leerFormulario(formulario) {
  // TODO 27 — Leer campos de un formulario.
  // OBJETIVO: devuelve { titulo, autor, precio, etiquetas, disponible }.
  // PISTA: formulario.elements.namedItem("titulo").value; usa checked para
  // disponible. Conserva precio como STRING aquí para poder detectar el vacío.
  // No normalices etiquetas todavía: normalizarLibro lo hará tras validar.

  // queremos añadir un nuevo libro

  return {
    titulo: formulario.elements.namedItem("titulo").value,
    autor: formulario.elements.namedItem("autor").value,
    precio: formulario.elements.namedItem("precio").value,
    etiquetas: formulario.elements.namedItem("etiquetas").value,
    disponible: formulario.elements.namedItem("disponible").checked,
  };
}

function validarLibro(datos) {
  // TODO 28 — Validar antes de guardar.
  // OBJETIVO: devuelve un mensaje si título/autor quedan vacíos al aplicar trim,
  // si el precio está vacío, no es finito o es negativo. Devuelve "" si todo vale.
  // PISTA: comprueba el string vacío ANTES de Number(datos.precio), después
  // usa Number.isFinite. No rechaces 0 por confundirlo con false.
  // COMPRUEBA: "", "   ", "hola", "Infinity" y "-1" no son precios válidos; "0" sí.

  if (datos.titulo.trim() === "") return "Escribe un título";
  if (datos.autor.trim() === "") return "Escribe un autor";
  if (datos.precio.trim() === "") return "Escribe un precio";

  const precio = Number(datos.precio); // variable auxiliar

  // comprueba que sea un numero finito y no infinito y que el precio sea mayor que 0
  if (!Number.isFinite(precio) || precio < 0)
    return "El precio debe ser un numero finito y mayor que cero";

  return ""; // si todo esta bien se retorna ""
}

function registrarEventos() {
  // TODO 29 — input, change y click.
  // TEORÍA: addEventListener recibe una FUNCIÓN, no el resultado de ejecutarla.
  // OBJETIVO: búsqueda/precio escuchan input; checkbox/orden escuchan change.
  // Todos llaman a actualizarVista. El catálogo escucha click y llama a
  // manejarClickCatalogo. Registra los listeners una sola vez, no al renderizar.
  // El listener de submit ya está preparado al final como ejemplo.

  // los inputs van a llamar a actualizar vista y también el que lanza los checkboxs -> change y el submit
  // vamos a centralizar todos los listeners que lanza esta aplicación

  // el primer argumento que recibe actualizarVista() es el objeto evento, no el array libros. por eso tenemos que envolverlo para poder pasar libros de forma explícita y que no de error.
  // forma incorrecta
  /*elementos.busqueda.addEventListener("input", actualizarVista);
  elementos.precioMaximo.addEventListener("input", actualizarVista);
  elementos.orden.addEventListener("change", actualizarVista);
  elementos.soloDisponibles.addEventListener("change", actualizarVista);
  elementos.catalogo.addEventListener("click", manejarClickCatalogo);*/

  // forma correcta
  elementos.busqueda.addEventListener("input", () => actualizarVista(libros));
  elementos.precioMaximo.addEventListener("input", () => actualizarVista(libros));
  elementos.orden.addEventListener("change", () => actualizarVista(libros));
  elementos.soloDisponibles.addEventListener("change", () => actualizarVista(libros));
  elementos.catalogo.addEventListener("click", manejarClickCatalogo);

  // este listener de submit del formulario ya está registrado al final del archivo, así que no hace falta duplicarlo aquí
  /*elementos.formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    manejarEnvio(evento);
  });*/
}

function manejarEnvio(evento) {
  // TODO 30 — Añadir un libro sin mutar y comunicar el resultado.
  // OBJETIVO: lee y valida los datos. Si fallan, muestra el mensaje en
  // elementos.mensaje y termina sin guardar ni borrar los campos.
  // Si valen, construye un objeto con id = crypto.randomUUID(), precio numérico
  // y el resto de datos; normalízalo y añádelo creando otro array con spread.
  // Después: reset del formulario, mensaje de éxito y actualizarVista().
  // PISTA: evento.currentTarget es el formulario; la última propiedad prevalece
  // al combinar objetos. Mantén los filtros: el libro nuevo podría quedar oculto.
  // crypto.randomUUID requiere un navegador moderno y un contexto seguro;
  // si no está disponible al abrir el archivo, usa localhost (ver README).

  // Obtenemos el formulario que disparó el evento submit y leemos sus campos
  const formulario = evento.currentTarget;
  const datos = leerFormulario(formulario);

  // Validamos los datos antes de guardar; si hay error, lo mostramos y salimos
  const error = validarLibro(datos);
  if (error) {
    elementos.mensaje.textContent = error;
    return;
  }

  // Creamos el objeto con id único y precio numérico, y lo normalizamos
  // (normalizarLibro devuelve un objeto nuevo sin alterar el original)
  const nuevoLibro = normalizarLibro({
    ...datos,
    id: crypto.randomUUID(),
    precio: Number(datos.precio),
  });

  // Generamos un nuevo array con spread para no mutar el array actual
  libros = [...libros, nuevoLibro];

  // Limpiamos los campos del formulario, informamos al usuario y refrescamos la vista
  formulario.reset();
  elementos.mensaje.textContent = "Libro añadido correctamente.";
  actualizarVista(libros);
}

function manejarClickCatalogo(evento) {
  // TODO 31 — Delegación de eventos, closest y filter.
  // TEORÍA: target es donde comenzó el click; currentTarget es el contenedor
  // que escucha. closest busca el propio nodo o su ancestro coincidente.
  // OBJETIVO: busca un button[data-id] desde evento.target; si no existe,
  // termina. Comprueba que pertenece al catálogo con contains antes de actuar.
  // Lee dataset.id, elimina ese libro con filter y llama a actualizarVista.
  // COMPRUEBA: pulsar el título no borra nada; eliminar funciona también
  // en tarjetas creadas después de registrar el listener.
  
  // Buscamos el botón con data-id más cercano al elemento clicado (o el mismo)
  const boton = evento.target.closest("button[data-id]");

  // Si no se clicó dentro de un botón de eliminar o no pertenece al catálogo, salimos
  if (!boton || !elementos.catalogo.contains(boton)) {
    return;
  }

  // Recuperamos el id del libro desde dataset.id y filtramos para excluirlo sin mutar
  const idEliminar = boton.dataset.id;
  libros = libros.filter((libro) => libro.id !== idEliminar);

  // Refrescamos tarjetas y resumen con la lista actualizada
  actualizarVista(libros);

}

function iniciar() {
  // TODO 32 — Arrancar, en orden.
  // OBJETIVO: conecta el DOM, normaliza el array de trabajo con prepararLibros,
  // registra los eventos y actualiza la vista. Hazlo una sola vez.
  // TEORÍA: defer en el <script> permite que el HTML exista al ejecutar este archivo.
  // COMPRUEBA: 4 tarjetas, total 90.00 y media 22.50 al recargar la página.

  // 1. Enlazamos las referencias del DOM con el objeto elementos
  conectarDOM(elementos);

  // 2. Normalizamos los datos iniciales para trabajar con títulos limpios, slugs y arrays de etiquetas
  libros = prepararLibros(librosIniciales);

  // 3. Registramos una sola vez los listeners de filtros, orden, catálogo y formulario
  registrarEventos();

  // 4. Pintamos el estado inicial en pantalla (tarjetas y resumen)
  actualizarVista(libros);
}

// Ejemplo resuelto de evento: evita la recarga incluso mientras faltan los TODOs.
// preventDefault cancela la acción del navegador, no detiene la propagación.
elementos.formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  manejarEnvio(evento);  
});

iniciar();

/*
 * AUTOCOMPROBACIÓN OPCIONAL
 * Ejecuta comprobarEjercicio() en consola tras resolver los bloques 1 y 2.
 * Estos asserts expresan resultados esperados, no son la solución.
 * Que pasen NO comprueba el DOM: completa también la lista del README.
 */
function comprobarEjercicio() {
  const entradaAntes = JSON.stringify(librosIniciales);
  const datos = prepararLibros(librosIniciales);
  console.assert(datos !== librosIniciales, "07: map debe crear otro array");
  console.assert(datos[0] !== librosIniciales[0], "06: devuelve otro objeto");
  console.assert(
    datos[0].titulo === "JavaScript desde cero",
    "03: limpia el título",
  );
  console.assert(
    datos[0].slug === "javascript-desde-cero",
    "04: revisa el slug",
  );
  console.assert(
    Array.isArray(datos[0].etiquetas),
    "05: etiquetas debe ser un array",
  );
  console.assert(
    normalizarLibro({
      ...librosIniciales[0],
      etiquetas: " JS, , DOM ",
    }).etiquetas.join("|") === "js|dom",
    "05: limpia etiquetas y descarta vacías",
  );
  console.assert(
    resumirTitulo("JavaScript", 4) === "Java…",
    "08: revisa slice",
  );
  console.assert(
    obtenerIniciales("  ana   lópez  ") === "AL",
    "09: revisa iniciales",
  );
  console.assert(obtenerIniciales("") === "", "09: contempla el string vacío");
  console.assert(
    analizarTexto(" JavaScript DOM.pdf ").posicionDOM === 11,
    "10: revisa indexOf",
  );
  console.assert(!Object.hasOwn(quitarId(datos[0]), "id"), "11: excluye id");
  console.assert(
    inspeccionarObjeto({ precio: 0 }).tienePrecio,
    "12: cero también es un precio",
  );
  console.assert(obtenerIdioma({}) === "Sin especificar", "13: falta detalles");
  console.assert(
    obtenerIdioma({ detalles: { idioma: "" } }) === "",
    "13: ?? no reemplaza vacío",
  );
  const copia = explorarCopia(datos[0]);
  console.assert(
    copia.esOtroObjeto && copia.comparteDetalles,
    "14: revisa referencias",
  );
  const actualizados = cambiarPrecio(datos, "1", 0);
  console.assert(
    actualizados !== datos &&
      actualizados[0].precio === 0 &&
      datos[0].precio === 20,
    "15: actualiza sin mutar",
  );
  console.assert(
    actualizados[1] === datos[1],
    "15: conserva los demás objetos",
  );
  console.assert(
    cambiarPrecio(datos, "1", -1) === datos,
    "15: rechaza negativos",
  );
  console.assert(
    buscarPorId(datos, "3")?.titulo === "DOM en acción",
    "16: revisa find",
  );
  console.assert(
    buscarPorId(datos, "no-existe") === undefined,
    "16: id inexistente",
  );
  console.assert(
    !comprobarDisponibilidad([]).hayDisponibles &&
      comprobarDisponibilidad([]).todosDisponibles,
    "17: array vacío",
  );
  const ordenAntes = datos.map((libro) => libro.id).join();
  console.assert(
    ordenarLibros(datos, "precio-asc")
      .map((libro) => libro.precio)
      .join() === "15,20,25,30",
    "18: comparador numérico",
  );
  console.assert(
    datos.map((libro) => libro.id).join() === ordenAntes,
    "18: no ordenes el original",
  );
  const visibles = filtrarLibros(datos, {
    busqueda: " ANA ",
    soloDisponibles: false,
    precioMaximo: "25",
  });
  console.assert(
    visibles.length === 1 && visibles[0].id === "1",
    "19: combina filtros",
  );
  console.assert(
    filtrarLibros(datos, {
      busqueda: "",
      soloDisponibles: false,
      precioMaximo: "",
    }).length === 4,
    "19: vacío no significa cero",
  );
  console.assert(
    calcularResumen(datos).total === 90 &&
      calcularResumen(datos).media === 22.5,
    "20: suma y media",
  );
  console.assert(
    calcularResumen([]).media === 0,
    "20: evita dividir entre cero",
  );
  console.assert(
    JSON.stringify(librosIniciales) === entradaAntes,
    "No modifiques los datos iniciales",
  );
  console.info(
    "Fin de comprobaciones. Revisa los mensajes 'Assertion failed'; también faltan las pruebas visuales del README.",
  );
}

comprobarEjercicio()