import { expect, test } from '@playwright/test';

test('should register a cliente and show it in the list', async ({ page }) => {
  const valor = `E2E ${Date.now()}`;
  await page.goto('/');

  await page.getByLabel('Nombre').fill(valor);
  await page.getByLabel('Sector').fill('Salud');
  await page.getByLabel('Presupuesto').fill('450000');
  await page.getByRole('button', { name: 'Guardar' }).click();

  await expect(page.getByRole('list', { name: 'Clientes' })).toContainText(`${valor} — Salud (450000)`);
});