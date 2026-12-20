import { configureStore } from '@reduxjs/toolkit';
import catalogoReducer from '../features/catalogo/catalogoSlice.js';
import prestamosReducer from '../features/prestamos/prestamosSlice.js';

export function crearStore(preloadedState = undefined) {
  return configureStore({
    reducer: {
      catalogo: catalogoReducer,
      prestamos: prestamosReducer,
    },
    preloadedState,
  });
}

export const store = crearStore();