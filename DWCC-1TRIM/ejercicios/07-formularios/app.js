const aviso = document.querySelector("#aviso");
// TODO: crea primero el formulario en index.html 
// y selecciona sus controles aquí.
const form = document.getElementById("formulario");
const objetoDescripcion = form.elements.objeto;
//console.log(objetoDescripcion);
const email = form.elements.email;
//console.log(email)

const contenedorErrorObjeto = document.getElementById("error");
//console.log(contenedorErrorObjeto)

// TODO: valida al escribir, 
// registra el envío y limpia el estado en reset.
function validarDatos() {
    const descripcionLimpia = objetoDescripcion.value.trim();
    if (descripcionLimpia.length <3 ) {
        contenedorErrorObjeto.textContent = "Tiene que tener como minimo 3 caracteres";
        contenedorErrorObjeto.hidden = false;
        return false;
    }
    contenedorErrorObjeto.textContent = "";
    return true;

}


objetoDescripcion.addEventListener("input", validarDatos);

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const valida = validarDatos();
    if (!valida || !form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const datos = new FormData(form);
    const objeto = datos.get("objeto").trim();
    const correo = datos.get("email");
    const dias = datos.getAll("dia");
    const textoDias = dias.length > 0 ? dias.join(", ") : "Sin preferencia";

    aviso.textContent = `Objeto: ${objeto} · Correo: ${correo} · Días: ${textoDias}`;
});


form.addEventListener("reset", () => {
    contenedorErrorObjeto.textContent = "";
    aviso.textContent = "";
});

// Exige que la descripción conserve al menos tres caracteres tras trim()
// Muestra el error junto al campo y límpialo al corregirlo.
