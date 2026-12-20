import { describe, expect, it } from 'vitest';
import { formatearFecha, formatearIsbn } from '../utils/formatters.js';

describe('Utilidades de formato', () => {
  it('formatea fechas ISO YYYY-MM-DD a DD/MM/YYYY', () => {
    expect(formatearFecha('2026-12-01')).toBe('01/12/2026');
  });

  it('retorna respaldo ante fechas vacías o en otro formato', () => {
    expect(formatearFecha('')).toBe('Sin fecha');
    expect(formatearFecha('15/12/2026')).toBe('15/12/2026');
  });

  it('formatea ISBN o muestra respaldo si falta', () => {
    expect(formatearIsbn('978-0307474728')).toBe('ISBN 978-0307474728');
    expect(formatearIsbn('')).toBe('ISBN no disponible');
  });
});