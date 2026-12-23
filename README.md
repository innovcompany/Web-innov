# INNOV.company — Sitio web oficial

Sitio corporativo de INNOV.company: desarrollo de software, sistemas a medida,
automatizaciones e integraciones para empresas. Construido con Next.js 16,
React 19, TypeScript estricto y Tailwind CSS 4.

## Stack

- **Next.js 16** (App Router, Server Components por defecto)
- **React 19** + **TypeScript** (`strict`, `noUncheckedIndexedAccess`)
- **Tailwind CSS 4** con sistema visual propio en `src/app/globals.css`
- Animaciones CSS y componentes propios, **Lucide** para iconografía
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
| `RESEND_API_KEY` | Clave de Resend, sólo servidor |
| `CONTACT_TO_EMAIL` | Dirección que recibe los avisos |
| `CONTACT_FROM_EMAIL` | Remitente de un dominio verificado en Resend |
| `CONSULTAS_DATA_DIR` | Directorio del JSON de consultas |
| `CONSULTAS_HASH_SALT` | Sal para hashear IPs |
| `CONSULTAS_STORE` | `json` por defecto o `postgres` |
| `SUPABASE_URL` | URL del proyecto Supabase, privada |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave service_role, sólo servidor |
| `SUPABASE_TIMEOUT_MS` | Timeout de solicitudes Supabase |

Si un dato comercial no está definido, el canal se oculta y no se inventa
información. El panel queda **deshabilitado** si faltan `ADMIN_PASSWORD` o
`AUTH_SECRET`; no existe usuario ni contraseña por defecto.

Los canales públicos se validan antes de mostrarse:

- `NEXT_PUBLIC_CONTACT_EMAIL` debe tener formato de email válido.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` debe contener entre 8 y 15 dígitos.
- `NEXT_PUBLIC_SITE_URL` debe ser una URL `http`/`https` sin ruta, query ni hash. Debe coincidir con el host público activo: por ahora, `https://innov-web.innov-company10.workers.dev`; actualizarlo cuando se conecte un dominio propio.
- Las URLs de redes sociales deben usar `http`/`https`.

Si un valor es inválido, el canal correspondiente queda oculto.

## Estructura

```
src/
├─ app/
│  ├─ (es)/                # Sitio en español en la raíz y panel administrativo
│  ├─ (en)/en/             # Sitio en inglés bajo /en
│  ├─ api/contacto/        # POST del formulario, compartido por ambos idiomas
│  ├─ sitemap.ts / robots.ts
│  ├─ opengraph-image.tsx / icon.svg
│  └─ global-not-found.tsx
├─ components/
│  ├─ admin/ forms/ layout/ motion/ sections/ seo/ ui/ visual/
├─ content/                # Textos y datos editables (site, servicios, …)
└─ lib/                    # auth, consultas, rate-limit, seo, cn
```

El sitio está disponible en español (raíz) e inglés (`/en`), con URLs,
metadatos y sitemap localizados. El contenido comercial está centralizado en
`src/content/`:

- `site.ts` — identidad, navegación, contacto, redes, legales
- `servicios.ts` — los 7 servicios y opciones del formulario
- `nosotros.ts` — presentación, misión, visión, filosofía, valores y soporte
- `proceso.ts` — las 5 etapas de metodología
- `proyectos.ts` — productos propios y demos internas identificadas
- `carreras.ts` — roles y proceso de postulación

## Formulario de contacto

- Validación en cliente y servidor (Zod).
- Honeypot + tiempo mínimo de completado + rate limit por IP y por email.
- Sanitización de caracteres de control y límites de longitud.
- Persistencia mediante adaptador configurable:
  `CONSULTAS_STORE=json` conserva el JSON local provisional;
  `CONSULTAS_STORE=postgres` utiliza Supabase PostgreSQL.
- Tras guardar la consulta, envía un aviso breve por Resend con enlace al
  panel. Si el email falla, la consulta permanece guardada y el error queda
  registrado en los logs; el email no incluye el mensaje completo ni adjuntos.
- Las consultas se gestionan desde el panel.
- El consentimiento se registra en el almacenamiento actual con aceptación,
  fecha/hora, versión de política y referencia `/privacidad`.
- La atribución comercial (`urlOrigen`, página de entrada, UTM y canal) se
  valida en la API. El adaptador PostgreSQL la persiste; el JSON provisional
  no la persiste.

## Avisos por email

Las consultas y postulaciones reciben un aviso breve por Resend después de
guardarse en Supabase. Incluye nombre, email, servicio/área y un enlace al
panel, pero no el mensaje completo ni el CV. Si falla el proveedor, el envío
queda guardado y el error se registra en los logs.

