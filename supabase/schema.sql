-- Aula COBD-20 · esquema completo (ejecutar una sola vez en un proyecto nuevo)
create extension if not exists pgcrypto with schema extensions;

-- ───────────── Grupos y perfiles ─────────────
-- Ciclos escolares (p. ej. '2-2627'). Las materias se reutilizan; cada ciclo tiene sus grupos y alumnos.
create table public.ciclos (
  clave text primary key,
  activo boolean not null default false,   -- el ciclo en el que se registran los alumnos nuevos
  creado timestamptz not null default now()
);
create unique index un_ciclo_activo on public.ciclos (activo) where activo;
insert into public.ciclos (clave, activo) values ('2-2627', true);

create table public.grupos (
  id bigint generated always as identity primary key,
  ciclo text not null references public.ciclos(clave) on update cascade,
  clave text not null,                     -- p. ej. '401'
  semestre smallint not null default 4,
  unique (ciclo, clave)
);

create table public.perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  matricula text unique,
  ap_paterno text not null default '',
  ap_materno text not null default '',
  nombres text not null default '',
  sexo text check (sexo in ('M','H')),        -- M = alumna (sello con Bita), H = alumno (Bito)
  nombre text generated always as (btrim(nombres || ' ' || ap_paterno || ' ' || ap_materno)) stored,
  correo text,
  grupo_id bigint references public.grupos(id),
  rol text not null default 'alumno' check (rol in ('alumno','docente')),
  creado timestamptz not null default now()
);

-- Qué materias da el docente a cada grupo (la materia es el id de js/materias/<id>.js, p. ej. 'cobd')
create table public.clases (
  grupo_id bigint references public.grupos(id) on delete cascade,
  materia text not null,
  primary key (grupo_id, materia)
);

-- Estado completo de la interfaz del alumno (avance, respuestas, diagramas…)
create table public.estado_alumno (
  user_id uuid references public.perfiles(id) on delete cascade,
  materia text not null,
  estado jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now(),
  primary key (user_id, materia)
);

create table public.temas_vistos (
  user_id uuid references public.perfiles(id) on delete cascade,
  materia text not null,
  tema text not null,                      -- '1.1-2'
  visto timestamptz not null default now(),
  primary key (user_id, materia, tema)
);

-- Todos los intentos de mini-evaluación; la calificación usa el primero
create table public.intentos_eval (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.perfiles(id) on delete cascade,
  materia text not null,
  tema text not null,
  intento int not null,
  aciertos int not null,
  total int not null,
  respuestas jsonb,
  creado timestamptz not null default now(),
  unique (user_id, materia, tema, intento)
);

create table public.entregas (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.perfiles(id) on delete cascade,
  materia text not null,
  tipo text not null check (tipo in ('ejercicios','practica','evidencia','tarea')),
  ref text not null,                       -- tema '1.1-3', práctica '3' o id de la tarea
  respuestas jsonb,
  puntos numeric,
  archivo text,                            -- rutas en el bucket 'evidencias', una por línea
  calificacion numeric check (calificacion between 0 and 10),
  comentario text,
  creado timestamptz not null default now()
);

-- ───────────── En vivo y asistencia ─────────────
create table public.presencia (
  user_id uuid primary key references public.perfiles(id) on delete cascade,
  ultimo timestamptz not null default now(),
  materia text,
  viendo text
);

create table public.conexiones (               -- una fila por alumno y día
  user_id uuid references public.perfiles(id) on delete cascade,
  fecha date not null,
  primera timestamptz not null default now(),
  ultima timestamptz not null default now(),
  minutos int not null default 0,
  primary key (user_id, fecha)
);

create table public.actividad (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.perfiles(id) on delete cascade,
  materia text,
  accion text not null,
  detalle text,
  creado timestamptz not null default now()
);
create index on public.actividad (user_id, creado desc);

create table public.asistencia (
  user_id uuid references public.perfiles(id) on delete cascade,
  materia text not null,
  fecha date not null,
  estado text not null check (estado in ('A','R','F','J')),  -- asistió, retardo, faltó, justificó
  primary key (user_id, materia, fecha)
);

