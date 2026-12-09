function resolver({ copias }) {
  // TODO: distinguir vacío de cero; convertir y comprobar que sea un entero.
  // TODO: separar las dos tarifas y devolver el importe en céntimos.
  const numCopiasLimpio = copias.trim()
  
  if (numCopiasLimpio === "") return "Falta la cantidad"; // trim ya daria error si es undefined o null
  
  const cantidad = Number(numCopiasLimpio);

  if (cantidad < 0 
        || !Number.isInteger(cantidad)) return "Cantidad no válida";
  
  if (cantidad <=10) { 
    return cantidad*10 
  } else if (cantidad>10) {
    return 100 + (cantidad-10) * 6;
  }

}
