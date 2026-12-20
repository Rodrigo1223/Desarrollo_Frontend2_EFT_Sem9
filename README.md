# Lecturas para Todos — PFY2202

Aplicación web desarrollada en React para la biblioteca **Lecturas para Todos**, orientada a consultar el catálogo de libros por género, la disponibilidad de copias, el detalle de cada libro y el registro de usuarios y préstamos mediante servicios simulados REST y GraphQL.

## Características principales

- **Acceso directo sin inicio de sesión:** Ingreso inmediato a la vista principal de consulta en modo lectura.
- **Catálogo por género literario:** Filtrado dinámico de libros mostrando como máximo **10 libros por género**, con número de copias prestadas y disponibles, título, autor, ISBN y usuarios con copias prestadas actualmente.
- **Detalle de libro (GraphQL):** Consulta de información ampliada del libro seleccionado, desglose de copias y usuarios con préstamos activos junto a sus fechas de préstamo y devolución.
- **Usuarios y préstamos registrados (GraphQL):** Listado de usuarios con sus libros prestados, autor, ISBN, fechas de préstamo y devolución, y estado del préstamo.
- **Manejo de estados y errores:** Indicadores de carga, estados vacíos, manejo de errores (red, HTTP, GraphQL y cancelación con `AbortController`) y reintento de consulta.

## Tecnologías utilizadas

- **Frontend:** React, Vite, React Router, Redux Toolkit, Tailwind CSS
- **Backend simulado (Mock):** Mock Service Worker (MSW) para endpoints REST y GraphQL
- **Pruebas:** Vitest, React Testing Library, MSW (`setupServer`) y Cypress

## Estructura del proyecto

- `src/app/`: Configuración del store de Redux Toolkit (`store.js`).
- `src/features/`: Dominios y slices/thunks (`catalogo/`, `prestamos/`).
- `src/pages/`: Vistas principales (`CatalogoPage.jsx`, `DetalleLibroPage.jsx`, `PrestamosUsuariosPage.jsx`).
- `src/components/`: Componentes reutilizables (`Navbar.jsx`, `FiltroGenero.jsx`, `LibroCard.jsx`, `UsuarioPrestamoCard.jsx`, `EstadoFeedback.jsx`).
- `src/services/`: Cliente de consumo REST y GraphQL (`bibliotecaApi.js`).
- `src/mocks/`: Handlers, datos y configuración de MSW (`browser.js`, `data.js`, `handlers.js`, `server.js`).
- `src/utils/`: Utilidades de formato (`formatters.js`).
- `src/__tests__/`: Pruebas unitarias y de integración.
- `cypress/`: Pruebas End-to-End (`cypress/e2e/lecturas.cy.js`).

## Ejecución del proyecto
Compilación y pruebas

```bash
npm install
npm run dev
npm run test:coverage
npx cypress run
npm run build