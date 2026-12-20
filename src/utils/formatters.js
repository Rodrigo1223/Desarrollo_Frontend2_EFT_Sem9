export function formatearFecha(fechaIso) {
  if (!fechaIso) {
    return 'Sin fecha';
  }

  const partes = fechaIso.split('-');
  if (partes.length === 3) {
    const [anio, mes, dia] = partes;
    return `${dia}/${mes}/${anio}`;
  }

  return fechaIso;
}

export function formatearIsbn(isbn) {
  if (!isbn) {
    return 'ISBN no disponible';
  }
  return `ISBN ${isbn}`;
}