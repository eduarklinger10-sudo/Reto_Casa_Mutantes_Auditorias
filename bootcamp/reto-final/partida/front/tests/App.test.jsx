import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import { createCliente, fetchClientes } from '../src/api.js';

vi.mock('../src/api.js', () => ({
  createCliente: vi.fn(),
  fetchClientes: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
  fetchClientes.mockResolvedValue([]);
  createCliente.mockResolvedValue({
    id: 1,
    nombre: 'Cliente Salud',
    sector: 'Salud',
    presupuesto: 450000,
  });
});

it('muestra el estado vacío cuando no hay clientes', async () => {
  render(<App />);

  expect(await screen.findByText('Aún no hay registros.')).toBeInTheDocument();
});

it('muestra los tres campos de los clientes recibidos', async () => {
  fetchClientes.mockResolvedValue([
    {
      id: 7,
      nombre: 'Cliente Salud',
      sector: 'Salud',
      presupuesto: 450000,
    },
  ]);

  render(<App />);

  const lista = await screen.findByRole('list', { name: 'Clientes' });
  expect(lista).toHaveTextContent('Cliente Salud — Salud (450000)');
});

it('muestra un aviso si falla la carga de clientes', async () => {
  fetchClientes.mockRejectedValue(new Error('No se pudo cargar la lista'));

  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No se pudo cargar la lista',
  );
});

it('muestra en la lista el cliente que acaba de guardar', async () => {
  const user = userEvent.setup();
  render(<App />);

  await screen.findByText('Aún no hay registros.');
  await user.type(screen.getByLabelText('Nombre'), 'Cliente Salud');
  await user.type(screen.getByLabelText('Sector'), 'Salud');
  await user.type(screen.getByLabelText('Presupuesto'), '450000');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  const lista = await screen.findByRole('list', { name: 'Clientes' });
  expect(lista).toHaveTextContent('Cliente Salud — Salud (450000)');
  expect(createCliente).toHaveBeenCalledExactlyOnceWith({
    nombre: 'Cliente Salud',
    sector: 'Salud',
    presupuesto: 450000,
  });
});
