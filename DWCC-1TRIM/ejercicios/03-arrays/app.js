const envios = [
  { destino: "Mercado", zona: "Norte", orden: 10, paquetes: 3, entregado: false },
  { destino: "Estación", zona: "Sur", orden: 1, paquetes: 4, entregado: false },
  { destino: "Museo", zona: "Norte", orden: 1, paquetes: 9, entregado: true },
  { destino: "Colegio", zona: "Norte", orden: 2, paquetes: 2, entregado: false }
];

function resolver({ zona }) {
  // TODO: seleccionar, ordenar, transformar y acumular.
  const enviosSinEntregar = envios.filter((envio) => envio.zona === zona && envio.entregado === false);
  const enviosSinEntregarOrdenados = [...enviosSinEntregar].sort((a,b) => a.orden - b.orden);
  
  const destinos = enviosSinEntregarOrdenados.map(envio => envio.destino);
  const numPaquetes = enviosSinEntregarOrdenados.reduce((total, envio) => total + envio.paquetes, 0)

  return {destinos, numPaquetes};
}
