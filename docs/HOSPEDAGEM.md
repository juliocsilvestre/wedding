# Publicar o site do casamento

Guia rápido para colocar no ar com visual profissional, dentro de ~**R$ 50**.

## Quanto custa

| Item | Custo | Observação |
|------|-------|------------|
| **Vercel** (site Next.js) | **R$ 0** | Plano gratuito, ideal para este projeto |
| **Supabase** (banco + login) | **R$ 0** | Plano gratuito cobre o casamento com folga |
| **Domínio `.com.br`** | **~R$ 40/ano** | Ex.: `thaianyjulio.com.br` no [Registro.br](https://registro.br) |

**Total realista:** R$ 0 agora + ~R$ 40 se quiser um endereço bonito. Bem dentro dos R$ 50.

Sem domínio, o site funciona em algo como `casamento.vercel.app` — já fica apresentável.

---

## Passo a passo

### 1. Supabase (dados e login)

1. Crie um projeto em [supabase.com](https://supabase.com)
2. No SQL Editor, rode:
   - `supabase/migrations/202607140001_initial_schema.sql`
   - `supabase/seed.sql`
3. Em **Authentication → Users**, crie o usuário do casal
4. Insira o `user_id` em `wedding_admins` (instruções no `seed.sql`)
5. Copie URL e chaves para o `.env.local`

### 2. Vercel (site online)

1. Faça push do repositório para o GitHub
2. Acesse [vercel.com](https://vercel.com) → **Add New Project**
3. Importe o repositório `wedding`
4. Configure as variáveis de ambiente (Settings → Environment Variables):

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_SITE_URL=https://seu-projeto.vercel.app
```

> **Importante:** `NEXT_PUBLIC_SITE_URL` deve ser a URL pública final (com `https://`). Os links privados da aba **Links** usam esse endereço. Sem ela, a Vercel usa o domínio `.vercel.app` automaticamente, mas com domínio próprio você precisa atualizar essa variável.

5. Deploy → em ~2 minutos o site está no ar
6. Acesse `https://seu-projeto.vercel.app/admin/login` e faça login
7. Na aba **Links**, gere um link por função (DJ, bandas, cerimonial) e copie para enviar no WhatsApp

### 3. Domínio (opcional, ~R$ 40)

1. Registre no Registro.br (ex.: `thaianyjulio.com.br`)
2. Na Vercel: **Project → Settings → Domains** → adicione o domínio
3. Siga as instruções de DNS (geralmente um registro CNAME)
4. Atualize `NEXT_PUBLIC_SITE_URL` com o domínio final

---

## O que compartilhar com a equipe

| Quem | Link |
|------|------|
| Casal | `/admin/login` |
| DJ, bandas, cerimonial | Link privado gerado na aba **Links** do painel |

Cada link mostra só o que aquela pessoa precisa ver, com opção de **Baixar PDF**.

---

## Dica

Preencha bem o conteúdo antes de enviar os links. O visual já está pensado para parecer um briefing de casamento — não uma planilha improvisada.

Se quiser ajuda na configuração do Supabase ou do deploy, é só pedir.
