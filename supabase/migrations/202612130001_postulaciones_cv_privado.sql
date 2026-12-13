CREATE TYPE public.estado_postulacion AS ENUM (
  'nueva',
  'en-revision',
  'contactado',
  'cerrada'
);

CREATE TABLE public.postulaciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre varchar(80) NOT NULL,
  email varchar(254) NOT NULL,
  telefono varchar(40),
  area varchar(120) NOT NULL,
  mensaje varchar(2000),
  cv_path text NOT NULL UNIQUE,
  cv_file_name varchar(180) NOT NULL,
  cv_size integer NOT NULL,
  locale varchar(2) NOT NULL,
  estado public.estado_postulacion NOT NULL DEFAULT 'nueva',
  privacidad_version varchar(16) NOT NULL,
  aceptado_en timestamptz NOT NULL DEFAULT now(),
  creado_en timestamptz NOT NULL DEFAULT now(),
  actualizado_en timestamptz NOT NULL DEFAULT now(),
  vence_en timestamptz NOT NULL DEFAULT (now() + interval '12 months'),
  CONSTRAINT postulaciones_email_check CHECK (email = lower(email)),
  CONSTRAINT postulaciones_area_check CHECK (char_length(btrim(area)) BETWEEN 2 AND 120),
  CONSTRAINT postulaciones_cv_path_check CHECK (
    cv_path ~ '^[0-9a-f-]{36}\.(pdf|docx)$'
  ),
  CONSTRAINT postulaciones_cv_size_check CHECK (cv_size BETWEEN 1 AND 10485760),
  CONSTRAINT postulaciones_locale_check CHECK (locale IN ('es', 'en'))
);

CREATE INDEX postulaciones_estado_creado_idx
  ON public.postulaciones (estado, creado_en DESC);

CREATE INDEX postulaciones_vence_idx
  ON public.postulaciones (vence_en, creado_en);

