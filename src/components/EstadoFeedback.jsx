export default function EstadoFeedback({
  estado,
  error,
  vacio = false,
  mensajeCarga = 'Cargando información...',
  mensajeVacio = 'No hay registros disponibles para mostrar.',
  onReintentar = null,
}) {
  if (estado === 'loading') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-stone-200 rounded-xl p-6 text-center text-stone-700"
      >
        <p className="font-medium">{mensajeCarga}</p>
      </div>
    );
  }

  if (estado === 'failed') {
    return (
      <div
        role="alert"
        className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <p className="font-semibold">Ocurrió un problema al consultar los datos</p>
          <p className="text-sm text-red-800 mt-1">
            {error || 'No fue posible completar la solicitud.'}
          </p>
        </div>
        {typeof onReintentar === 'function' && (
          <button
            type="button"
            onClick={onReintentar}
            className="px-4 py-2 rounded-lg bg-red-800 text-white text-sm font-medium hover:bg-red-900 transition-colors cursor-pointer shrink-0"
          >
            Reintentar
          </button>
        )}
      </div>
    );
  }

  if (vacio) {
    return (
      <div className="bg-white border border-stone-200 rounded-xl p-6 text-center text-stone-600">
        <p className="font-medium">{mensajeVacio}</p>
      </div>
    );
  }

  return null;
}