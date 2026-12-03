import { expect, it } from 'vitest';
import {
  MAX_PRESUPUESTO,
  validateCliente,
  ValidationError,
} from '../src/clientes-service.js';

const clienteValido = {
  nombre: 'Cliente Salud',
  sector: 'Salud',
  presupuesto: 1,
};

it('acepta el presupuesto máximo permitido', () => {
  const resultado = validateCliente({
    ...clienteValido,
    presupuesto: MAX_PRESUPUESTO,
  });

  expect(resultado.presupuesto).toBe(MAX_PRESUPUESTO);
});

it('rechaza un presupuesto negativo', () => {
  expect(() =>
    validateCliente({ ...clienteValido, presupuesto: -1 }),
  ).toThrow(ValidationError);
});

it('acepta el presupuesto mínimo de cero', () => {
  const resultado = validateCliente({ ...clienteValido, presupuesto: 0 });

  expect(resultado.presupuesto).toBe(0);
});

it('rechaza un presupuesto superior al máximo', () => {
  expect(() =>
    validateCliente({
      ...clienteValido,
      presupuesto: MAX_PRESUPUESTO + 1,
    }),
  ).toThrow(ValidationError);
});

it('rechaza un presupuesto que no sea entero', () => {
  expect(() =>
    validateCliente({ ...clienteValido, presupuesto: 450000.5 }),
  ).toThrow(ValidationError);
});

it('rechaza un nombre vacío', () => {
  expect(() =>
    validateCliente({ ...clienteValido, nombre: '' }),
  ).toThrow(ValidationError);
});

it('rechaza un nombre con solo espacios', () => {
  expect(() =>
    validateCliente({ ...clienteValido, nombre: '   ' }),
  ).toThrow(ValidationError);
});

it('rechaza un sector vacío', () => {
  expect(() =>
    validateCliente({ ...clienteValido, sector: '' }),
  ).toThrow(ValidationError);
});

it('rechaza un sector con solo espacios', () => {
  expect(() =>
    validateCliente({ ...clienteValido, sector: '   ' }),
  ).toThrow(ValidationError);
});

it('recorta los espacios alrededor del nombre y el sector', () => {
  const resultado = validateCliente({
    ...clienteValido,
    nombre: ' Cliente Salud ',
    sector: ' Salud ',
  });

  expect(resultado).toEqual({
    nombre: 'Cliente Salud',
    sector: 'Salud',
    presupuesto: 1,
  });
});
