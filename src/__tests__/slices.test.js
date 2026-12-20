import { afterEach, describe, expect, it } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import { crearStore } from '../app/store.js';
import {
  cargarGeneros,
  cargarLibrosPorGenero,
  cargarDetalleLibro,
  seleccionarGenero,
  limpiarDetalleLibro,
} from '../features/catalogo/catalogoSlice.js';
import { cargarUsuariosConPrestamos } from '../features/prestamos/prestamosSlice.js';

afterEach(() => {
  server.resetHandlers();
});

describe('Slices de Redux y servicios REST / GraphQL', () => {
  it('actualiza el género seleccionado y limpia el detalle del libro', () => {
    const store = crearStore({
      catalogo: {
        generos: ['Todos', 'Misterio'],
        generoSeleccionado: 'Todos',
        libros: [],
        totalEnGenero: 0,
        limiteAplicado: 10,
        estado: 'idle',
        error: null,
        libroSeleccionado: { id: 'lib-1', titulo: 'Cien años de soledad' },
        estadoDetalle: 'succeeded',
        errorDetalle: null,
      },
      prestamos: { usuarios: [], estado: 'idle', error: null },
    });

    store.dispatch(seleccionarGenero('Misterio'));
    expect(store.getState().catalogo.generoSeleccionado).toBe('Misterio');

    store.dispatch(limpiarDetalleLibro());
    expect(store.getState().catalogo.libroSeleccionado).toBeNull();
    expect(store.getState().catalogo.estadoDetalle).toBe('idle');
  });

  it('carga géneros, libros por género, detalle por GraphQL y usuarios con préstamos', async () => {
    const store = crearStore();

    await store.dispatch(cargarGeneros());
    expect(store.getState().catalogo.generos).toContain('Ficción');

    await store.dispatch(cargarLibrosPorGenero('Todos'));
    expect(store.getState().catalogo.estado).toBe('succeeded');
    expect(store.getState().catalogo.libros.length).toBeLessThanOrEqual(10);

    await store.dispatch(cargarDetalleLibro('lib-1'));
    expect(store.getState().catalogo.estadoDetalle).toBe('succeeded');
    expect(store.getState().catalogo.libroSeleccionado?.titulo).toBe('Cien años de soledad');

    await store.dispatch(cargarUsuariosConPrestamos());
    expect(store.getState().prestamos.estado).toBe('succeeded');
    expect(store.getState().prestamos.usuarios.length).toBeGreaterThan(0);
  });

  it('maneja errores HTTP y GraphQL con y sin mensaje en catálogo y préstamos', async () => {
    server.use(
      http.get('/api/generos', () =>
        HttpResponse.json({ generos: null })
      ),
      http.get('/api/libros', () =>
        HttpResponse.json({ message: '' }, { status: 500 })
      ),
      http.post('/graphql', () =>
        HttpResponse.json({
          errors: [{}],
        })
      )
    );

    const store = crearStore();

    await store.dispatch(cargarGeneros());
    expect(store.getState().catalogo.generos).toEqual(['Todos']);

    await store.dispatch(cargarLibrosPorGenero('Ficción'));
    expect(store.getState().catalogo.estado).toBe('failed');
    expect(typeof store.getState().catalogo.error).toBe('string');

    await store.dispatch(cargarDetalleLibro('lib-1'));
    expect(store.getState().catalogo.estadoDetalle).toBe('failed');
    expect(typeof store.getState().catalogo.errorDetalle).toBe('string');

    await store.dispatch(cargarUsuariosConPrestamos());
    expect(store.getState().prestamos.estado).toBe('failed');
    expect(typeof store.getState().prestamos.error).toBe('string');
  });

  it('maneja respuestas nulas en GraphQL, errores de red y acciones rejected sin payload', async () => {
    server.use(
      http.get('/api/libros', () => HttpResponse.error()),
      http.post('/graphql', async ({ request }) => {
        const body = await request.json().catch(() => ({}));
        if (body?.query?.includes('ObtenerDetalleLibro')) {
          return HttpResponse.json({ data: { detalleLibro: null } });
        }
        return HttpResponse.json({ data: { usuariosConPrestamos: null } });
      })
    );

    const store = crearStore();

    await store.dispatch(cargarLibrosPorGenero('Ficción'));
    expect(store.getState().catalogo.estado).toBe('failed');

    await store.dispatch(cargarDetalleLibro('lib-inexistente'));
    expect(store.getState().catalogo.estadoDetalle).toBe('succeeded');
    expect(store.getState().catalogo.libroSeleccionado).toBeNull();

    await store.dispatch(cargarUsuariosConPrestamos());
    expect(store.getState().prestamos.estado).toBe('succeeded');
    expect(store.getState().prestamos.usuarios).toEqual([]);

    store.dispatch(cargarLibrosPorGenero.rejected({ message: '' }, 'req-1', 'Ficción', undefined));
    store.dispatch(cargarDetalleLibro.rejected({ message: '' }, 'req-2', 'lib-1', undefined));
    store.dispatch(cargarUsuariosConPrestamos.rejected({ message: '' }, 'req-3', undefined, undefined));

    expect(store.getState().catalogo.error).toBeTruthy();
    expect(store.getState().catalogo.errorDetalle).toBeTruthy();
    expect(store.getState().prestamos.error).toBeTruthy();
  });
});