-- Lo que captura el docente por alumno y R.A: cuaderno (5 % del R.A, columna calificacion) y tareas (20 %)
create table public.participacion (
  user_id uuid references public.perfiles(id) on delete cascade,
  materia text not null,
  ra text not null,                         -- '1.1'
  calificacion numeric check (calificacion between 0 and 10),   -- cuaderno completo, forrado y con apuntes
  tareas numeric check (tareas between 0 and 10),
  primary key (user_id, materia, ra)
);

-- Tareas que publica el docente por R.A (valen 20 % del R.A). Los alumnos las suben como entregas tipo 'tarea' (ref = id).
create table public.tareas (
  id bigint generated always as identity primary key,
  materia text not null,
  ra text not null,                                                 -- '1.1'
  tema int,                                                         -- inciso tras el que aparece (1 = tema A); se abre al terminar ese tema
  grupo_id bigint references public.grupos(id) on delete cascade,   -- null = todos los grupos
  titulo text not null,
  instrucciones text,
  limite date,
  creado timestamptz not null default now()
);

-- ───────────── Notas, avisos ─────────────
create table public.notas (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.perfiles(id) on delete cascade,
  materia text,                                     -- null = general
  texto text not null,
  visible_alumno boolean not null default false,   -- false = nota privada del docente
  creado timestamptz not null default now()
);

create table public.avisos (
  id bigint generated always as identity primary key,
  titulo text not null,
  texto text not null,
  materia text,                                                     -- null = de todas las materias
  grupo_id bigint references public.grupos(id) on delete cascade,   -- null + user null = todos
  user_id uuid references public.perfiles(id) on delete cascade,    -- aviso individual
  creado timestamptz not null default now()
);

create table public.avisos_leidos (
  aviso_id bigint references public.avisos(id) on delete cascade,
  user_id uuid references public.perfiles(id) on delete cascade,
  leido timestamptz not null default now(),
  primary key (aviso_id, user_id)
);

-- Reportes de situación que el docente publica a sus alumnos (foto del avance en ese momento)
create table public.reportes (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.perfiles(id) on delete cascade,
  materia text not null,
  datos jsonb not null,                    -- estatus, promedio, trabajos que faltan, por revisar, R.A
  mensaje text,
  lote uuid not null,                      -- misma publicación (para el historial del docente)
  creado timestamptz not null default now()
);
create index on public.reportes (user_id, creado desc);

-- Programación por grupo (la decide el docente en Panel › Contenido): apertura de cada R.A y fechas límite
-- tipo 'ra' (ref '1.1': estado abierto | apuntes = solo apuntes y ejercicios | cerrado; limite = fecha de la actividad de evaluación)
-- tipo 'practica' (ref '3': estado abierto | cerrado; limite = fecha de entrega). Sin fila = abierto y sin fecha.
create table public.programacion (
  materia text not null,
  grupo_id bigint references public.grupos(id) on delete cascade,
  tipo text not null check (tipo in ('ra','practica')),
  ref text not null,
  estado text not null default 'abierto' check (estado in ('abierto','apuntes','cerrado')),
  limite date,
  primary key (materia, grupo_id, tipo, ref)
);

-- ───────────── Funciones ─────────────
create function public.es_docente() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.perfiles where id = auth.uid() and rol = 'docente') $$;

create function public.mi_grupo() returns bigint
language sql stable security definer set search_path = '' as
$$ select grupo_id from public.perfiles where id = auth.uid() $$;

-- Alta automática del perfil al registrarse
create function public.nuevo_usuario() returns trigger
language plpgsql security definer set search_path = '' as $$
declare m jsonb := new.raw_user_meta_data;
begin
  insert into public.perfiles (id, matricula, ap_paterno, ap_materno, nombres, sexo, correo, grupo_id)
  values (new.id, nullif(btrim(m->>'matricula'),''),
          upper(coalesce(btrim(m->>'ap_paterno'),'')), upper(coalesce(btrim(m->>'ap_materno'),'')),
          upper(coalesce(btrim(m->>'nombres'), new.email)), case when m->>'sexo' in ('M','H') then m->>'sexo' end, new.email,
          (select g.id from public.grupos g join public.ciclos c on c.clave = g.ciclo and c.activo where g.clave = m->>'grupo'));
  return new;
end $$;
create trigger al_registrarse after insert on auth.users
for each row execute function public.nuevo_usuario();