Para activarlo en Cloudflare, configurar `CONTACT_TO_EMAIL` y
`CONTACT_FROM_EMAIL` en **Workers & Pages → innov-web → Settings → Variables
and Secrets**, y agregar `RESEND_API_KEY` como secreto. El remitente debe
pertenecer a un dominio verificado en Resend. Para una prueba inicial, Resend
permite usar `onboarding@resend.dev` únicamente enviando al email de la cuenta;
para enviar a otros destinatarios hay que verificar un dominio propio.

> **Importante:** el almacenamiento en archivo sirve para una instancia única
> con disco persistente (VPS, contenedor con volumen). En plataformas
> serverless el filesystem es efímero: reemplazar `src/lib/consultas/store.ts`
> por un adaptador de base de datos antes de desplegar allí.

Para la migración PostgreSQL, mantener `crearConsulta`, `listarConsultas`,
`obtenerConsulta`, `actualizarEstado` y `eliminarConsulta` como interfaz
pública. Persistir `consentimiento` en columnas dedicadas o tabla asociada.
El adaptador PostgreSQL persiste la atribución en una tabla separada. Antes
de habilitarlo en producción, definir índices, retención y políticas de
acceso según el entorno.

La implementación PostgreSQL usa funciones RPC de Supabase y una clave
`service_role` privada. No usa SDK en el navegador ni expone credenciales.
Las migraciones versionadas están en `supabase/migrations/`.

La migración de postulaciones crea una tabla privada y un bucket privado para
CVs PDF/DOCX de hasta 10 MB. Los archivos se eliminan junto con la postulación
al cumplir 12 meses. El panel requiere autenticación para consultar, cambiar
estados, eliminar registros y descargar CVs mediante enlaces firmados breves.
La limpieza automática está programada diariamente a las 04:00 UTC.
Después de guardar una postulación se envía un aviso por Resend con enlace al
panel; nunca se adjunta el CV al correo. Si el envío del aviso falla, la
postulación permanece guardada y el error queda registrado en los logs.

Las migraciones están aplicadas al proyecto `boemwehdzermyicmjcuu`. No se
crearon postulaciones ni CVs de prueba en producción. Para activar el backend
local, configurar `CONSULTAS_STORE=postgres` y la clave `service_role`
privada. No se debe crear `.env.local` con valores inventados.

Consulta `docs/postgresql-supabase.md` para variables, migración, RLS,
prueba local y preparación de producción.

## Panel de administración

1. Definir `ADMIN_PASSWORD` (mín. 8) y `AUTH_SECRET` (mín. 16) en `.env.local`.
2. Reiniciar el servidor.
3. Ingresar en `/admin/login`.

Incluye gestión de consultas y postulaciones, descarga autenticada de CV,
búsqueda, filtro por estado, cambio de estado, eliminación con confirmación y
cierre de sesión. La sesión es una cookie HttpOnly firmada con HMAC, válida
8 horas. Los intentos de login están limitados por Cloudflare y por instancia.

## SEO

- Metadata completa, Open Graph y Twitter Card.
- `sitemap.xml` y `robots.txt` generados.
- JSON-LD de Organization, WebSite, BreadcrumbList, Service y FAQ.
- `lastmod` del sitemap basado en una fecha estática mantenida al cambiar
  contenido, no en la fecha de cada solicitud.
- URLs canónicas, favicon e imagen OG generada.
- Imágenes con `next/image` y texto alternativo.
- `lang="es"` / `lang="en"`, mercado principal Argentina.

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

### Cloudflare Workers (producción actual), desde Windows

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy.ps1
```

Subir a GitHub no publica el sitio. El script copia los archivos versionados
fuera de OneDrive, instala, compila y despliega; requiere `wrangler login`.

### VPS / contenedor (recomendado con el storage actual)

```bash
npm run deps:install
npm run build
npm run start    # o gestionar con pm2/systemd
```

- Mantener `.data/` (o `CONSULTAS_DATA_DIR`) en un volumen persistente.
- Configurar HTTPS en el proxy (Nginx/Caddy) y las variables de entorno.
- Definir `NEXT_PUBLIC_SITE_URL` con el hostname público activo. Al conectar un dominio propio, actualizarlo antes del siguiente despliegue.

### Serverless (Vercel, etc.)

Antes de desplegar:

1. Sustituir el store de archivo por base de datos (Postgres, SQLite externo,
   KV) manteniendo la interfaz de `src/lib/consultas/store.ts`.
2. Reemplazar el rate limit en memoria por uno compartido (Redis/Upstash).
3. Configurar las variables de entorno en el panel del proveedor.

## Datos pendientes de completar

- Email, teléfono y número de WhatsApp.
- URLs de redes sociales.
- Dominio definitivo y DNS.
- Casos de clientes reales con autorización expresa (hoy se muestran sólo
  demos del Laboratorio INNOV).
- Revisión legal de `/privacidad` y `/terminos`.
