import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import CatalogoPage from './pages/CatalogoPage.jsx';
import PrestamosUsuariosPage from './pages/PrestamosUsuariosPage.jsx';
import DetalleLibroPage from './pages/DetalleLibroPage.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/catalogo" replace />} />
        <Route path="/catalogo" element={<CatalogoPage />} />
        <Route path="/prestamos" element={<PrestamosUsuariosPage />} />
        <Route path="/libros/:id" element={<DetalleLibroPage />} />
        <Route path="*" element={<Navigate to="/catalogo" replace />} />
      </Routes>
    </div>
  );
}