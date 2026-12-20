import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  obtenerGenerosRest,
  obtenerLibrosPorGeneroRest,
  obtenerDetalleLibroGraphQL,
} from '../../services/bibliotecaApi.js';

export const cargarGeneros = createAsyncThunk(
  'catalogo/cargarGeneros',
  async (_, { signal, rejectWithValue }) => {
    try {
      return await obtenerGenerosRest(signal);
    } catch (error) {
      if (error?.tipo === 'ABORT') {
        return rejectWithValue({ abortado: true });
      }
      return rejectWithValue({
        mensaje: error?.message || 'No se pudieron cargar los géneros literarios.',
      });
    }
  }
);

export const cargarLibrosPorGenero = createAsyncThunk(
  'catalogo/cargarLibrosPorGenero',
  async (genero, { signal, rejectWithValue }) => {
    try {
      return await obtenerLibrosPorGeneroRest(genero, signal);
    } catch (error) {
      if (error?.tipo === 'ABORT') {
        return rejectWithValue({ abortado: true });
      }
      return rejectWithValue({
        mensaje: error?.message || 'No se pudieron cargar los libros del catálogo.',
      });
    }
  }
);

export const cargarDetalleLibro = createAsyncThunk(
  'catalogo/cargarDetalleLibro',
  async (libroId, { signal, rejectWithValue }) => {
    try {
      return await obtenerDetalleLibroGraphQL(libroId, signal);
    } catch (error) {
      if (error?.tipo === 'ABORT') {
        return rejectWithValue({ abortado: true });
      }
      return rejectWithValue({
        mensaje: error?.message || 'No se pudo cargar el detalle del libro.',
      });
    }
  }
);

const initialState = {
  generos: ['Todos'],
  generoSeleccionado: 'Todos',
  libros: [],
  totalEnGenero: 0,
  limiteAplicado: 10,
  estado: 'idle',
  error: null,
  libroSeleccionado: null,
  estadoDetalle: 'idle',
  errorDetalle: null,
};

const catalogoSlice = createSlice({
  name: 'catalogo',
  initialState,
  reducers: {
    seleccionarGenero(state, action) {
      state.generoSeleccionado = action.payload || 'Todos';
    },
    limpiarDetalleLibro(state) {
      state.libroSeleccionado = null;
      state.estadoDetalle = 'idle';
      state.errorDetalle = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarGeneros.fulfilled, (state, action) => {
        if (Array.isArray(action.payload) && action.payload.length > 0) {
          state.generos = action.payload;
        }
      })
      .addCase(cargarLibrosPorGenero.pending, (state) => {
        state.estado = 'loading';
        state.error = null;
      })
      .addCase(cargarLibrosPorGenero.fulfilled, (state, action) => {
        state.estado = 'succeeded';
        state.error = null;
        state.libros = Array.isArray(action.payload?.libros) ? action.payload.libros : [];
        state.totalEnGenero = action.payload?.totalEnGenero ?? state.libros.length;
        state.limiteAplicado = action.payload?.limiteAplicado ?? 10;
      })
      .addCase(cargarLibrosPorGenero.rejected, (state, action) => {
        if (action.payload?.abortado || action.meta?.aborted) {
          return;
        }
        state.estado = 'failed';
        state.error =
          action.payload?.mensaje ||
          action.error?.message ||
          'Ocurrió un error al consultar el catálogo.';
      })
      .addCase(cargarDetalleLibro.pending, (state) => {
        state.estadoDetalle = 'loading';
        state.errorDetalle = null;
      })
      .addCase(cargarDetalleLibro.fulfilled, (state, action) => {
        state.estadoDetalle = 'succeeded';
        state.errorDetalle = null;
        state.libroSeleccionado = action.payload;
      })
      .addCase(cargarDetalleLibro.rejected, (state, action) => {
        if (action.payload?.abortado || action.meta?.aborted) {
          return;
        }
        state.estadoDetalle = 'failed';
        state.errorDetalle =
          action.payload?.mensaje ||
          action.error?.message ||
          'No se pudo obtener el detalle del libro.';
      });
  },
});

export const { seleccionarGenero, limpiarDetalleLibro } = catalogoSlice.actions;
export default catalogoSlice.reducer;
