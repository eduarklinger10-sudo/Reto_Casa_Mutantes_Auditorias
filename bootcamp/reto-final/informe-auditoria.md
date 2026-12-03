# Informe Cazamutantes — Auditoría

- Slug: `auditoria` · Entidad: `cliente` (`nombre`, `sector`, `presupuesto` ≤ 9999999) · Backend: express
- Inicio: 2026-12-02 20:53 · Informe: 2026-12-03 03:34
- XP: 1050 · Nivel: Leyenda QA
- Jefe final: 5 min 1 s

| # | Misión | Semana | Mutantes eliminados | Superada | Pistas |
|---|---|---|---|---|---|
| 1 | Primer E2E | S1 | 2/2 | 2026-12-03 00:06 | 0 |
| 2 | Unitarias y cobertura | S2 | 2/2 | 2026-12-03 01:56 | 0 |
| 3 | Componentes | S3 | 2/2 | 2026-12-03 02:53 | 0 |
| 4 | Contrato del API | S4 | 2/2 | 2026-12-03 01:25 | 0 |
| 5 | Dobles de prueba | S5 | 2/2 | 2026-12-03 01:40 | 0 |
| 6 | Integración con BD | S6 | 2/2 | 2026-12-03 01:56 | 0 |
| 7 | Playwright a fondo | S7 | 2/2 | 2026-12-03 02:38 | 0 |
| 8 | CI completo | S8 | — | 2026-12-03 03:21 | 0 |
| 9 | Mutante fantasma | S1-S8 | — | 2026-12-03 03:30 | 0 |

## Insignias

- 🎬 Primer contacto
- 🔬 Microscopio
- 🧩 Ensamblador
- 📜 Notario del contrato
- 🎭 Maestro de dobles
- 🗄️ Guardián de datos
- 🕹️ Titiritero
- 🏭 Fábrica verde
- 👻 Cazafantasmas
- 🎯 Francotirador (3 misiones sin pistas)
- ⚡ Relámpago (jefe en menos de 20 min)

## Huellas de la suite

Huella de cada archivo de test y del workflow, sin espacios ni saltos de línea.

- huella `58a0a0a1a7467aae` .github/workflows/ci.yml (90 líneas)
- huella `6c573a1c2d971981` api/tests/api.test.js (103 líneas)
- huella `81555e198be260fd` api/tests/notifier.test.js (38 líneas)
- huella `222e73f498f7c3ed` api/tests/repository.test.js (76 líneas)
- huella `8a3efeb617ec0f5f` api/tests/service.test.js (86 líneas)
- huella `cbdbe7d50c5126ed` e2e/tests/cliente.spec.js (98 líneas)
- huella `9657d47d1a376fc5` front/tests/App.test.jsx (72 líneas)
- huella `eff7630516148f88` front/tests/ClienteForm.test.jsx (34 líneas)

Sello: 24d6e6348e1dda42b9c11f5b6a348fb6
