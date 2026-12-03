import request from 'supertest';
import { expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createMemoryRepository } from './memory-repository.js';

it('responde 404 en JSON al buscar un cliente inexistente', async () => {
  const app = createApp(createMemoryRepository());
  const respuesta = await request(app).get('/api/clientes/99');

  expect(respuesta.status).toBe(404);
  expect(respuesta.body).toEqual({ detail: 'cliente not found' });
  expect(respuesta.headers['content-type']).toMatch(/application\/json/);
});

it('crea un cliente', async () => {
  const app = createApp(createMemoryRepository());
  const respuesta = await request(app)
    .post('/api/clientes')
    .send({ nombre: 'Cliente Salud', sector: 'Salud', presupuesto: 450000 });

  expect(respuesta.status).toBe(201);
  expect(respuesta.body).toEqual({
    id: 1,
    nombre: 'Cliente Salud',
    sector: 'Salud',
    presupuesto: 450000,
  });
  expect(respuesta.headers['content-type']).toMatch(/application\/json/);
});

it('rechaza un presupuesto negativo con estado 422', async () => {
  const app = createApp(createMemoryRepository());
  const respuesta = await request(app)
    .post('/api/clientes')
    .send({ nombre: 'Cliente Salud', sector: 'Salud', presupuesto: -1 });

  expect(respuesta.status).toBe(422);
  expect(respuesta.body).toEqual({ detail: 'presupuesto cannot be negative' });
  expect(respuesta.headers['content-type']).toMatch(/application\/json/);
});

it('lista los clientes con estado 200', async () => {
  const app = createApp(
    createMemoryRepository([
      {
        id: 1,
        nombre: 'Cliente Salud',
        sector: 'Salud',
        presupuesto: 450000,
      },
    ]),
  );
  const respuesta = await request(app).get('/api/clientes');

  expect(respuesta.status).toBe(200);
  expect(respuesta.body).toEqual([
    {
      id: 1,
      nombre: 'Cliente Salud',
      sector: 'Salud',
      presupuesto: 450000,
    },
  ]);
  expect(respuesta.headers['content-type']).toMatch(/application\/json/);
});

it('devuelve un cliente existente con estado 200', async () => {
  const cliente = {
    id: 1,
    nombre: 'Cliente Salud',
    sector: 'Salud',
    presupuesto: 450000,
  };
  const app = createApp(createMemoryRepository([cliente]));
  const respuesta = await request(app).get('/api/clientes/1');

  expect(respuesta.status).toBe(200);
  expect(respuesta.body).toEqual(cliente);
  expect(respuesta.headers['content-type']).toMatch(/application\/json/);
});

it('elimina un cliente existente con estado 204 y sin cuerpo', async () => {
  const cliente = {
    id: 1,
    nombre: 'Cliente Salud',
    sector: 'Salud',
    presupuesto: 450000,
  };
  const app = createApp(createMemoryRepository([cliente]));
  const respuesta = await request(app).delete('/api/clientes/1');

  expect(respuesta.status).toBe(204);
  expect(respuesta.text).toBe('');
});

it('responde 404 en JSON al eliminar un cliente inexistente', async () => {
  const app = createApp(createMemoryRepository());
  const respuesta = await request(app).delete('/api/clientes/99');

  expect(respuesta.status).toBe(404);
  expect(respuesta.body).toEqual({ detail: 'cliente not found' });
  expect(respuesta.headers['content-type']).toMatch(/application\/json/);
});
