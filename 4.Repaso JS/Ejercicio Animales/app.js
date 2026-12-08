// TODO: Cuando HTML5 permita el envío, evita la recarga, recoge los datos con FormData y muéstralos en consola.

//const formulario = document.getElementById("formulario");

// e -> el evento que acabo de capturar
/* 
formulario.addEventListener("submit", (e) => {
    e.preventDefault(); // impedir el comportamiento por defecto (que no haga lo que el navegador quiere hacer que es enviarlo al lado servidor, asi lo puede imprimir por consola)
    
    console.log("Formulario enviado");
    const campos = formulario.elements;

    console.log(campos.nombre.value);

    let codigo = document.getElementById("cp").value;
    console.log(codigo);

    let solicitud = {
        nombre: null,
        email: null,
        codigoPostal: null,
    }
})*/


const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita la recarga de la página
    
    console.log("Formulario enviado");
    
    const campos = formulario.elements;

    // Comprobamos que el campo exista antes de leer su valor
    const nombreValor = campos.nombre ? campos.nombre.value : "";
    console.log("Nombre:", nombreValor);

    const cpInput = document.getElementById("cp");
    const codigo = cpInput ? cpInput.value : "";
    console.log("Código Postal:", codigo);

    let solicitud = {
        nombre: nombreValor,
        email: null,
        codigoPostal: codigo,
    };

    console.log("Objeto solicitud:", solicitud);
});