# Persistencia PostgreSQL con Supabase

## Arquitectura

El sitio mantiene una interfaz única de almacenamiento:

`crearConsulta`, `listarConsultas`, `obtenerConsulta`, `actualizarEstado`,
`eliminarConsulta` y `contarPorEstado`.

`src/lib/consultas/store.ts` selecciona el adaptador mediante
`CONSULTAS_STORE`:

- `json` (valor por defecto): persistencia local actual en JSON.
- `postgres`: adaptador server-only para Supabase PostgreSQL.

La API y el panel siguen usando la misma interfaz. No se requieren cambios
en el frontend para cambiar de backend.

## Adaptador PostgreSQL

El adaptador no usa ORM ni SDK cliente. Realiza solicitudes HTTP server-only
al esquema REST de Supabase y ejecuta funciones PostgreSQL versionadas.
El proyecto no requiere Prisma.

La clave `SUPABASE_SERVICE_ROLE_KEY` nunca debe ser `NEXT_PUBLIC_*` ni
importarse desde un componente cliente. El formulario público no puede
consultar ni listar tablas: sólo el servidor llama al adaptador.

La función `crear_consulta` inserta:

- consulta;
- consentimiento;
- atribución opcional.

Todas las operaciones ocurren dentro de una única transacción PostgreSQL.
Si una parte falla, PostgreSQL revierte todo el conjunto.

La clave `idempotencyKey` tiene índice único. Una repetición con la misma
clave devuelve la consulta existente sin insertar registros duplicados.

## Esquema

Las migraciones versionadas están en:

`supabase/migrations/`

Incluye:

- tabla `consultas`;
- tabla `consentimientos`;
- tabla `atribucion`;
- restricciones de integridad;
- índices por estado, email y fecha;
- trigger de `updated_at`;
- funciones RPC parametrizadas;
- RLS habilitado;
- permisos sólo para `service_role`.

La tabla `consultas` usa `whatsapp` como columna PostgreSQL. El contrato
actual conserva `telefono` para compatibilidad con el formulario.

## Postulaciones y CVs

La migración `202612130001_postulaciones_cv_privado.sql` crea:

- tabla `postulaciones`, sin acceso directo para `anon` ni `authenticated`;
- bucket privado `postulaciones-cv`, limitado a PDF/DOCX de hasta 10 MB;
- funciones RPC disponibles sólo para `service_role`;
- fecha de vencimiento a 12 meses y función para procesar registros vencidos;
- configuración `search_path` explícita para las funciones del proyecto.

El endpoint público valida campos, consentimiento, extensión, MIME, firma
inicial y tamaño. Los CVs nunca se publican: sólo el panel autenticado puede
solicitar una URL firmada de descarga con vigencia de 60 segundos. La
eliminación automática corre diariamente a las 04:00 UTC desde el Worker.
No se ejecutó análisis antimalware sobre los archivos.

La tabla tiene RLS habilitado y no tiene políticas para usuarios finales:
el acceso se realiza exclusivamente en el servidor con `service_role`.
Supabase confirmó que `anon` y `authenticated` no pueden leer la tabla ni
ejecutar sus funciones RPC. No se crearon postulaciones ni archivos de prueba.

## Variables privadas

```env
CONSULTAS_STORE=postgres
SUPABASE_URL=https://<project>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
SUPABASE_TIMEOUT_MS=10000
```

No copiar claves reales a Git ni a `.env.example`.

## Obtener credenciales

En el proyecto Supabase:

1. Abrir Project Settings.
2. Obtener Project URL.
3. Obtener `service_role` desde API Settings.
4. Configurar las variables únicamente en el entorno del servidor.

La clave `service_role` debe quedar fuera del navegador y fuera de
`NEXT_PUBLIC_*`.

## Aplicar la migración

Opciones:

1. Revisar la migración versionada.
2. Aplicarla a una base de prueba.
3. Confirmar tablas, índices, funciones y RLS.
4. Aplicarla a producción sólo después de autorización.

Las migraciones inicial y de postulaciones están aplicadas al proyecto
`boemwehdzermyicmjcuu`. La aplicación local no debe volver a aplicarlas
automáticamente.

No ejecutar la migración contra producción sin revisión y autorización.

## Verificar la conexión

Con variables privadas configuradas en un entorno local:

```powershell
$env:SUPABASE_TEST_MODE="1"
$env:SUPABASE_TEST_CLEANUP="1"
npm run test:supabase
```

La prueba:

- crea un registro de prueba;
- verifica consentimiento y atribución;
- verifica idempotencia;
- verifica lectura;
- verifica que consentimiento inválido no deja registros parciales;
- elimina el registro de prueba.

Sin `SUPABASE_TEST_MODE=1`, el script se omite.

## Activar PostgreSQL

1. Crear `.env.local` localmente.
2. Configurar `CONSULTAS_STORE=postgres`.
3. Configurar URL y clave service_role.
4. Confirmar que la migración ya está aplicada.
5. Ejecutar `npm run test:supabase`.
6. Ejecutar `npm run check`.
7. Ejecutar `npm run build`.

No modificar `.env.local` con credenciales inventadas.

## RLS

RLS está habilitado en las tablas de consultas y postulaciones. No se crean
políticas para `anon` ni `authenticated`. El backend server-only usa
`service_role`, que bypasses RLS. Las advertencias de Supabase sobre tablas
con RLS sin políticas son intencionales; los índices de postulaciones todavía
no tienen uso porque no hay postulaciones de producción.

Esto evita que el formulario público consulte las tablas directamente.

Cuando se incorporen usuarios administrativos reales, se debe revisar si
conviene usar sesiones server-side y una clave de acceso más restringida.

## Preparación para producción

Antes de producción:

- usar una base de prueba separada;
- validar migración y rollback;
- configurar backups;
- revisar retención de datos;
- configurar alertas;
- revisar límites de conexión;
- reemplazar el rate limit en memoria;
- verificar que no existan claves `NEXT_PUBLIC_*`;
- ejecutar pruebas contra PostgreSQL real;
- verificar persistencia después de reiniciar la aplicación.

## Estado

- Implementado y aplicado: adaptador, migraciones, RLS, funciones RPC,
  almacenamiento privado de CV y retención.
- Verificado: bucket privado, límites de tamaño/MIME, cero postulaciones de
  prueba y permisos restringidos a `service_role`.
- Pendiente: probar el panel con una sesión administrativa real y observar la
  ejecución del Cron en producción.
- Las pruebas de CV locales no crean registros ni archivos en Supabase.
