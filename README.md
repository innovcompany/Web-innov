# INNOV.company — Sitio web oficial

Sitio corporativo de INNOV.company. Etapa actual: **0 — Fundaciones**.

## Requisitos

- Node.js >= 22.18 (probado con 26.13)
- npm >= 11
- Windows con PowerShell 5.1 o superior

## Comandos

```bash
npm run deps:install # instala/actualiza dependencias fuera de OneDrive
npm run dev          # desarrollo en http://localhost:3000
npm run build        # build de producción
npm run start        # servir el build
npm run lint         # ESLint
npm run typecheck    # TypeScript
npm run check        # lint + typecheck
npm run cache:verify # verifica las junctions de caché
```

## OneDrive

La carpeta del proyecto vive dentro de OneDrive. Para evitar sincronizar
dependencias y caché de build:

- `node_modules` → `%LOCALAPPDATA%\Innov\web-innov\deps\node_modules`
- `.next` → `%LOCALAPPDATA%\Innov\web-innov\.next`

Ambas rutas son **junctions NTFS** creadas por `scripts/onedrive-cache.ps1`.
Además se crea una junction auxiliar `%LOCALAPPDATA%\Innov\web-innov\node_modules`
para que Node resuelva dependencias desde los bundles de `.next`.
El código fuente, los assets y `.git` permanecen en el proyecto.

**Importante:** npm 11 elimina las junctions de `node_modules` al ejecutar
`npm install` en la raíz. Por eso las dependencias se instalan en un espejo
externo mediante `npm run deps:install`; no ejecutar `npm install` en la raíz
del proyecto. Tras editar `package.json`, usar `npm run deps:install`.

## Estructura

```
src/
├─ app/          # App Router (layout, page, estilos globales)
├─ components/   # layout, sections, ui, motion
├─ content/      # contenido editable del sitio
└─ lib/          # utilidades
public/
└─ images/       # assets (logo pendiente: innov-logo.webp)
scripts/
└─ onedrive-cache.ps1
```

## Pendiente

- Incorporar el logo original en `public/images/innov-logo.webp`.
- Definir datos de contacto y casos reales antes de las etapas 2–4.
