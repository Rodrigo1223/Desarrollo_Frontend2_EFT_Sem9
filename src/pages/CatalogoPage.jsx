import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  cargarGeneros,
  cargarLibrosPorGenero,
  seleccionarGenero,
} from '../features/catalogo/catalogoSlice.js';
import FiltroGenero from '../components/FiltroGenero.jsx';
import LibroCard from '../components/LibroCard.jsx';
import EstadoFeedback from '../components/EstadoFeedback.jsx';

export default function CatalogoPage() {
  const dispatch = useDispatch();
  const {
    generos,
    generoSeleccionado,
    libros,
    totalEnGenero,
    limiteAplicado,
    estado,
    error,
  } = useSelector((state) => state.catalogo);

  useEffect(() => {
    const promesaGeneros = dispatch(cargarGeneros());
    return () => {
      promesaGeneros.abort?.();
    };
  }, [dispatch]);

  useEffect(() => {
    const promesaLibros = dispatch(cargarLibrosPorGenero(generoSeleccionado));
    return () => {
      promesaLibros.abort?.();
    };
  }, [dispatch, generoSeleccionado]);

  const manejarSeleccionGenero = (nuevoGenero) => {
    dispatch(seleccionarGenero(nuevoGenero));
  };

  const manejarReintentar = () => {
    dispatch(cargarLibrosPorGenero(generoSeleccionado));
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
          Catálogo de Libros por Género
        </h1>
        <p className="text-stone-600 mt-1">
          Consulta disponibilidad de copias, préstamos activos y usuarios asignados sin iniciar sesión.
        </p>
      </div>

      <FiltroGenero
        generos={generos}
        generoSeleccionado={generoSeleccionado}
        onSeleccionarGenero={manejarSeleccionGenero}
        limiteAplicado={limiteAplicado}
        totalMostrados={libros.length}
        totalEnGenero={totalEnGenero}
      />

      <EstadoFeedback
        estado={estado}
        error={error}
        vacio={estado === 'succeeded' && libros.length === 0}
        mensajeCarga={`Cargando libros del género ${generoSeleccionado}...`}
        mensajeVacio={`No se encontraron libros para el género ${generoSeleccionado} en este momento.`}
        onReintentar={manejarReintentar}
      />

      {estado === 'succeeded' && libros.length > 0 && (
        <section
          aria-label="Listado de libros"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {libros.map((libro) => (
            <LibroCard key={libro.id} libro={libro} />
          ))}
        </section>
      )}
    </main>
  );
}