import { Link } from 'react-router-dom';
import { formatearIsbn } from '../utils/formatters.js';

export default function LibroCard({ libro }) {
  const usuariosPrestamo = Array.isArray(libro?.usuariosConCopiasPrestadas)
    ? libro.usuariosConCopiasPrestadas
    : [];

  return (
    <article className="bg-white border border-stone-200 rounded-xl p-5 shadow-xs flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-md bg-amber-100 text-amber-900">
            {libro.genero}
          </span>
          <span className="text-xs text-stone-500">{formatearIsbn(libro.isbn)}</span>
        </div>

        <h3 className="text-lg font-bold text-stone-900 mt-3">{libro.titulo}</h3>
        <p className="text-sm text-stone-600 mt-0.5">Autor: {libro.autor}</p>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-amber-50 border border-amber-200/70 rounded-lg p-2.5">
            <span className="block text-xs text-amber-900/80">Copias prestadas</span>
            <strong className="text-lg font-bold text-amber-950">{libro.copiasPrestadas}</strong>
          </div>
          <div className="bg-emerald-50 border border-emerald-200/70 rounded-lg p-2.5">
            <span className="block text-xs text-emerald-900/80">Copias disponibles</span>
            <strong className="text-lg font-bold text-emerald-950">
              {libro.copiasDisponibles}
            </strong>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500 mb-1.5">
            Usuarios con copias prestadas actualmente
          </p>
          {usuariosPrestamo.length > 0 ? (
            <ul className="space-y-1 text-sm text-stone-700">
              {usuariosPrestamo.map((item) => (
                <li
                  key={item.prestamoId}
                  className="bg-stone-50 border border-stone-200/70 rounded-md px-2.5 py-1.5"
                >
                  {item.nombre}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-stone-500 italic">
              Sin copias prestadas actualmente.
            </p>
          )}
        </div>
      </div>

      <div className="pt-2 border-t border-stone-100 flex justify-end">
        <Link
          to={`/libros/${libro.id}`}
          className="text-sm font-semibold text-amber-800 hover:text-amber-950 underline underline-offset-4"
        >
          Ver detalle del libro
        </Link>
      </div>
    </article>
  );
}