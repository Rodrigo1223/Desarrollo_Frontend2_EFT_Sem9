import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cargarDetalleLibro, limpiarDetalleLibro } from '../features/catalogo/catalogoSlice.js';
import { formatearFecha, formatearIsbn } from '../utils/formatters.js';
import EstadoFeedback from '../components/EstadoFeedback.jsx';

export default function DetalleLibroPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { libroSeleccionado, estadoDetalle, errorDetalle } = useSelector(
    (state) => state.catalogo
  );

  useEffect(() => {
    if (!id) return undefined;
    const promesa = dispatch(cargarDetalleLibro(id));
    return () => {
      promesa.abort?.();
      dispatch(limpiarDetalleLibro());
    };
  }, [dispatch, id]);

  const manejarReintentar = () => {
    if (id) {
      dispatch(cargarDetalleLibro(id));
    }
  };

  const usuariosActivos = Array.isArray(libroSeleccionado?.usuariosConCopiasPrestadas)
    ? libroSeleccionado.usuariosConCopiasPrestadas
    : [];

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <Link
          to="/catalogo"
          className="inline-flex items-center text-sm font-semibold text-amber-800 hover:text-amber-950 underline underline-offset-4"
        >
          ← Volver al catálogo por género
        </Link>
      </div>

      <EstadoFeedback
        estado={estadoDetalle}
        error={errorDetalle}
        vacio={estadoDetalle === 'succeeded' && !libroSeleccionado}
        mensajeCarga="Cargando detalle del libro..."
        mensajeVacio="No se encontró información para el libro solicitado."
        onReintentar={manejarReintentar}
      />

      {estadoDetalle === 'succeeded' && libroSeleccionado && (
        <article className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-md bg-amber-100 text-amber-900">
              {libroSeleccionado.genero}
            </span>
            <span className="text-sm text-stone-600">
              {formatearIsbn(libroSeleccionado.isbn)}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-3">
            {libroSeleccionado.titulo}
          </h1>
          <p className="text-stone-600 mt-1">Autor: {libroSeleccionado.autor}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="bg-stone-50 border border-stone-200 rounded-lg p-3.5">
              <span className="block text-xs text-stone-600">Copias totales</span>
              <strong className="text-xl font-bold text-stone-900">
                {libroSeleccionado.copiasTotales}
              </strong>
            </div>
            <div className="bg-amber-50 border border-amber-200/70 rounded-lg p-3.5">
              <span className="block text-xs text-amber-900/80">Copias prestadas</span>
              <strong className="text-xl font-bold text-amber-950">
                {libroSeleccionado.copiasPrestadas}
              </strong>
            </div>
            <div className="bg-emerald-50 border border-emerald-200/70 rounded-lg p-3.5">
              <span className="block text-xs text-emerald-900/80">Copias disponibles</span>
              <strong className="text-xl font-bold text-emerald-950">
                {libroSeleccionado.copiasDisponibles}
              </strong>
            </div>
          </div>

          <section aria-label="Usuarios con copias prestadas" className="mt-8">
            <h2 className="text-lg font-bold text-stone-900 mb-3">
              Usuarios con copias prestadas actualmente
            </h2>
            {usuariosActivos.length === 0 ? (
              <p className="text-sm text-stone-500">
                No hay copias prestadas de este libro en este momento.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {usuariosActivos.map((usuario) => (
                  <li
                    key={usuario.prestamoId}
                    className="border border-stone-200 rounded-lg p-3.5 bg-stone-50/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <span className="font-semibold text-stone-900">{usuario.nombre}</span>
                    <span className="text-sm text-stone-600">
                      Préstamo: {formatearFecha(usuario.fechaPrestamo)} · Devolución:{' '}
                      {formatearFecha(usuario.fechaDevolucion)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </article>
      )}
    </main>
  );
}