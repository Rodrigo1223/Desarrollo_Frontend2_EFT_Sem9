import { formatearFecha, formatearIsbn } from '../utils/formatters.js';

export default function UsuarioPrestamoCard({ usuario }) {
  const prestamos = Array.isArray(usuario?.prestamos) ? usuario.prestamos : [];

  return (
    <article className="bg-white border border-stone-200 rounded-xl p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200">
        <h3 className="text-lg font-bold text-stone-900">{usuario.nombre}</h3>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
          {prestamos.length} {prestamos.length === 1 ? 'préstamo registrado' : 'préstamos registrados'}
        </span>
      </div>

      {prestamos.length === 0 ? (
        <p className="text-sm text-stone-500 mt-4">
          Este usuario no registra libros en préstamo.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {prestamos.map((prestamo) => (
            <div
              key={prestamo.prestamoId}
              className="border border-stone-200/80 bg-stone-50/70 rounded-lg p-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-stone-900">
                    {prestamo.libro?.titulo || 'Título no disponible'}
                  </p>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      prestamo.activo
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-stone-200 text-stone-700'
                    }`}
                  >
                    {prestamo.activo ? 'Activo' : 'Devuelto'}
                  </span>
                </div>
                <p className="text-sm text-stone-600 mt-0.5">
                  Autor: {prestamo.libro?.autor || 'Autor no disponible'} ·{' '}
                  {formatearIsbn(prestamo.libro?.isbn)}
                </p>
              </div>

              <div className="text-sm text-stone-700 md:text-right shrink-0">
                <p>
                  <span className="font-medium">Préstamo:</span>{' '}
                  {formatearFecha(prestamo.fechaPrestamo)}
                </p>
                <p>
                  <span className="font-medium">Devolución:</span>{' '}
                  {formatearFecha(prestamo.fechaDevolucion)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
