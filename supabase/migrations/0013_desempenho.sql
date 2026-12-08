-- =====================================================================
--  Desempenho (recomendações do verificador do Supabase)
--   * auth.uid()/auth.jwt() calculados uma vez por consulta, não por linha
--   * índices nas chaves estrangeiras
-- =====================================================================

-- PROFILES
drop policy "perfil: ver o próprio ou admin" on public.profiles;
create policy "perfil: ver o próprio ou admin" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
drop policy "perfil: editar o próprio" on public.profiles;
create policy "perfil: editar o próprio" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- QUESTIONS
drop policy "perguntas: membro pergunta em seu nome" on public.questions;
create policy "perguntas: membro pergunta em seu nome" on public.questions for insert to authenticated
  with check ((select auth.uid()) is not null);
drop policy "perguntas: autor edita enquanto não respondida" on public.questions;
create policy "perguntas: autor edita enquanto não respondida" on public.questions for update to authenticated
  using (author_id = (select auth.uid()) and answer is null)
  with check (author_id = (select auth.uid()));
drop policy "perguntas: autor, líder do evento ou admin apaga" on public.questions;
create policy "perguntas: autor, líder do evento ou admin apaga" on public.questions for delete to authenticated
  using (author_id = (select auth.uid()) or public.can_manage_event(event_id));

-- GIVING INFO (Pix)
drop policy "dízimos: só admin com 2 etapas altera" on public.giving_info;
create policy "dízimos: só admin com 2 etapas altera" on public.giving_info for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()) and coalesce((select auth.jwt()) ->> 'aal', '') = 'aal2');

-- MINISTRY MEMBERS
drop policy "equipe: ver" on public.ministry_members;
create policy "equipe: ver" on public.ministry_members for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()) or public.leads_ministry(ministry_id));

-- Índices nas chaves estrangeiras
create index if not exists announcements_created_by_idx on public.announcements (created_by);
create index if not exists birthdays_created_by_idx     on public.birthdays (created_by);
create index if not exists duties_created_by_idx        on public.duties (created_by);
create index if not exists events_created_by_idx        on public.events (created_by);
create index if not exists giving_info_updated_by_idx   on public.giving_info (updated_by);
create index if not exists ministry_members_added_by_idx on public.ministry_members (added_by);
create index if not exists questions_answered_by_idx    on public.questions (answered_by);
create index if not exists questions_author_idx         on public.questions (author_id);
