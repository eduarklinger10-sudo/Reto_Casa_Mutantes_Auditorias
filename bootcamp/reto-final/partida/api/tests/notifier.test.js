import { expect, it, vi } from 'vitest';
import { createClientesService } from '../src/clientes-service.js';
import { createMemoryRepository } from './memory-repository.js';

const datosCliente = {
  nombre: 'Cliente Salud',
  sector: 'Salud',
  presupuesto: 450000,
};

it('notifica exactamente una vez el cliente creado', async () => {
  const repository = createMemoryRepository();
  const notifier = { clienteCreated: vi.fn() };
  const service = createClientesService(repository, notifier);

  const created = await service.create(datosCliente);

  expect(notifier.clienteCreated).toHaveBeenCalledExactlyOnceWith(created);
});

it('conserva el cliente si el notificador falla', async () => {
  const repository = createMemoryRepository();
  const notifier = {
    clienteCreated: vi.fn().mockRejectedValue(new Error('caído')),
  };
  const service = createClientesService(repository, notifier);
  const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});

  try {
    const created = await service.create(datosCliente);

    expect(created).toMatchObject(datosCliente);
    expect(await repository.findAll()).toContainEqual(created);
    expect(notifier.clienteCreated).toHaveBeenCalledExactlyOnceWith(created);
  } finally {
    errorLog.mockRestore();
  }
});
