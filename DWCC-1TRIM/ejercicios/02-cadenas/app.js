function resolver({ archivo }) {
  // TODO: normalizar una copia, reconocer el sufijo y separar las dos partes.
  // TODO: devolver la etiqueta o el mensaje que corresponda.
  const archivoLimpio = archivo.trim().toLowerCase();
  if (archivoLimpio.endsWith(".mp3") || archivoLimpio.endsWith(".wav")) {
    const posicionExtension = archivoLimpio.lastIndexOf("."); // me da la posicion del ultimo punto
    const extension = archivoLimpio.slice(posicionExtension); // devuelve a partir de la posicion especificada
    
    const archivoConGuiones = archivoLimpio.slice(0, posicionExtension);
    
    const arrayNombre = archivoConGuiones.split("_");
    const nombreNormalizado = arrayNombre.join(" "); 
    const titulo = nombreNormalizado.trim();
    if (titulo == "") return "Falta el titulo";
    
    return `${titulo} - ${extension.toUpperCase()}`

  } else {
    return "Formato no admitido";
  }
}
