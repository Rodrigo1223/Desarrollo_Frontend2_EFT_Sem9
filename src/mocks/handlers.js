import { http, HttpResponse } from 'msw';
import {
  GENEROS,
  LIBROS,
  LIMITE_POR_GENERO,
  construirLibroConDisponibilidad,
  construirUsuariosConPrestamos,
} from './data.js';

export const handlers = [
  http.get('/api/generos', () => {
    return HttpResponse.json({ generos: GENEROS });
  }),

  http.get('/api/libros', ({ request }) => {
    const url = new URL(request.url);
    const generoParam = url.searchParams.get('genero');

    if (generoParam === 'ErrorHTTP') {
      return HttpResponse.json(
        { message: 'No se pudo consultar el catálogo en el servidor simulado.' },
        { status: 500 }
      );
    }

    const filtrados =
      generoParam && generoParam !== 'Todos'
        ? LIBROS.filter((libro) => libro.genero === generoParam)
        : LIBROS;

    const limitados = filtrados.slice(0, LIMITE_POR_GENERO).map(construirLibroConDisponibilidad);

    return HttpResponse.json({
      genero: generoParam || 'Todos',
      totalEnGenero: filtrados.length,
      limiteAplicado: LIMITE_POR_GENERO,
      libros: limitados,
    });
  }),

  http.post('/graphql', async ({ request }) => {
    const body = await request.json().catch(() => ({}));
    const queryStr = typeof body?.query === 'string' ? body.query : '';
    const variables = body?.variables || {};

    if (queryStr.includes('ObtenerUsuariosPrestamos')) {
      return HttpResponse.json({
        data: {
          usuariosConPrestamos: construirUsuariosConPrestamos(),
        },
      });
    }

    if (queryStr.includes('ObtenerDetalleLibro')) {
      const libroEncontrado = LIBROS.find((item) => item.id === variables?.id);

      if (!libroEncontrado) {
        return HttpResponse.json({
          data: { detalleLibro: null },
          errors: [{ message: 'Libro no encontrado en el catálogo.' }],
        });
      }

      return HttpResponse.json({
        data: {
          detalleLibro: construirLibroConDisponibilidad(libroEncontrado),
        },
      });
    }

    return HttpResponse.json({
      data: {},
      errors: [{ message: 'Operación GraphQL no soportada en el mock.' }],
    });
  }),
];