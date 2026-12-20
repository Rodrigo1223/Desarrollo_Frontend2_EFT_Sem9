import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { obtenerUsuariosConPrestamosGraphQL } from '../../services/bibliotecaApi.js';

export const cargarUsuariosConPrestamos = createAsyncThunk(
  'prestamos/cargarUsuariosConPrestamos',
  async (_, { signal, rejectWithValue }) => {
    try {
      return await obtenerUsuariosConPrestamosGraphQL(signal);
    } catch (error) {
      if (error?.tipo === 'ABORT') {
        return rejectWithValue({ abortado: true });
      }
      return rejectWithValue({
        mensaje: error?.message || 'No se pudo consultar el listado de usuarios y préstamos.',
      });
    }
  }
);

const prestamosSlice = createSlice({
  name: 'prestamos',
  initialState: {
    usuarios: [],
    estado: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarUsuariosConPrestamos.pending, (state) => {
        state.estado = 'loading';
        state.error = null;
      })
      .addCase(cargarUsuariosConPrestamos.fulfilled, (state, action) => {
        state.estado = 'succeeded';
        state.error = null;
        state.usuarios = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(cargarUsuariosConPrestamos.rejected, (state, action) => {
        if (action.payload?.abortado || action.meta?.aborted) {
          return;
        }
        state.estado = 'failed';
        state.error =
          action.payload?.mensaje ||
          action.error?.message ||
          'Ocurrió un error al cargar los préstamos de usuarios.';
      });
  },
});

export default prestamosSlice.reducer;