# Agenda Aviva

App web (PWA) da agenda da **Comunidade Cristã Aviva**: cronograma semanal, mensal e anual, eventos por ministério, perguntas e respostas nos eventos, com privacidade e LGPD desde o início.

**Stack:** Next.js 15 · Supabase (Postgres + Auth, região São Paulo) · Tailwind CSS · Vercel

---

## Protótipo

A pasta `prototipo/` tem uma versão de demonstração (uma página só, com dados de exemplo e sem banco de dados) para apresentar o app antes de publicar. Para publicar na Vercel: **Add New → Project**, importe este repositório e, em **Root Directory**, escolha `prototipo`.

## Quem pode o quê

| Papel | Vê a agenda | Pergunta | Cria/edita eventos | Responde perguntas | Ministérios e líderes |
|---|---|---|---|---|---|
| **Membro** | ✅ | ✅ | — | — | — |
| **Líder** | ✅ | ✅ | Do próprio ministério (*) | Nos eventos que pode editar | — |
| **Secretaria(o)** (uma pessoa) | ✅ | ✅ | — | — | — |
| **Admin geral** (uma pessoa) | ✅ | ✅ | Todos | Todos | ✅ |

**Mural da igreja:** os **avisos** são publicados e editados só pela **admin**. As **escalas** são adicionadas e alteradas pela **secretaria(o)** (e também pela admin). A admin nomeia a secretaria(o) no Painel do admin.

(*) Ministério com **uma** líder: ela edita todos os eventos do ministério. Ministério com **várias** líderes (ex.: Mulheres): cada uma edita só os eventos que ela criou, e o evento mostra a responsável.

As regras ficam **no próprio banco de dados** (Row Level Security). Mesmo que alguém tente burlar o app, o banco recusa.

## Mural da igreja

Aparece no topo da tela inicial, em **Todos** e no filtro **Mural da igreja** (que também mostra os cultos e eventos da igreja toda): **avisos gerais** (podem ser destacados como importantes e sumir sozinhos depois de uma data) e **escalas** do mês, como limpeza, recepção e Santa Ceia, com a próxima data destacada; **aniversariantes do mês** (só dia e mês, sem o ano); e **dízimos e ofertas**, com chave Pix, e-mail da igreja e botão para copiar a chave.

| Mural | Quem altera |
|---|---|
| Avisos | Admin, líderes e **toda a equipe da Mídia** (adicionam, editam e apagam). Os líderes da Mídia montam a equipe pelo e-mail de cadastro, no filtro **Mídia** |
| Escalas da igreja (limpeza, recepção...) | Secretaria(o) e admin |
| Escalas da Mídia (Som, Luzes, Fotos e Vídeos, Datashow, Avisos), no filtro **Mídia** da agenda (não aparecem no Mural) | Líderes da Mídia e admin |
| Aniversariantes | Secretaria(o) e admin |
| Dízimos e ofertas (Pix) | **Só a admin**, para evitar fraude; toda alteração fica no histórico |

## Privacidade (LGPD)

- Coleta só **nome e e-mail**. Senha guardada com hash pelo Supabase Auth; quem entra com Google não tem senha guardada.
- Cada pessoa só vê o próprio perfil. Os membros veem apenas o **nome** de quem pergunta nos eventos, nunca o e-mail.
- Só a admin vê a lista de cadastrados (nome e e-mail).
- Consentimento explícito no cadastro (e também para quem entra pelo Google).
- **Meus dados:** ver, corrigir o nome, baixar tudo (JSON) e **excluir a conta**, que apaga login, perfil e perguntas.
- Histórico de alterações (auditoria) visível só para a admin.
- Banco no Supabase (projeto atual em `us-east-1`, EUA; a Política de Privacidade informa a transferência internacional).

---

## Como colocar no ar

