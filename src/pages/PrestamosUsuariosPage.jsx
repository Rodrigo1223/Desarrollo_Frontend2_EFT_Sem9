import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cargarUsuariosConPrestamos } from '../features/prestamos/prestamosSlice.js';
import UsuarioPrestamoCard from '../components/UsuarioPrestamoCard.jsx';
import EstadoFeedback from '../components/EstadoFeedback.jsx';

export default function PrestamosUsuariosPage() {
  const dispatch = useDispatch();
  const { usuarios, estado, error } = useSelector((state) => state.prestamos);

  useEffect(() => {
    let promesa;
    if (estado === 'idle') {
      promesa = dispatch(cargarUsuariosConPrestamos());
    }
    return () => {
      promesa?.abort?.();
    };
  }, [dispatch]);

  const manejarReintentar = () => {
    dispatch(cargarUsuariosConPrestamos());
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
          Usuarios y Préstamos Registrados
        </h1>
        <p className="text-stone-600 mt-1">
          Revisa cada usuario junto con los libros prestados, su ISBN y las fechas de préstamo y devolución.
        </p>
      </div>

      <EstadoFeedback
        estado={estado}
        error={error}
        vacio={estado === 'succeeded' && usuarios.length === 0}
        mensajeCarga="Cargando usuarios y préstamos..."
        mensajeVacio="No hay usuarios ni préstamos registrados para mostrar."
        onReintentar={manejarReintentar}
      />

      {estado === 'succeeded' && usuarios.length > 0 && (
        <section aria-label="Listado de usuarios y préstamos" className="space-y-5">
          {usuarios.map((usuario) => (
            <UsuarioPrestamoCard key={usuario.id} usuario={usuario} />
          ))}
        </section>
      )}
    </main>
  );
}