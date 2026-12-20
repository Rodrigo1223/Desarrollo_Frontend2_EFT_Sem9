import { NavLink } from 'react-router-dom';

const ENLACES_NAV = [
  { to: '/catalogo', etiqueta: 'Catálogo por Género' },
  { to: '/prestamos', etiqueta: 'Usuarios y Préstamos' },
];

export default function Navbar() {
  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <NavLink
            to="/catalogo"
            className="text-xl font-bold tracking-tight text-amber-900 hover:text-amber-700 transition-colors"
          >
            Lecturas para Todos
          </NavLink>
          <p className="text-xs text-stone-500">
            Consulta de catálogo, disponibilidad de copias y préstamos activos
          </p>
        </div>

        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-2">
          {ENLACES_NAV.map((enlace) => (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-800 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`
              }
            >
              {enlace.etiqueta}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}