### 1. Criar o projeto no Supabase
1. Crie uma conta em [supabase.com](https://supabase.com) e um projeto novo.
   - **Region:** `South America (São Paulo)`.
   - Guarde a senha do banco num lugar seguro.
2. Vá em **SQL Editor** → **New query**, cole **todo** o conteúdo de `supabase/instalar.sql` (já junta os arquivos 0001 a 0011, em ordem) e clique em **Run**. Rode uma vez só.
   - Ou, se preferir, rode os arquivos de `supabase/migrations/` um por um, na ordem:
3. Depois, faça o mesmo com `supabase/migrations/0002_ministerios.sql`. Ele cadastra os ministérios: Jovens, Adolescentes, Mulheres, Homens, Louvor, Infantil, Mídia e **Mural da igreja** (cultos e eventos da igreja toda).
4. Rode também, nesta ordem:
   - `0003_mural.sql`: cria o Mural da igreja (avisos e escalas).
   - `0004_secretaria.sql`: cria o papel de Secretaria(o) da igreja.
   - `0005_avisos_so_admin.sql`: avisos só pela admin; escalas pela secretaria e pela admin.
   - `0006_aniversariantes_dizimos.sql`: aniversariantes do mês e dízimos e ofertas (Pix).
   - `0007_pix_2fa.sql`: alterar o Pix exige verificação em duas etapas.
   - `0008_varias_lideres.sql`: permite mais de uma líder por ministério (ex.: Mulheres).
   - `0009_midia.sql`: escalas da Mídia (Som, Luzes, Fotos e Vídeos, Datashow) e líderes da Mídia publicando avisos.
   - `0010_midia_apaga_avisos.sql`: líderes da Mídia também apagam avisos.
   - `0012_fecha_funcoes_internas.sql`: fecha funções internas para a API (segurança).
   - `0011_equipe_ministerio.sql`: equipe da Mídia (todos da equipe postam, editam e apagam avisos).

### 2. Configurar o login
Em **Authentication → Sign In / Providers**:
- **Email:** deixe ativado, com **Confirm email** ligado.
- **Google:** ative e preencha o *Client ID* e o *Client Secret*.
  - Crie as credenciais em [console.cloud.google.com](https://console.cloud.google.com) → APIs e serviços → Credenciais → *ID do cliente OAuth* (tipo "Aplicativo da Web").
  - Em *URIs de redirecionamento autorizados*, cole a *Callback URL* que o Supabase mostra (`https://SEU-PROJETO.supabase.co/auth/v1/callback`).

Em **Authentication → URL Configuration**:
- **Site URL:** o endereço do app (ex.: `https://agenda-aviva.vercel.app`).
- **Redirect URLs:** adicione `https://agenda-aviva.vercel.app/**` e `http://localhost:3000/**`.

Em **Authentication → Emails**: traduza os e-mails de confirmação e recuperação de senha para português.

Em **Authentication → Multi-Factor**: confirme que **TOTP (App Authenticator)** está ativado. Ele é usado na verificação em duas etapas, obrigatória para alterar o Pix.

Recomendado: em **Authentication → Attack Protection**, ative a proteção contra senhas vazadas e o CAPTCHA.

### 3. Publicar na Vercel
1. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e importe o repositório `agenda-aviva`.
2. Em **Environment Variables**, adicione (os valores estão em Supabase → Project Settings → API):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (o endereço final do app)
3. Clique em **Deploy**.

### 4. Virar a administradora
1. Abra o app publicado e crie sua conta.
2. No Supabase → **SQL Editor**, rode:
   ```sql
   update public.profiles set role = 'admin' where lower(email) = lower('SEU-EMAIL@exemplo.com');
   ```
   (o mesmo comando está em `supabase/tornar-admin.sql`)
   ```sql
   ```
3. Entre no app → menu → **Painel do admin** → escolha a líder de cada ministério. No Mulheres, adicione todas as líderes.

### 5. Proteger o Pix
1. No app, abra o menu → **Segurança** → **Ativar verificação em duas etapas** e escaneie o QR code com o Google Authenticator (ou similar).
2. Vá em **Mural da igreja → Dízimos e ofertas → Alterar dados do Pix**, digite o código do aplicativo e preencha a chave Pix (digitada duas vezes) e o e-mail da igreja.

### 6. Antes de divulgar
- Em `app/privacidade/page.tsx`, preencha o **CNPJ** e o **e-mail de contato** (procure por `PREENCHER`).
- Ative a verificação em duas etapas na sua conta do Supabase, da Vercel e do GitHub.
- Quando o app estiver em uso, considere o **plano Pro do Supabase** (backups diários e o projeto não pausa por inatividade).

---

## Transferir o cargo de admin
Só pode existir **um** admin (o banco garante isso). Para transferir, rode no SQL Editor:
```sql
begin;
update public.profiles set role = 'membro' where role = 'admin';
update public.profiles set role = 'admin'  where email = 'NOVO-ADMIN@exemplo.com';
commit;
```

## Rodar no computador
```bash
cp .env.example .env.local   # preencha com os dados do Supabase
npm install
npm run dev                  # http://localhost:3000
```

## Instalar no celular
Abra o site no celular:
- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.
- **Android (Chrome):** menu ⋮ → *Instalar app*.
