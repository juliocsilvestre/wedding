# Casamento Thaiany & Julio

Plataforma operacional do casamento com painel administrativo, links privados por função e exportação em PDF.

## Configuração

1. Crie um projeto no [Supabase](https://supabase.com).
2. Execute `supabase/migrations/202607140001_initial_schema.sql`.
3. Execute `supabase/seed.sql`.
4. Crie o usuário do casal no Supabase Auth.
5. Vincule o usuário em `wedding_admins` conforme instruções em `supabase/seed.sql`.
6. Copie `.env.example` para `.env.local` e preencha as chaves.
7. Execute `npm install` e `npm run dev`.

## Uso

- **Painel:** `/admin/login` — login exclusivo do casal.
- **Links privados:** gere no painel, aba Links, e compartilhe com cerimonialista, DJ e bandas.
- **PDF:** cada link privado possui botão "Baixar PDF" com o conteúdo daquele perfil.

## Scripts

```bash
npm run dev      # desenvolvimento
npm run build    # build de produção
npm test -- --run
npm run lint
```

## Publicação

Guia completo em **[docs/HOSPEDAGEM.md](docs/HOSPEDAGEM.md)**.

Resumo: **Vercel (grátis) + Supabase (grátis) + domínio opcional (~R$ 40/ano)**. Total dentro de R$ 50.

Importe o repositório na Vercel, configure as variáveis de ambiente e publique. Após o primeiro acesso, gere os links privados no painel.

## Perfis de acesso

| Perfil | O que vê |
|--------|----------|
| Casal | Tudo, incluindo financeiro |
| Cerimonialista | Cronograma, ficha operacional, cortejo, contatos |
| DJ / Bandas | Cronograma relevante, repertório e horários da atração |

Financeiro e dados bancários nunca aparecem em links privados ou PDFs operacionais.
