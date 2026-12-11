# INNOV.company — Sitio web oficial

Sitio corporativo de INNOV.company: desarrollo de software, sistemas a medida,
automatizaciones e integraciones para empresas. Construido con Next.js 16,
React 19, TypeScript estricto y Tailwind CSS 4.

## Stack

- **Next.js 16** (App Router, Server Components por defecto)
- **React 19** + **TypeScript** (`strict`, `noUncheckedIndexedAccess`)
- **Tailwind CSS 4** con sistema visual propio en `src/app/globals.css`
- **Motion** para animaciones, **Lucide** para iconografía
- **Zod** para validación del formulario de contacto
- Persistencia local en JSON (adaptable a base de datos)

## Requisitos

- Node.js >= 22.18 (probado con 26.13)
- npm >= 11
- Windows con PowerShell 5.1 o superior (scripts de caché)

## Puesta en marcha

```bash
# 1. Instalar dependencias (NO usar npm install en la raíz)
npm run deps:install

# 2. Crear variables de entorno
copy .env.example .env.local
# editar .env.local

# 3. Desarrollo
npm run dev          # http://localhost:3000
```

> El proyecto vive dentro de OneDrive. `node_modules` y `.next` son junctions
> NTFS hacia `%LOCALAPPDATA%\Innov\web-innov\`. npm 11 elimina la junction de
> `node_modules` si se ejecuta `npm install` en la raíz: usar siempre
> `npm run deps:install`. Ver [OneDrive](#onedrive).

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (Webpack) |
| `npm run build` | Build de producción |
| `npm run start` | Servir el build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sin emitir |
| `npm run check` | lint + typecheck |
| `npm run deps:install` | Instala/actualiza dependencias en el espejo externo |
| `npm run cache:setup` | Crea/verifica las junctions de caché |
| `npm run cache:verify` | Verifica las junctions |

El flag `--webpack` es obligatorio: Turbopack no resuelve las dependencias
montadas por junction en este entorno.

## Variables de entorno

Todas se documentan en `.env.example`. Resumen:

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL canónica, sitemap, Open Graph |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email visible en sitio y footer |
| `NEXT_PUBLIC_CONTACT_PHONE` | Teléfono visible (opcional) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número de WhatsApp, sólo dígitos |
| `NEXT_PUBLIC_LINKEDIN_URL` etc. | Redes sociales del footer |
| `ADMIN_PASSWORD` | Contraseña del panel (mín. 8 caracteres) |
| `AUTH_SECRET` | Firma HMAC de la sesión (mín. 16, recomendado 32+) |
| `CONSULTAS_DATA_DIR` | Directorio del JSON de consultas |
| `CONSULTAS_HASH_SALT` | Sal para hashear IPs |
| `RESEND_API_KEY` / `CONTACT_*` | Reservadas para email transaccional futuro |

Si un dato comercial no está definido, el canal se oculta y no se inventa
información. El panel queda **deshabilitado** si faltan `ADMIN_PASSWORD` o
`AUTH_SECRET`; no existe usuario ni contraseña por defecto.

## Estructura

```
src/
├─ app/
│  ├─ (site)/              # Sitio público (home, proyectos, legales)
│  ├─ admin/               # Panel protegido (login, listado, detalle)
│  ├─ api/contacto/        # POST del formulario
│  ├─ layout.tsx           # Fuentes, metadata, JSON-LD
│  ├─ sitemap.ts / robots.ts
│  ├─ opengraph-image.tsx / icon.svg
│  └─ not-found.tsx / error.tsx
├─ components/
│  ├─ admin/ forms/ layout/ motion/ sections/ seo/ ui/ visual/
├─ content/                # Textos y datos editables (site, servicios, …)
└─ lib/                    # auth, consultas, rate-limit, seo, cn
```

Todo el contenido comercial está centralizado en `src/content/`:

- `site.ts` — identidad, navegación, contacto, redes, legales
- `servicios.ts` — los 7 servicios y opciones del formulario
- `nosotros.ts` — misión, visión, filosofía, valores
- `proceso.ts` — las 5 etapas de metodología
- `proyectos.ts` — demostraciones del Laboratorio INNOV

## Formulario de contacto

- Validación en cliente y servidor (Zod).
- Honeypot + tiempo mínimo de completado + rate limit por IP y por email.
- Sanitización de caracteres de control y límites de longitud.
- Persistencia en `.data/consultas.json` (o `CONSULTAS_DATA_DIR`), con
  escrituras atómicas y cola serializada.
- Confirmación real con número de referencia; **no se simula** un envío de
  email. Las consultas se gestionan desde el panel.

> **Importante:** el almacenamiento en archivo sirve para una instancia única
> con disco persistente (VPS, contenedor con volumen). En plataformas
> serverless el filesystem es efímero: reemplazar `src/lib/consultas/store.ts`
> por un adaptador de base de datos antes de desplegar allí.

## Panel de administración

1. Definir `ADMIN_PASSWORD` (mín. 8) y `AUTH_SECRET` (mín. 16) en `.env.local`.
2. Reiniciar el servidor.
3. Ingresar en `/admin/login`.

Incluye listado con búsqueda y filtro por estado (Nueva, En proceso,
Finalizada), contadores, detalle, cambio de estado, eliminación con
confirmación y cierre de sesión. La sesión es una cookie HttpOnly firmada con
HMAC, válida 8 horas. Los intentos de login están limitados por IP.

## SEO

- Metadata completa, Open Graph y Twitter Card.
- `sitemap.xml` y `robots.txt` generados.
- JSON-LD de Organization, WebSite y BreadcrumbList.
- URLs canónicas, favicon e imagen OG generada.
- Imágenes con `next/image` y texto alternativo.
- `lang="es"`, mercado principal Argentina.

## OneDrive

Para evitar sincronizar dependencias y caché de build:

- `node_modules` → `%LOCALAPPDATA%\Innov\web-innov\deps\node_modules`
- `.next` → `%LOCALAPPDATA%\Innov\web-innov\.next`

Ambas son **junctions NTFS** creadas por `scripts/onedrive-cache.ps1`. Se crea
además una junction auxiliar `%LOCALAPPDATA%\Innov\web-innov\node_modules`
para que Node resuelva dependencias desde los bundles de `.next`. El código,
los assets y `.git` permanecen en el proyecto.

**No ejecutar `npm install` en la raíz.** Tras editar `package.json`, usar
`npm run deps:install`.

## Deploy

### VPS / contenedor (recomendado con el storage actual)

```bash
npm run deps:install
npm run build
npm run start    # o gestionar con pm2/systemd
```

- Mantener `.data/` (o `CONSULTAS_DATA_DIR`) en un volumen persistente.
- Configurar HTTPS en el proxy (Nginx/Caddy) y las variables de entorno.
- Definir `NEXT_PUBLIC_SITE_URL` con el dominio final.

### Serverless (Vercel, etc.)

Antes de desplegar:

1. Sustituir el store de archivo por base de datos (Postgres, SQLite externo,
   KV) manteniendo la interfaz de `src/lib/consultas/store.ts`.
2. Reemplazar el rate limit en memoria por uno compartido (Redis/Upstash).
3. Configurar las variables de entorno en el panel del proveedor.

## Datos pendientes de completar

- Logo original en `public/images/innov-logo.webp` (si no existe, se usa un
  wordmark tipográfico provisional; el logo no se redibuja).
- Email, teléfono y número de WhatsApp.
- URLs de redes sociales.
- Dominio definitivo y DNS.
- Casos de clientes reales con autorización expresa (hoy se muestran sólo
  demos del Laboratorio INNOV).
- Revisión legal de `/privacidad` y `/terminos`.
