import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Ministry, Profile } from "@/lib/types";

export type Session = {
  profile: Profile;
  isAdmin: boolean;
  /** Ministérios que esta pessoa lidera */
  ledMinistries: Ministry[];
  /** Ministérios em cuja equipe a pessoa está (ex.: equipe da Mídia) */
  teamMinistries: Ministry[];
  canEdit: boolean;
  isSecretary: boolean;
  /** Adicionar e editar avisos: admin, líderes e equipe dos ministérios que divulgam (Mídia) */
  canManageAvisos: boolean;
  /** Apagar avisos: admin, líderes e equipe da Mídia */
  canDeleteAvisos: boolean;
  /** Escalas do mural: admin ou secretaria */
  canManageEscalas: boolean;
  /** Entrou com verificação em duas etapas nesta sessão */
  twoFactor: boolean;
  /** Tem autenticador ativado */
  hasTwoFactor: boolean;
};

/**
 * Usuário logado (verificado no servidor do Supabase).
 * Com cache(): várias chamadas na mesma página fazem uma consulta só.
 */
export const getCurrentUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});

/**
 * Exige login e consentimento. Redireciona se faltar algum dos dois.
 * As consultas rodam em paralelo e o resultado fica em cache durante a página.
 */
export const requireSession = cache(async (): Promise<Session> => {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const supabase = await createClient();

  const [{ data: profile }, { data: aal }, { data: led }, { data: teams }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single<Profile>(),
    supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
    supabase.from("ministry_leaders").select("ministries(*, ministry_leaders(user_id, leader_name))").eq("user_id", user.id),
    supabase.from("ministry_members").select("ministries(*)").eq("user_id", user.id),
  ]);

  if (!profile) redirect("/login");
  if (!profile.consent_at) redirect("/consentimento");
  // Quem ativou as duas etapas precisa digitar o código ao entrar
  if (aal?.nextLevel === "aal2" && aal.currentLevel !== "aal2") redirect("/verificar-2fa");

  const teamMinistries = ((teams ?? []) as unknown as { ministries: Ministry | null }[])
    .map((t) => t.ministries)
    .filter((m): m is Ministry => !!m);

  const isAdmin = profile.role === "admin";
  const ledMinistries = ((led ?? []) as unknown as { ministries: Ministry | null }[])
    .map((l) => l.ministries)
    .filter((m): m is Ministry => !!m)
    .sort((a, b) => a.name.localeCompare(b.name));
  const isSecretary = profile.role === "secretaria";
  const divulga = [...ledMinistries, ...teamMinistries].some((m) => m.publica_avisos);
  return {
    profile,
    isAdmin,
    ledMinistries,
    teamMinistries,
    canEdit: isAdmin || ledMinistries.length > 0,
    isSecretary,
    canManageAvisos: isAdmin || divulga,
    canDeleteAvisos: isAdmin || divulga,
    canManageEscalas: isAdmin || isSecretary,
    twoFactor: aal?.currentLevel === "aal2",
    hasTwoFactor: aal?.nextLevel === "aal2",
  };
});

/**
 * Pode editar o evento?
 * Admin: sempre. Líder: se o ministério tem um líder só, ou se foi ele quem criou o evento.
 * (O banco aplica a mesma regra; isto só decide o que mostrar na tela.)
 */
export function canManageEvent(
  session: Session,
  event: { ministry_id: string; created_by: string | null },
  leaderCount: number,
) {
  if (session.isAdmin) return true;
  if (!session.ledMinistries.some((m) => m.id === event.ministry_id)) return false;
  return leaderCount <= 1 || event.created_by === session.profile.id;
}
