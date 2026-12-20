export default function FiltroGenero({
  generos = [],
  generoSeleccionado = 'Todos',
  onSeleccionarGenero,
  limiteAplicado = 10,
  totalMostrados = 0,
  totalEnGenero = 0,
}) {
  return (
    <section
      aria-label="Filtro por género literario"
      className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 mb-6"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-semibold text-stone-900">
            Filtrar por género literario
          </h2>
          <p className="text-sm text-stone-600">
            Se muestran como máximo {limiteAplicado} libros por género ({totalMostrados} visibles
            de {totalEnGenero} encontrados).
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {generos.map((genero) => {
          const activo = genero === generoSeleccionado;
          return (
            <button
              key={genero}
              type="button"
              onClick={() => onSeleccionarGenero(genero)}
              aria-pressed={activo}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                activo
                  ? 'bg-amber-800 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {genero}
            </button>
          );
        })}
      </div>
    </section>
  );
}
