export class ErrorServicio extends Error {
  constructor(mensaje, tipo = 'GENERAL', status = null) {
    super(mensaje);
    this.name = 'ErrorServicio';
    this.tipo = tipo;
    this.status = status;
  }
}

async function realizarFetchSeguro(url, options = {}) {
  try {
    const respuesta = await fetch(url, options);
    if (!respuesta.ok) {
      let mensajeServidor = '';
      try {
        const cuerpoError = await respuesta.json();
        mensajeServidor = cuerpoError?.message || '';
      } catch {
        mensajeServidor = '';
      }
      throw new ErrorServicio(
        mensajeServidor || `Error HTTP ${respuesta.status} al consultar el servicio.`,
        'HTTP',
        respuesta.status
      );
    }
    return respuesta;
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new ErrorServicio('La consulta fue cancelada.', 'ABORT');
    }
    if (error instanceof ErrorServicio) {
      throw error;
    }
    throw new ErrorServicio(
      'No fue posible conectar con el servidor simulado. Verifica la red o reintenta.',
      'RED'
    );
  }
}

export async function obtenerGenerosRest(signal) {
  const respuesta = await realizarFetchSeguro('/api/generos', { signal });
  const datos = await respuesta.json();
  return Array.isArray(datos?.generos) ? datos.generos : ['Todos'];
}

export async function obtenerLibrosPorGeneroRest(genero = 'Todos', signal) {
  const params = new URLSearchParams();
  if (genero && genero !== 'Todos') {
    params.set('genero', genero);
  }
  const queryString = params.toString();
  const url = queryString ? `/api/libros?${queryString}` : '/api/libros';

  const respuesta = await realizarFetchSeguro(url, { signal });
  return respuesta.json();
}

async function ejecutarGraphQL(query, variables = {}, signal) {
  const respuesta = await realizarFetchSeguro('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal,
  });

  const payload = await respuesta.json();
  if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
    throw new ErrorServicio(
      payload.errors[0]?.message || 'Error en la consulta GraphQL.',
      'GRAPHQL'
    );
  }

  return payload?.data;
}

export async function obtenerUsuariosConPrestamosGraphQL(signal) {
  const query = `
    query ObtenerUsuariosPrestamos {
      usuariosConPrestamos {
        id
        nombre
        prestamos {
          prestamoId
          fechaPrestamo
          fechaDevolucion
          activo
          libro {
            id
            titulo
            autor
            isbn
            genero
          }
        }
      }
    }
  `;

  const data = await ejecutarGraphQL(query, {}, signal);
  return Array.isArray(data?.usuariosConPrestamos) ? data.usuariosConPrestamos : [];
}

export async function obtenerDetalleLibroGraphQL(id, signal) {
  const query = `
    query ObtenerDetalleLibro($id: ID!) {
      detalleLibro(id: $id) {
        id
        titulo
        autor
        isbn
        genero
        copiasTotales
        copiasPrestadas
        copiasDisponibles
        usuariosConCopiasPrestadas {
          prestamoId
          usuarioId
          nombre
          fechaPrestamo
          fechaDevolucion
        }
      }
    }
  `;

  const data = await ejecutarGraphQL(query, { id }, signal);
  return data?.detalleLibro || null;
}