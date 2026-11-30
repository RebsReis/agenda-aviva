import Image from "next/image";
import Link from "next/link";
import { APP_NAME, CHURCH_NAME, CONTACT_EMAIL } from "@/lib/site";

/** Página inicial pública: explica o app, sem precisar de login */
export default function Landing() {
  const recursos = [
    ["Agenda da igreja", "Cultos e eventos de todos os ministérios em visão semanal, mensal e anual."],
    ["Mural da igreja", "Avisos gerais, escalas de serviço (limpeza, recepção, mídia) e aniversariantes do mês."],
    ["Perguntas nos eventos", "Tire dúvidas sobre cada evento e receba a resposta dos líderes."],
    ["Dízimos e ofertas", "Dados oficiais para contribuir por Pix com segurança."],
  ];
  return (
    <main className="min-h-dvh">
      <section className="meio-tom bg-aviva px-6 pb-14 pt-10 text-white">
        <div className="mx-auto max-w-3xl">
          <Image src="/logo-aviva-branco.png" alt={CHURCH_NAME} width={260} height={44} priority />
          <h1 className="titulo mt-8 text-6xl">{APP_NAME}</h1>
          <p className="mt-3 max-w-xl text-lg font-semibold">
            O aplicativo oficial de agenda da {CHURCH_NAME}: cultos, eventos dos ministérios, avisos e escalas da igreja em um só lugar.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/login" className="rounded-xl bg-white px-6 py-3 font-bold text-aviva shadow">Entrar</Link>
            <Link href="/cadastro" className="rounded-xl border-2 border-white px-6 py-3 font-bold text-white">Criar conta</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-10">
        <h2 className="titulo text-3xl text-aviva">Para que serve</h2>
        <p className="mt-2 text-tinta/80">
          O {APP_NAME} é usado pelos membros da {CHURCH_NAME} para acompanhar a programação da igreja.
          Os líderes de cada ministério publicam seus eventos, a secretaria organiza as escalas e todos ficam sabendo do que vai acontecer.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {recursos.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-extrabold">{t}</h3>
              <p className="mt-1 text-sm text-tinta/70">{d}</p>
            </div>
          ))}
        </div>

        <h2 className="titulo mt-10 text-3xl text-aviva">Seus dados</h2>
        <p className="mt-2 text-tinta/80">
          Para criar uma conta, pedimos apenas nome e e-mail (ou o login com Google, que nos envia só o seu nome e e-mail).
          Não vendemos nem compartilhamos seus dados. Você pode baixar ou excluir seus dados a qualquer momento.
          Saiba mais na nossa <Link href="/privacidade" className="font-bold text-aviva underline">Política de Privacidade</Link>.
        </p>
      </section>

      <footer className="border-t border-creme-escuro px-6 py-6 text-center text-sm text-tinta/60">
        <p>{APP_NAME} · {CHURCH_NAME}</p>
        <p className="mt-1">
          <Link href="/privacidade" className="font-bold text-aviva underline">Política de Privacidade</Link>
          {" · "}
          Contato: <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>
        </p>
      </footer>
    </main>
  );
}