CREATE OR REPLACE FUNCTION public.postulacion_json(p_id uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT CASE
    WHEN p.id IS NULL THEN NULL
    ELSE jsonb_build_object(
      'id', p.id,
      'nombre', p.nombre,
      'email', p.email,
      'telefono', p.telefono,
      'area', p.area,
      'mensaje', p.mensaje,
      'cvPath', p.cv_path,
      'cvFileName', p.cv_file_name,
      'cvSize', p.cv_size,
      'locale', p.locale,
      'estado', p.estado,
      'privacidadVersion', p.privacidad_version,
      'aceptadoEn', p.aceptado_en,
      'creadoEn', p.creado_en,
      'actualizadoEn', p.actualizado_en,
      'venceEn', p.vence_en
    )
  END
  FROM public.postulaciones p
  WHERE p.id = p_id;
$$;

CREATE OR REPLACE FUNCTION public.crear_postulacion(
  p_id uuid,
  p_nombre text,
  p_email text,
  p_telefono text,
  p_area text,
  p_mensaje text,
  p_cv_path text,
  p_cv_file_name text,
  p_cv_size integer,
  p_locale text,
  p_privacidad_version text,
  p_acepta_privacidad boolean
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
BEGIN
  IF p_acepta_privacidad IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'consentimiento_invalido';
  END IF;

  INSERT INTO public.postulaciones (
    id,
    nombre,
    email,
    telefono,
    area,
    mensaje,
    cv_path,
    cv_file_name,
    cv_size,
    locale,
    privacidad_version
  )
  VALUES (
    p_id,
    btrim(p_nombre),
    lower(btrim(p_email)),
    NULLIF(btrim(p_telefono), ''),
    btrim(p_area),
    NULLIF(btrim(p_mensaje), ''),
    p_cv_path,
    p_cv_file_name,
    p_cv_size,
    p_locale,
    p_privacidad_version
  );

  RETURN public.postulacion_json(p_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.listar_postulaciones(
  p_estado text DEFAULT NULL,
  p_q text DEFAULT NULL,
  p_limit integer DEFAULT 100
)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT COALESCE(
    jsonb_agg(public.postulacion_json(p.id) ORDER BY p.creado_en DESC),
    '[]'::jsonb
  )
  FROM (
    SELECT id, creado_en
    FROM public.postulaciones
    WHERE (p_estado IS NULL OR estado::text = p_estado)
      AND (
        p_q IS NULL
        OR btrim(p_q) = ''
        OR position(
          lower(btrim(p_q))
          IN lower(concat_ws(' ', id, nombre, email, telefono, area, mensaje))
        ) > 0
      )
    ORDER BY creado_en DESC
    LIMIT LEAST(GREATEST(COALESCE(p_limit, 100), 1), 200)
  ) p;
$$;

CREATE OR REPLACE FUNCTION public.obtener_postulacion(p_id uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT public.postulacion_json(p_id);
$$;

CREATE OR REPLACE FUNCTION public.contar_postulaciones_por_estado()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT jsonb_build_object(
    'nueva', count(*) FILTER (WHERE estado = 'nueva'),
    'en-revision', count(*) FILTER (WHERE estado = 'en-revision'),
    'contactado', count(*) FILTER (WHERE estado = 'contactado'),
    'cerrada', count(*) FILTER (WHERE estado = 'cerrada')
  )
  FROM public.postulaciones;
$$;

CREATE OR REPLACE FUNCTION public.actualizar_estado_postulacion(
  p_id uuid,
  p_estado text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
BEGIN
  UPDATE public.postulaciones
  SET estado = p_estado::public.estado_postulacion
  WHERE id = p_id;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  RETURN public.postulacion_json(p_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.eliminar_postulacion(p_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
DECLARE
  v_path text;
BEGIN
  DELETE FROM public.postulaciones
  WHERE id = p_id
  RETURNING cv_path INTO v_path;

  RETURN v_path;
END;
$$;

CREATE OR REPLACE FUNCTION public.listar_postulaciones_vencidas(p_limit integer DEFAULT 100)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT COALESCE(
    jsonb_agg(jsonb_build_object('id', vencidas.id, 'cvPath', vencidas.cv_path)),
    '[]'::jsonb
  )
  FROM (
    SELECT id, cv_path
    FROM public.postulaciones
    WHERE vence_en <= now()
    ORDER BY vence_en ASC
    LIMIT LEAST(GREATEST(COALESCE(p_limit, 100), 1), 250)
  ) vencidas;
$$;

CREATE OR REPLACE FUNCTION public.set_postulacion_actualizado_en()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.actualizado_en = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER postulaciones_set_actualizado_en
BEFORE UPDATE ON public.postulaciones
FOR EACH ROW EXECUTE FUNCTION public.set_postulacion_actualizado_en();

ALTER TABLE public.postulaciones ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.postulaciones FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.postulaciones TO service_role;

REVOKE ALL ON FUNCTION public.postulacion_json(uuid)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.crear_postulacion(
  uuid, text, text, text, text, text, text, text, integer, text, text, boolean
) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.listar_postulaciones(text, text, integer)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.obtener_postulacion(uuid)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.contar_postulaciones_por_estado()
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.actualizar_estado_postulacion(uuid, text)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.eliminar_postulacion(uuid)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.listar_postulaciones_vencidas(integer)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.set_postulacion_actualizado_en()
  FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.postulacion_json(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.crear_postulacion(
  uuid, text, text, text, text, text, text, text, integer, text, text, boolean
) TO service_role;
GRANT EXECUTE ON FUNCTION public.listar_postulaciones(text, text, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.obtener_postulacion(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.contar_postulaciones_por_estado() TO service_role;
GRANT EXECUTE ON FUNCTION public.actualizar_estado_postulacion(uuid, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.eliminar_postulacion(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.listar_postulaciones_vencidas(integer) TO service_role;

INSERT INTO storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
VALUES (
  'postulaciones-cv',
  'postulaciones-cv',
  false,
  10485760,
  ARRAY[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO UPDATE
SET
  name = EXCLUDED.name,
  public = false,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

ALTER FUNCTION public.consulta_json(text)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.set_updated_at()
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.crear_consulta(
  text, text, text, text, text, text, text, text, text, jsonb, jsonb, jsonb
) SET search_path = pg_catalog, public;
ALTER FUNCTION public.obtener_consulta(text)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.listar_consultas(text, text)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.actualizar_estado(text, text)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.eliminar_consulta(text)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.contar_por_estado()
  SET search_path = pg_catalog, public;

ALTER FUNCTION public.postulacion_json(uuid)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.crear_postulacion(
  uuid, text, text, text, text, text, text, text, integer, text, text, boolean
) SET search_path = pg_catalog, public;
ALTER FUNCTION public.listar_postulaciones(text, text, integer)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.obtener_postulacion(uuid)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.contar_postulaciones_por_estado()
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.actualizar_estado_postulacion(uuid, text)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.eliminar_postulacion(uuid)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.listar_postulaciones_vencidas(integer)
  SET search_path = pg_catalog, public;
ALTER FUNCTION public.set_postulacion_actualizado_en()
  SET search_path = pg_catalog, public;

DO $$
BEGIN
  IF to_regprocedure('public.rls_auto_enable()') IS NOT NULL THEN
    EXECUTE 'REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated';
  END IF;
END;
$$;
