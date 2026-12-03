import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import ClienteForm from '../src/ClienteForm.jsx';

it('no envía el formulario y muestra un aviso si el nombre está vacío', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<ClienteForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText('Sector'), 'Salud');
  await user.type(screen.getByLabelText('Presupuesto'), '1');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  expect(screen.getByRole('alert')).toHaveTextContent('Nombre es obligatorio');
  expect(onSubmit).not.toHaveBeenCalled();
});

it('envía los datos del cliente cuando el formulario es válido', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn().mockResolvedValue(undefined);
  render(<ClienteForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText('Nombre'), ' Cliente Salud ');
  await user.type(screen.getByLabelText('Sector'), ' Salud ');
  await user.type(screen.getByLabelText('Presupuesto'), '450000');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
    nombre: 'Cliente Salud',
    sector: 'Salud',
    presupuesto: 450000,
  });
});
