-- INNOV.company - persistencia comercial inicial
-- Aplicar en Supabase mediante SQL Editor o Supabase CLI.

CREATE TYPE public.estado_consulta AS ENUM (
  'nueva',
  'en-proceso',
  'finalizada'
);

CREATE TABLE public.consultas (
  id text PRIMARY KEY,
  nombre varchar(80) NOT NULL,
  email varchar(160) NOT NULL,
  whatsapp varchar(40),
  empresa varchar(100),
  servicio text NOT NULL,
  mensaje text NOT NULL,
  estado public.estado_consulta NOT NULL DEFAULT 'nueva',
  idempotency_key varchar(64) UNIQUE,
  meta jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT consultas_servicio_check CHECK (
    servicio IN (
      'desarrollo-web',
      'sistemas-a-medida',
      'automatizaciones',
      'integraciones',
      'open-source',
      'mantenimiento-soporte',
      'consultoria-tecnologica',
      'otro'
    )
  ),
  CONSTRAINT consultas_mensaje_check CHECK (
    char_length(btrim(mensaje)) BETWEEN 20 AND 2000
  ),
  CONSTRAINT consultas_nombre_check CHECK (
    char_length(btrim(nombre)) BETWEEN 2 AND 80
  )
);

CREATE TABLE public.consentimientos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  consulta_id text NOT NULL UNIQUE REFERENCES public.consultas(id) ON DELETE CASCADE,
  aceptado boolean NOT NULL DEFAULT true,
  fecha_aceptacion timestamptz NOT NULL,
  version_politica text NOT NULL,
  referencia text NOT NULL,
  CONSTRAINT consentimientos_aceptado_check CHECK (aceptado = true)
);

CREATE TABLE public.atribucion (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  consulta_id text NOT NULL UNIQUE REFERENCES public.consultas(id) ON DELETE CASCADE,
  pagina_origen text,
  url_origen text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  canal text NOT NULL DEFAULT 'formulario',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT atribucion_canal_check CHECK (canal = 'formulario')
);

CREATE INDEX consultas_estado_created_at_idx
  ON public.consultas (estado, created_at DESC);

CREATE INDEX consultas_email_created_at_idx
  ON public.consultas (email, created_at DESC);

CREATE INDEX consultas_created_at_idx
  ON public.consultas (created_at DESC);

CREATE INDEX atribucion_created_at_idx
  ON public.atribucion (created_at DESC);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER consultas_set_updated_at
BEFORE UPDATE ON public.consultas
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE OR REPLACE FUNCTION public.consulta_json(p_id text)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT CASE
    WHEN c.id IS NULL THEN NULL
    ELSE jsonb_build_object(
      'id', c.id,
      'creadaEn', c.created_at,
      'actualizadaEn', c.updated_at,
      'estado', c.estado,
      'nombre', c.nombre,
      'empresa', c.empresa,
      'email', c.email,
      'telefono', c.whatsapp,
      'servicio', c.servicio,
      'mensaje', c.mensaje,
      'consentimiento', CASE
        WHEN co.id IS NULL THEN NULL
        ELSE jsonb_build_object(
          'aceptado', co.aceptado,
          'aceptadoEn', co.fecha_aceptacion,
          'versionPolitica', co.version_politica,
          'referenciaPolitica', co.referencia
        )
      END,
      'atribucion', CASE
        WHEN a.id IS NULL THEN NULL
        ELSE jsonb_build_object(
          'paginaEntrada', a.pagina_origen,
          'urlOrigen', a.url_origen,
          'utmSource', a.utm_source,
          'utmMedium', a.utm_medium,
          'utmCampaign', a.utm_campaign,
          'utmContent', a.utm_content,
          'utmTerm', a.utm_term,
          'canalContacto', a.canal
        )
      END,
      'meta', c.meta
    )
  END
  FROM public.consultas c
  LEFT JOIN public.consentimientos co ON co.consulta_id = c.id
  LEFT JOIN public.atribucion a ON a.consulta_id = c.id
  WHERE c.id = p_id;
$$;

