import { afterEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import { crearStore } from '../app/store.js';
import App from '../App.jsx';

afterEach(() => {
  server.resetHandlers();
});

function renderApp(initialEntries = ['/catalogo']) {
  const store = crearStore();
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>
        <App />
      </MemoryRouter>
    </Provider>
  );
}

describe('Integración Lecturas para Todos', () => {
  it('muestra acceso directo al catálogo y limita a máximo 10 libros al filtrar por Ficción', async () => {
    const user = userEvent.setup();
    renderApp(['/catalogo']);

    expect(screen.getByRole('heading', { name: /Catálogo de Libros por Género/i })).toBeInTheDocument();
    expect(screen.queryByLabelText(/contraseña/i)).not.toBeInTheDocument();

    const botonFiccion = await screen.findByRole('button', { name: 'Ficción' });
    await user.click(botonFiccion);

    const seccionLibros = await screen.findByRole('region', { name: /Listado de libros/i });
    await waitFor(() => {
      const tarjetas = within(seccionLibros).getAllByRole('article');
      expect(tarjetas.length).toBe(10);
    });
  });

  it('muestra copias prestadas, disponibles, ISBN y usuarios en catálogo y detalle, y limpia detalle al salir', async () => {
    const user = userEvent.setup();
    renderApp(['/catalogo']);

    expect(await screen.findByText('Cien años de soledad')).toBeInTheDocument();
    expect(screen.getByText(/ISBN 978-0307474728/i)).toBeInTheDocument();
    expect(screen.getAllByText('Camila Rojas').length).toBeGreaterThan(0);

    const enlacesDetalle = screen.getAllByRole('link', { name: /Ver detalle del libro/i });
    await user.click(enlacesDetalle[0]);

    expect(await screen.findByRole('heading', { name: 'Cien años de soledad' })).toBeInTheDocument();
    expect(screen.getByText(/Préstamo: 01\/12\/2026/i)).toBeInTheDocument();
    expect(screen.getByText(/Devolución: 22\/12\/2026/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Volver al catálogo por género/i }));
    expect(
      await screen.findByRole('heading', { name: /Catálogo de Libros por Género/i })
    ).toBeInTheDocument();
  });

  it('navega a Usuarios y Préstamos, cubre estados y permite reintentar ante error', async () => {
    const user = userEvent.setup();
    let fallarPrestamos = true;

    server.use(
      http.post('/graphql', () => {
        if (fallarPrestamos) {
          fallarPrestamos = false;
          return HttpResponse.json(
            { message: 'Falla temporal en préstamos' },
            { status: 503 }
          );
        }
        return HttpResponse.json({
          data: {
            usuariosConPrestamos: [
              {
                id: 'usr-1',
                nombre: 'Valentina Herrera',
                prestamos: [
                  {
                    prestamoId: 'p-1',
                    activo: false,
                    fechaPrestamo: '2026-12-02',
                    fechaDevolucion: '2026-12-23',
                    libro: {
                      titulo: 'Sapiens: De animales a dioses',
                      autor: 'Yuval Noah Harari',
                      isbn: '978-0062316097',
                    },
                  },
                  {
                    prestamoId: 'p-2',
                    activo: true,
                    fechaPrestamo: '2026-12-05',
                    fechaDevolucion: '',
                    libro: null,
                  },
                ],
              },
              {
                id: 'usr-2',
                nombre: 'Diego Morales',
                prestamos: [],
              },
            ],
          },
        });
      })
    );

    renderApp(['/prestamos']);

    expect(await screen.findByRole('alert')).toHaveTextContent(/Falla temporal en préstamos/i);
    await user.click(screen.getByRole('button', { name: /Reintentar/i }));

    expect(
      await screen.findByRole('heading', { name: /Usuarios y Préstamos Registrados/i })
    ).toBeInTheDocument();
    expect(await screen.findByText('Valentina Herrera')).toBeInTheDocument();
    expect(screen.getByText('Devuelto')).toBeInTheDocument();
    expect(screen.getByText('Activo')).toBeInTheDocument();
    expect(screen.getByText(/Título no disponible/i)).toBeInTheDocument();
    expect(screen.getByText(/Este usuario no registra libros en préstamo/i)).toBeInTheDocument();
  });

  it('muestra tarjeta sin usuarios prestados y detalle sin préstamos activos tras reintentar', async () => {
    const user = userEvent.setup();
    let fallarDetalle = true;

    server.use(
      http.get('/api/libros', () =>
        HttpResponse.json({
          genero: 'Todos',
          totalEnGenero: 1,
          limiteAplicado: 10,
          libros: [
            {
              id: 'lib-libre',
              titulo: 'Libro sin préstamos',
              autor: 'Autor de Prueba',
              genero: 'Ensayo',
              isbn: '978-1234567890',
              copiasTotales: 3,
              copiasPrestadas: 0,
              copiasDisponibles: 3,
            },
          ],
        })
      ),
      http.post('/graphql', async ({ request }) => {
        const body = await request.json();
        if (body?.query?.includes('ObtenerDetalleLibro')) {
          if (fallarDetalle) {
            fallarDetalle = false;
            return HttpResponse.json(
              { message: 'Falla transitoria en detalle' },
              { status: 503 }
            );
          }
          return HttpResponse.json({
            data: {
              detalleLibro: {
                id: 'lib-libre',
                titulo: 'Libro sin préstamos',
                autor: 'Autor de Prueba',
                genero: 'Ensayo',
                isbn: '978-1234567890',
                copiasTotales: 3,
                copiasPrestadas: 0,
                copiasDisponibles: 3,
                usuariosConCopiasPrestadas: [],
              },
            },
          });
        }
        return HttpResponse.json({
          data: { usuariosConPrestamos: [] },
        });
      })
    );

    renderApp(['/libros/lib-libre']);
    expect(await screen.findByRole('alert')).toHaveTextContent(/Falla transitoria en detalle/i);
    await user.click(screen.getByRole('button', { name: /Reintentar/i }));

    expect(await screen.findByRole('heading', { name: 'Libro sin préstamos' })).toBeInTheDocument();
    expect(
      screen.getByText(/No hay copias prestadas de este libro en este momento/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Volver al catálogo por género/i }));
    expect(await screen.findByText(/Sin copias prestadas actualmente/i)).toBeInTheDocument();
  });

  it('permite reintentar cuando falla la consulta del catálogo', async () => {
    const user = userEvent.setup();
    server.use(
      http.get('/api/libros', () =>
        HttpResponse.json({ message: 'Error temporal del servicio' }, { status: 503 })
      )
    );

    renderApp(['/catalogo']);

    expect(await screen.findByRole('alert')).toHaveTextContent(/Error temporal del servicio/i);
    server.resetHandlers();

    await user.click(screen.getByRole('button', { name: /Reintentar/i }));
    expect(await screen.findByText('Cien años de soledad')).toBeInTheDocument();
  });
});