-- Latido cada minuto desde el aula: quién está dentro, qué ve y minutos conectado por día
create function public.latido(p_viendo text, p_materia text default null) returns void
language plpgsql security definer set search_path = '' as $$
declare hoy date := (now() at time zone 'America/Monterrey')::date;
begin
  if auth.uid() is null then return; end if;
  insert into public.presencia (user_id, ultimo, materia, viendo) values (auth.uid(), now(), p_materia, left(p_viendo, 200))
  on conflict (user_id) do update set ultimo = now(), materia = excluded.materia, viendo = excluded.viendo;
  insert into public.conexiones (user_id, fecha) values (auth.uid(), hoy)
  on conflict (user_id, fecha) do update set
    minutos = public.conexiones.minutos + case when now() - public.conexiones.ultima < interval '3 minutes' then 1 else 0 end,
    ultima = now();
end $$;

-- El docente asigna una contraseña nueva a un alumno
create function public.restablecer_contrasena(p_alumno uuid, p_nueva text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.es_docente() then raise exception 'Solo el docente puede restablecer contraseñas'; end if;
  if length(p_nueva) < 6 then raise exception 'La contraseña debe tener al menos 6 caracteres'; end if;
  if exists (select 1 from public.perfiles where id = p_alumno and rol = 'docente') then
    raise exception 'No se puede cambiar la contraseña de un docente desde aquí'; end if;
  update auth.users set encrypted_password = extensions.crypt(p_nueva, extensions.gen_salt('bf')),
                        email_confirmed_at = coalesce(email_confirmed_at, now()), updated_at = now()
  where id = p_alumno;
end $$;
revoke execute on function public.restablecer_contrasena(uuid, text) from anon;

-- El docente limpia una entrega (actividad de evaluación o práctica) para que el alumno vuelva a subirla.
-- Borra el registro, quita la marca de entregado/visto del avance del alumno y le deja un aviso.
-- Devuelve las rutas de archivos para que el panel los borre del almacenamiento.
create function public.limpiar_entrega(p_entrega bigint) returns text
language plpgsql security definer set search_path = '' as $$
declare e public.entregas;
begin
  if not public.es_docente() then raise exception 'Solo el docente puede limpiar entregas'; end if;
  select * into e from public.entregas where id = p_entrega;
  if not found then raise exception 'La entrega no existe'; end if;
  delete from public.entregas where id = p_entrega;
  if e.tipo = 'practica' then
    update public.estado_alumno set estado = estado #- array['prac', e.ref], actualizado = now() where user_id = e.user_id and materia = e.materia;
  else
    update public.estado_alumno
       set estado = jsonb_set(estado #- array['diag', e.ref, 'entregado'], '{visto}',
             coalesce((select jsonb_agg(v) from jsonb_array_elements(estado->'visto') v where v <> to_jsonb(e.ref)), '[]'::jsonb)),
           actualizado = now()
     where user_id = e.user_id and materia = e.materia;
    delete from public.temas_vistos where user_id = e.user_id and materia = e.materia and tema = e.ref;
  end if;
  insert into public.avisos (titulo, texto, materia, user_id) values (
    'Puedes volver a entregar',
    'Tu docente limpió tu entrega de ' || case when e.tipo = 'practica' then 'la práctica ' || e.ref else 'la actividad ' || e.ref end
      || '. Ya puedes subir tu trabajo de nuevo.', e.materia, e.user_id);
  return coalesce(e.archivo, '');
end $$;
revoke execute on function public.limpiar_entrega(bigint) from anon;

-- ───────────── Seguridad (RLS) ─────────────
alter table public.ciclos enable row level security;
alter table public.grupos enable row level security;
alter table public.clases enable row level security;
alter table public.perfiles enable row level security;
alter table public.estado_alumno enable row level security;
alter table public.temas_vistos enable row level security;
alter table public.intentos_eval enable row level security;
alter table public.entregas enable row level security;
alter table public.presencia enable row level security;
alter table public.conexiones enable row level security;
alter table public.actividad enable row level security;
alter table public.asistencia enable row level security;
alter table public.participacion enable row level security;
alter table public.notas enable row level security;
alter table public.reportes enable row level security;
alter table public.tareas enable row level security;
alter table public.avisos enable row level security;
alter table public.avisos_leidos enable row level security;
alter table public.programacion enable row level security;

create policy "ciclos visibles" on public.ciclos for select using (true);
create policy "docente gestiona ciclos" on public.ciclos for all using (public.es_docente()) with check (public.es_docente());
create policy "grupos visibles" on public.grupos for select using (true);
create policy "clases visibles" on public.clases for select using (true);
create policy "docente gestiona clases" on public.clases for all using (public.es_docente()) with check (public.es_docente());
create policy "docente gestiona grupos" on public.grupos for all using (public.es_docente()) with check (public.es_docente());

create policy "ver perfil" on public.perfiles for select using (id = auth.uid() or public.es_docente());
create policy "docente edita perfiles" on public.perfiles for update using (public.es_docente());

create policy "ver estado" on public.estado_alumno for select using (user_id = auth.uid() or public.es_docente());
create policy "guardar estado" on public.estado_alumno for insert with check (user_id = auth.uid());
create policy "actualizar estado" on public.estado_alumno for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "ver vistos" on public.temas_vistos for select using (user_id = auth.uid() or public.es_docente());
create policy "marcar visto" on public.temas_vistos for insert with check (user_id = auth.uid());

create policy "ver intentos" on public.intentos_eval for select using (user_id = auth.uid() or public.es_docente());
create policy "nuevo intento" on public.intentos_eval for insert with check (user_id = auth.uid());

create policy "ver entregas" on public.entregas for select using (user_id = auth.uid() or public.es_docente());
create policy "nueva entrega" on public.entregas for insert with check (user_id = auth.uid());
create policy "docente califica" on public.entregas for update using (public.es_docente());

create policy "docente ve presencia" on public.presencia for select using (user_id = auth.uid() or public.es_docente());
create policy "docente ve conexiones" on public.conexiones for select using (user_id = auth.uid() or public.es_docente());

create policy "ver actividad" on public.actividad for select using (user_id = auth.uid() or public.es_docente());
create policy "registrar actividad" on public.actividad for insert with check (user_id = auth.uid());

create policy "ver asistencia" on public.asistencia for select using (user_id = auth.uid() or public.es_docente());
create policy "docente pasa lista" on public.asistencia for all using (public.es_docente()) with check (public.es_docente());

create policy "ver participacion" on public.participacion for select using (user_id = auth.uid() or public.es_docente());
create policy "docente captura participacion" on public.participacion for all using (public.es_docente()) with check (public.es_docente());

create policy "ver reportes" on public.reportes for select using (user_id = auth.uid() or public.es_docente());
create policy "docente publica reportes" on public.reportes for all using (public.es_docente()) with check (public.es_docente());

create policy "ver notas" on public.notas for select using (public.es_docente() or (user_id = auth.uid() and visible_alumno));
create policy "docente escribe notas" on public.notas for all using (public.es_docente()) with check (public.es_docente());

create policy "ver tareas" on public.tareas for select using (
  public.es_docente() or grupo_id is null or grupo_id = public.mi_grupo());
create policy "docente publica tareas" on public.tareas for all using (public.es_docente()) with check (public.es_docente());

create policy "ver avisos" on public.avisos for select using (
  public.es_docente() or user_id = auth.uid()
  or (user_id is null and (grupo_id is null or grupo_id = public.mi_grupo())));
create policy "docente publica avisos" on public.avisos for all using (public.es_docente()) with check (public.es_docente());

create policy "ver leidos" on public.avisos_leidos for select using (user_id = auth.uid() or public.es_docente());
create policy "marcar leido" on public.avisos_leidos for insert with check (user_id = auth.uid());

create policy "ver programacion" on public.programacion for select using (
  public.es_docente() or grupo_id = (select grupo_id from public.perfiles where id = auth.uid()));
create policy "docente programa" on public.programacion for all using (public.es_docente()) with check (public.es_docente());

-- ───────────── Archivos (fotos del cuaderno, prácticas, evidencias) ─────────────
insert into storage.buckets (id, name, public) values ('evidencias', 'evidencias', false);
create policy "subir propias" on storage.objects for insert to authenticated
  with check (bucket_id = 'evidencias' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "docente borra archivos" on storage.objects for delete to authenticated
  using (bucket_id = 'evidencias' and public.es_docente());
create policy "ver propias o docente" on storage.objects for select to authenticated
  using (bucket_id = 'evidencias' and ((storage.foldername(name))[1] = auth.uid()::text or public.es_docente()));
