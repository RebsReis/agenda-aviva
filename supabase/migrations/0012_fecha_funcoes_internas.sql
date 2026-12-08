-- =====================================================================
--  Segurança: funções internas fora do alcance da API
--  (recomendação do verificador de segurança do Supabase)
-- =====================================================================

-- Funções de gatilho (triggers) são internas: ninguém precisa chamá-las pela API
revoke execute on function
  public.handle_new_user(), public.handle_user_email_change(), public.propagate_name_change(),
  public.propagate_member_name(), public.prepare_question(), public.audit_changes(),
  public.audit_question_delete(), public.set_event_owner(), public.set_ministry_leader_name(),
  public.touch_updated_at()
from public, anon, authenticated;

-- Funções que só servem para regras ou para usuários logados: fora do alcance de visitantes
revoke execute on function
  public.is_admin(), public.is_secretary(), public.leads_ministry(uuid), public.can_manage_event(uuid),
  public.can_manage_mural(), public.can_manage_duty(uuid), public.can_post_announcements(),
  public.answer_question(uuid, text), public.delete_my_account(), public.set_secretary(uuid),
  public.add_ministry_member(uuid, text)
from public, anon;

-- Novas funções criadas no futuro também nascem fechadas para visitantes
alter default privileges in schema public revoke execute on functions from public, anon;
