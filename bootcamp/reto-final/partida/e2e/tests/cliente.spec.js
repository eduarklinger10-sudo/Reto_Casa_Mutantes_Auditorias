import { expect, test } from '@playwright/test';

async function retrasar(page, method, ms) {
  await page.route('**/api/clientes', async (route) => {
    if (route.request().method() !== method) return route.fallback();

    const response = await route.fetch();
    await new Promise((resolve) => setTimeout(resolve, ms));
    await route.fulfill({ response });
  });
}

test('registra un cliente y lo muestra en la lista', async ({ page }) => {
  const valor = `E2E ${Date.now()}`;
  await page.goto('/');

  await page.getByLabel('Nombre').fill(valor);
  await page.getByLabel('Sector').fill('Salud');
  await page.getByLabel('Presupuesto').fill('450000');
  await page.getByRole('button', { name: 'Guardar' }).click();

  await expect(page.getByRole('list', { name: 'Clientes' }))
    .toContainText(`${valor} — Salud (450000)`);
});

test('envía un solo POST cuando se hace doble clic en Guardar', async ({ page }) => {
  await retrasar(page, 'POST', 500);

  const posts = [];
  page.on('request', (request) => {
    if (request.method() === 'POST') posts.push(request);
  });

  const valor = `E2E doble clic ${Date.now()}`;
  await page.goto('/');
  await page.getByLabel('Nombre').fill(valor);
  await page.getByLabel('Sector').fill('Salud');
  await page.getByLabel('Presupuesto').fill('450000');
  await page.getByRole('button', { name: 'Guardar' }).dblclick();

  await expect(page.getByRole('list', { name: 'Clientes' }))
    .toContainText(`${valor} — Salud (450000)`);
  expect(posts).toHaveLength(1);
});

test('muestra un aviso si falla la carga de clientes', async ({ page }) => {
  await page.route('**/api/clientes', (route) =>
    route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: '{}',
    }),
  );

  await page.goto('/');
  await expect(page.getByRole('alert')).toBeVisible();
});

test('conserva el cliente creado mientras carga la lista inicial', async ({ page }) => {
  let avisarQueLaListaSeLeyó;
  const listaLeida = new Promise((resolve) => {
    avisarQueLaListaSeLeyó = resolve;
  });

  let liberarLaLista;
  const listaLiberada = new Promise((resolve) => {
    liberarLaLista = resolve;
  });

  await page.route('**/api/clientes', async (route) => {
    if (route.request().method() !== 'GET') return route.fallback();

    const response = await route.fetch();
    avisarQueLaListaSeLeyó();
    await listaLiberada;
    await route.fulfill({ response });
  });

  const valor = `E2E durante carga ${Date.now()}`;
  const lista = page.getByRole('list', { name: 'Clientes' });

  try {
    await page.goto('/');
    await expect(page.getByText('Cargando…')).toBeVisible();
    await listaLeida;

    await page.getByLabel('Nombre').fill(valor);
    await page.getByLabel('Sector').fill('Salud');
    await page.getByLabel('Presupuesto').fill('450000');
    await page.getByRole('button', { name: 'Guardar' }).click();

    await expect(lista).toContainText(`${valor} — Salud (450000)`);
  } finally {
    liberarLaLista();
  }

  await expect(page.getByText('Cargando…')).toBeHidden();
  await expect(lista).toContainText(`${valor} — Salud (450000)`);
});