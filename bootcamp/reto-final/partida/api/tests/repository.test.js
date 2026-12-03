import { afterAll, afterEach, beforeAll, expect, it } from 'vitest';
import {
  createDb,
  createKnexRepository,
  ensureSchema,
} from '../src/repository.js';

const db = createDb();
const repository = createKnexRepository(db);
const createdIds = new Set();
let sequence = 0;

async function createTestCliente() {
  sequence += 1;
  const cliente = {
    nombre: `Integracion ${Date.now()}-${sequence}`,
    sector: 'Salud',
    presupuesto: 450000 + sequence,
  };
  const created = await repository.create(cliente);
  createdIds.add(created.id);
  return created;
}

beforeAll(async () => {
  await ensureSchema(db);
});

afterEach(async () => {
  for (const id of createdIds) {
    await db('clientes').where({ id }).del();
  }
  createdIds.clear();
});

afterAll(async () => {
  await db.destroy();
});

it('guarda un cliente y lo encuentra por su id', async () => {
  const created = await createTestCliente();

  expect(await repository.findById(created.id)).toEqual(created);
});

it('devuelve null cuando el id no existe', async () => {
  const ownCliente = await createTestCliente();

  expect(await repository.findById(2_000_000_000)).toBeNull();
  expect(await repository.findById(ownCliente.id)).toEqual(ownCliente);
});

it('lista en orden de creación los clientes de esta prueba', async () => {
  const first = await createTestCliente();
  const second = await createTestCliente();
  const ids = (await repository.findAll()).map((cliente) => cliente.id);
  const firstPosition = ids.indexOf(first.id);
  const secondPosition = ids.indexOf(second.id);

  expect(firstPosition).toBeGreaterThanOrEqual(0);
  expect(secondPosition).toBeGreaterThan(firstPosition);
});

it('borra un cliente existente y confirma que ya no está', async () => {
  const created = await createTestCliente();

  expect(await repository.delete(created.id)).toBe(true);
  expect(await repository.findById(created.id)).toBeNull();
});

it('devuelve false al borrar un id inexistente', async () => {
  const ownCliente = await createTestCliente();

  expect(await repository.delete(2_000_000_000)).toBe(false);
  expect(await repository.findById(ownCliente.id)).toEqual(ownCliente);
});