CREATE OR REPLACE FUNCTION public.crear_consulta(
  p_id text,
  p_nombre text,
  p_email text,
  p_whatsapp text,
  p_empresa text,
  p_servicio text,
  p_mensaje text,
  p_estado text,
  p_idempotency_key text,
  p_consentimiento jsonb,
  p_atribucion jsonb,
  p_meta jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
DECLARE
  v_id text;
  v_inserted boolean;
BEGIN
  IF p_consentimiento IS NULL
    OR COALESCE(p_consentimiento->>'aceptado', '') <> 'true'
    OR p_consentimiento->>'aceptadoEn' IS NULL
    OR p_consentimiento->>'versionPolitica' IS NULL
    OR p_consentimiento->>'referenciaPolitica' IS NULL
  THEN
    RAISE EXCEPTION 'consentimiento_invalido';
  END IF;

  INSERT INTO public.consultas (
    id,
    nombre,
    email,
    whatsapp,
    empresa,
    servicio,
    mensaje,
    estado,
    idempotency_key,
    meta
  )
  VALUES (
    p_id,
    p_nombre,
    lower(p_email),
    p_whatsapp,
    p_empresa,
    p_servicio,
    p_mensaje,
    p_estado::public.estado_consulta,
    p_idempotency_key,
    COALESCE(p_meta, '{}'::jsonb)
  )
  ON CONFLICT (idempotency_key) DO NOTHING
  RETURNING id INTO v_id;

  v_inserted := FOUND;

  IF NOT v_inserted THEN
    SELECT c.id
    INTO v_id
    FROM public.consultas c
    WHERE c.idempotency_key = p_idempotency_key;

    IF v_id IS NULL THEN
      RAISE EXCEPTION 'idempotencia_sin_consulta';
    END IF;

    RETURN public.consulta_json(v_id);
  END IF;

  INSERT INTO public.consentimientos (
    consulta_id,
    aceptado,
    fecha_aceptacion,
    version_politica,
    referencia
  )
  VALUES (
    v_id,
    true,
    (p_consentimiento->>'aceptadoEn')::timestamptz,
    p_consentimiento->>'versionPolitica',
    p_consentimiento->>'referenciaPolitica'
  );

  IF p_atribucion IS NOT NULL THEN
    INSERT INTO public.atribucion (
      consulta_id,
      pagina_origen,
      url_origen,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_term,
      canal
    )
    VALUES (
      v_id,
      p_atribucion->>'paginaEntrada',
      p_atribucion->>'urlOrigen',
      p_atribucion->>'utmSource',
      p_atribucion->>'utmMedium',
      p_atribucion->>'utmCampaign',
      p_atribucion->>'utmContent',
      p_atribucion->>'utmTerm',
      COALESCE(p_atribucion->>'canalContacto', 'formulario')
    );
  END IF;

  RETURN public.consulta_json(v_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.obtener_consulta(p_id text)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT public.consulta_json(p_id);
$$;

CREATE OR REPLACE FUNCTION public.listar_consultas(
  p_estado text DEFAULT NULL,
  p_q text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  WITH coincidencias AS (
    SELECT c.id, c.created_at
    FROM public.consultas c
    WHERE (
      p_estado IS NULL
      OR c.estado::text = p_estado
    )
    AND (
      p_q IS NULL
      OR btrim(p_q) = ''
      OR position(
        lower(p_q)
        IN lower(
          concat_ws(
            ' ',
            c.id,
            c.nombre,
            c.email,
            c.whatsapp,
            c.empresa,
            c.servicio,
            c.mensaje
          )
        )
      ) > 0
    )
  )
  SELECT COALESCE(
    jsonb_agg(public.consulta_json(co.id) ORDER BY co.created_at DESC),
    '[]'::jsonb
  )
  FROM coincidencias co;
$$;

CREATE OR REPLACE FUNCTION public.actualizar_estado(
  p_id text,
  p_estado text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
DECLARE
  v_id text;
BEGIN
  UPDATE public.consultas
  SET estado = p_estado::public.estado_consulta
  WHERE id = p_id
  RETURNING id INTO v_id;

  IF v_id IS NULL THEN
    RETURN NULL;
  END IF;

  RETURN public.consulta_json(v_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.eliminar_consulta(p_id text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
BEGIN
  DELETE FROM public.consultas WHERE id = p_id;
  RETURN FOUND;
END;
$$;

CREATE OR REPLACE FUNCTION public.contar_por_estado()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT jsonb_build_object(
    'nueva',
    count(*) FILTER (WHERE estado = 'nueva'),
    'en-proceso',
    count(*) FILTER (WHERE estado = 'en-proceso'),
    'finalizada',
    count(*) FILTER (WHERE estado = 'finalizada')
  )
  FROM public.consultas;
$$;

ALTER TABLE public.consultas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consentimientos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.atribucion ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO service_role;

REVOKE ALL ON TABLE public.consultas FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.consentimientos FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.atribucion FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.consultas TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.consentimientos TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.atribucion TO service_role;

REVOKE ALL ON FUNCTION public.consulta_json(text)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.set_updated_at()
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.crear_consulta(
  text, text, text, text, text, text, text, text, text, jsonb, jsonb, jsonb
) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.obtener_consulta(text)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.listar_consultas(text, text)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.actualizar_estado(text, text)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.eliminar_consulta(text)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.contar_por_estado()
  FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.consulta_json(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.crear_consulta(
  text, text, text, text, text, text, text, text, text, jsonb, jsonb, jsonb
) TO service_role;
GRANT EXECUTE ON FUNCTION public.obtener_consulta(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.listar_consultas(text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.actualizar_estado(text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.eliminar_consulta(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.contar_por_estado() TO service_role;
