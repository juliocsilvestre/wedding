# Plataforma Operacional do Casamento Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Criar uma aplicação web responsiva para o casal editar o planejamento do casamento e compartilhar visualizações e PDFs privados com cerimonialista, DJ e bandas.

**Architecture:** Next.js App Router com TypeScript renderiza o painel autenticado e as páginas privadas. Supabase fornece autenticação, PostgreSQL e políticas de acesso; operações privilegiadas ficam em Server Actions e Route Handlers. Os documentos são gerados no servidor com `@react-pdf/renderer`, sempre a partir de uma projeção de dados específica para cada perfil.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, Supabase, Zod, React Hook Form, `@react-pdf/renderer`, Vitest, Testing Library e Playwright.

## Global Constraints

- O projeto atende exclusivamente ao casamento de Thaiany e Julio em 17 de outubro de 2026.
- A estrutura musical é fixa: banda da igreja, DJ da casa e duas bandas da festa.
- Somente a conta compartilhada pelo casal pode editar dados.
- Cerimonialista e fornecedores acessam links privados revogáveis, sem login.
- Financeiro e dados bancários nunca aparecem em links privados ou PDFs operacionais.
- Dados pessoais do cortejo aparecem somente para o casal e o cerimonialista.
- A interface deve priorizar celular e manter a identidade marfim, verde-oliva, azul aquarelado e dourado suave.
- Campos vazios são omitidos das páginas privadas e dos PDFs.
- Nenhuma credencial real deve ser adicionada ao repositório.

## Estrutura de arquivos

```text
app/
  (admin)/admin/
    actions.ts
    page.tsx
    login/page.tsx
  acesso/[token]/
    page.tsx
    pdf/route.ts
  api/health/route.ts
  globals.css
  layout.tsx
  page.tsx
components/
  admin/editor-form.tsx
  admin/module-editor.tsx
  public/access-view.tsx
  public/timeline.tsx
  ui/brand-header.tsx
  ui/empty-state.tsx
lib/
  access/projection.ts
  access/types.ts
  pdf/access-document.tsx
  supabase/admin.ts
  supabase/browser.ts
  supabase/server.ts
  wedding/constants.ts
  wedding/queries.ts
  wedding/schema.ts
  wedding/types.ts
public/
  brand/logo-tj.png
  brand/santa-casamento.png
supabase/
  migrations/202607140001_initial_schema.sql
  seed.sql
tests/
  access/projection.test.ts
  components/access-view.test.tsx
  components/editor-form.test.tsx
  pdf/access-document.test.tsx
  wedding/schema.test.ts
e2e/
  access.spec.ts
  admin.spec.ts
.env.example
middleware.ts
package.json
playwright.config.ts
vitest.config.ts
```

---

### Task 1: Base executável e identidade visual

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `app/layout.tsx`
- Create: `app/globals.css`
- Create: `app/page.tsx`
- Create: `app/api/health/route.ts`
- Create: `components/ui/brand-header.tsx`
- Create: `public/brand/logo-tj.png`
- Create: `public/brand/santa-casamento.png`
- Create: `.env.example`
- Test: `tests/components/brand-header.test.tsx`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`

**Interfaces:**
- Produces: `BrandHeader({ compact?: boolean }): JSX.Element`
- Produces: `GET /api/health -> { status: "ok" }`

- [ ] **Step 1: Inicializar o projeto e instalar dependências**

Run:

```bash
npm init -y
npm install next@latest react@latest react-dom@latest @supabase/ssr@latest @supabase/supabase-js@latest zod@latest react-hook-form@latest @hookform/resolvers@latest @react-pdf/renderer@latest
npm install -D typescript@latest @types/node@latest @types/react@latest @types/react-dom@latest tailwindcss@latest @tailwindcss/postcss@latest vitest@latest jsdom@latest @testing-library/react@latest @testing-library/jest-dom@latest @testing-library/user-event@latest @vitejs/plugin-react@latest playwright@latest @playwright/test@latest eslint@latest eslint-config-next@latest
```

Expected: dependências instaladas sem vulnerabilidades críticas impeditivas.

- [ ] **Step 2: Escrever o teste inicial da marca**

```tsx
// tests/components/brand-header.test.tsx
import { render, screen } from "@testing-library/react";
import { BrandHeader } from "@/components/ui/brand-header";

it("mostra o casal e a data do casamento", () => {
  render(<BrandHeader />);
  expect(screen.getByText("Thaiany & Julio")).toBeInTheDocument();
  expect(screen.getByText("17 de outubro de 2026")).toBeInTheDocument();
  expect(screen.getByAltText("Monograma T e J")).toBeInTheDocument();
});
```

- [ ] **Step 3: Configurar Vitest e confirmar a falha**

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", setupFiles: ["./vitest.setup.ts"] },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
});
```

```ts
// vitest.setup.ts
import "@testing-library/jest-dom/vitest";
```

Run: `npx vitest run tests/components/brand-header.test.tsx`

Expected: FAIL porque `BrandHeader` ainda não existe.

- [ ] **Step 4: Criar base visual e página inicial**

```tsx
// components/ui/brand-header.tsx
import Image from "next/image";

export function BrandHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={compact ? "brand brand--compact" : "brand"}>
      <Image src="/brand/logo-tj.png" alt="Monograma T e J" width={112} height={112} priority />
      <div>
        <p className="brand__eyebrow">Nosso casamento</p>
        <h1>Thaiany &amp; Julio</h1>
        <p>17 de outubro de 2026</p>
      </div>
    </header>
  );
}
```

```tsx
// app/page.tsx
import { BrandHeader } from "@/components/ui/brand-header";

export default function HomePage() {
  return (
    <main className="shell">
      <BrandHeader />
      <section className="card">
        <h2>Organização do casamento</h2>
        <p>Use o link privado recebido para consultar as informações do evento.</p>
      </section>
    </main>
  );
}
```

Copiar as imagens fornecidas para `public/brand/logo-tj.png` e `public/brand/santa-casamento.png`. Criar `app/layout.tsx`, `app/globals.css`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs` e scripts `dev`, `build`, `lint`, `test` e `test:e2e` no `package.json`. Definir em `app/globals.css` as variáveis `--ivory: #f8f1e5`, `--olive: #747b57`, `--watercolor-blue: #9fc8d9`, `--soft-gold: #c8a75d` e `--ink: #34352f`.

- [ ] **Step 5: Criar health check e variáveis documentadas**

```ts
// app/api/health/route.ts
export function GET() {
  return Response.json({ status: "ok" });
}
```

```dotenv
# .env.example
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- [ ] **Step 6: Verificar a base**

Run: `npm test -- --run && npm run build`

Expected: teste da marca PASS e build concluído.

- [ ] **Step 7: Commit**

```bash
git init
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs app components public .env.example vitest.config.ts vitest.setup.ts tests
git commit -m "feat: establish wedding application foundation"
```

---

### Task 2: Modelo de dados, validação e banco

**Files:**
- Create: `lib/wedding/types.ts`
- Create: `lib/wedding/schema.ts`
- Create: `lib/wedding/constants.ts`
- Create: `supabase/migrations/202607140001_initial_schema.sql`
- Create: `supabase/seed.sql`
- Test: `tests/wedding/schema.test.ts`

**Interfaces:**
- Produces: `WeddingContent`, `TimelineItem`, `MusicItem`, `CeremonialProfile`, `VendorKey`
- Produces: `weddingContentSchema.parse(input): WeddingContent`
- Produces: tabelas `weddings`, `wedding_content`, `access_links`

- [ ] **Step 1: Escrever testes de validação**

```ts
// tests/wedding/schema.test.ts
import { weddingContentSchema } from "@/lib/wedding/schema";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

it("aceita a estrutura inicial do casamento", () => {
  expect(weddingContentSchema.parse(EMPTY_WEDDING_CONTENT).couple.names).toBe("Thaiany & Julio");
});

it("rejeita cronograma com término anterior ao início", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.timeline.push({
    id: "entrada",
    title: "Entrada",
    date: "2026-10-17",
    startsAt: "20:00",
    endsAt: "19:00",
    location: "Ballroom",
    responsible: "Cerimonial",
    description: "",
    notes: "",
    audience: ["ceremonial", "dj", "band1", "band2"],
  });
  expect(() => weddingContentSchema.parse(input)).toThrow("Horário final");
});

it("rejeita link musical inválido", () => {
  const input = structuredClone(EMPTY_WEDDING_CONTENT);
  input.vendors.dj.music.push({
    id: "m1",
    moment: "Entrada",
    title: "Música",
    artist: "Artista",
    url: "sem-url",
    notes: "",
    required: true,
  });
  expect(() => weddingContentSchema.parse(input)).toThrow();
});
```

- [ ] **Step 2: Rodar os testes e confirmar a falha**

Run: `npx vitest run tests/wedding/schema.test.ts`

Expected: FAIL porque os módulos de domínio não existem.

- [ ] **Step 3: Criar tipos focados por domínio**

```ts
// lib/wedding/types.ts
export type VendorKey = "churchBand" | "dj" | "band1" | "band2";
export type AccessRole = "ceremonial" | VendorKey;

export type TimelineItem = {
  id: string;
  title: string;
  date: string;
  startsAt: string;
  endsAt: string;
  location: string;
  responsible: string;
  description: string;
  notes: string;
  audience: AccessRole[];
};

export type MusicItem = {
  id: string;
  moment: string;
  title: string;
  artist: string;
  url: string;
  notes: string;
  required: boolean;
};

export type VendorPlan = {
  name: string;
  contactName: string;
  contactPhone: string;
  schedule: TimelineItem[];
  music: MusicItem[];
  forbiddenSongs: string[];
  instructions: string;
};

export type CeremonialProfile = {
  communication: { emails: string[]; phones: string[] };
  locations: string;
  familyNotes: string;
  procession: Array<{ id: string; group: string; name: string; age: string; guardian: string; phone: string; email: string; relationship: string; signsAtAltar: boolean }>;
  technicalSheet: string;
  services: string;
  preCeremony: Record<string, string | boolean>;
  ceremony: Record<string, string | boolean>;
  reception: Record<string, string | boolean>;
  party: Record<string, string | boolean>;
  protocolPhotos: string[];
  notes: string;
};

export type WeddingContent = {
  couple: { names: string; weddingDate: string; church: string; reception: string };
  timeline: TimelineItem[];
  church: { music: MusicItem[]; notes: string };
  vendors: Record<VendorKey, VendorPlan>;
  ceremonial: CeremonialProfile;
  contacts: Array<{ id: string; role: string; name: string; phone: string; email: string; visibleTo: AccessRole[] }>;
  finance: { suppliers: Array<{ id: string; name: string; total: number; paid: number; dueDate: string }>; bankNotes: string };
};
```

- [ ] **Step 4: Implementar Zod schemas e conteúdo inicial**

Criar schemas correspondentes aos tipos acima. Refinar `TimelineItem` comparando `startsAt` e `endsAt` quando ambos existirem, com a mensagem `Horário final deve ser posterior ao inicial`. Aceitar `url` vazia ou URL válida. Criar `EMPTY_WEDDING_CONTENT` com os nomes, data e locais já conhecidos, arrays vazios, os quatro fornecedores fixos e os campos financeiros zerados.

- [ ] **Step 5: Criar migração com políticas**

```sql
-- supabase/migrations/202607140001_initial_schema.sql
create extension if not exists pgcrypto;

create table public.weddings (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  event_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.wedding_content (
  wedding_id uuid primary key references public.weddings(id) on delete cascade,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

create table public.access_links (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings(id) on delete cascade,
  role text not null check (role in ('ceremonial', 'churchBand', 'dj', 'band1', 'band2')),
  token_hash text unique not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.weddings enable row level security;
alter table public.wedding_content enable row level security;
alter table public.access_links enable row level security;

create policy "authenticated admin reads weddings" on public.weddings for select to authenticated using (true);
create policy "authenticated admin updates weddings" on public.weddings for update to authenticated using (true) with check (true);
create policy "authenticated admin reads content" on public.wedding_content for select to authenticated using (true);
create policy "authenticated admin updates content" on public.wedding_content for update to authenticated using (true) with check (true);
create policy "authenticated admin manages links" on public.access_links for all to authenticated using (true) with check (true);
```

O acesso por token não consultará as tabelas diretamente pelo navegador; será resolvido no servidor com a service role, seguido da projeção por perfil.

- [ ] **Step 6: Criar seed inicial**

Inserir o casamento com slug `thaiany-julio`, data `2026-10-17` e o JSON validado equivalente a `EMPTY_WEDDING_CONTENT`.

- [ ] **Step 7: Verificar e commitar**

Run: `npx vitest run tests/wedding/schema.test.ts && npm run build`

Expected: todos os testes PASS e tipos válidos.

```bash
git add lib/wedding supabase tests/wedding
git commit -m "feat: define wedding domain and persistence schema"
```

---

### Task 3: Supabase, autenticação e proteção administrativa

**Files:**
- Create: `lib/supabase/browser.ts`
- Create: `lib/supabase/server.ts`
- Create: `lib/supabase/admin.ts`
- Create: `middleware.ts`
- Create: `app/(admin)/admin/login/page.tsx`
- Create: `app/(admin)/admin/login/actions.ts`
- Create: `app/(admin)/admin/actions.ts`
- Test: `tests/admin/auth-actions.test.ts`

**Interfaces:**
- Produces: `createBrowserClient()`
- Produces: `createServerClient()`
- Produces: `createAdminClient()`
- Produces: `login(formData): Promise<{ error?: string }>`
- Produces: `logout(): Promise<void>`

- [ ] **Step 1: Escrever teste da validação de login**

```ts
// tests/admin/auth-actions.test.ts
import { loginInputSchema } from "@/app/(admin)/admin/login/actions";

it("exige e-mail válido e senha", () => {
  expect(loginInputSchema.safeParse({ email: "x", password: "" }).success).toBe(false);
  expect(loginInputSchema.safeParse({ email: "casal@example.com", password: "segura" }).success).toBe(true);
});
```

- [ ] **Step 2: Rodar e confirmar falha**

Run: `npx vitest run tests/admin/auth-actions.test.ts`

Expected: FAIL porque as actions não existem.

- [ ] **Step 3: Implementar clientes Supabase**

Usar `createBrowserClient` de `@supabase/ssr` no navegador e `createServerClient` com `cookies()` no servidor. `createAdminClient` deve usar `SUPABASE_SERVICE_ROLE_KEY`, configurar `persistSession: false` e nunca ser importado em Client Components.

- [ ] **Step 4: Implementar login, logout e middleware**

```ts
// app/(admin)/admin/login/actions.ts
"use server";
import { z } from "zod";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const loginInputSchema = z.object({
  email: z.string().email("Informe um e-mail válido"),
  password: z.string().min(1, "Informe a senha"),
});

export async function login(formData: FormData) {
  const parsed = loginInputSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "E-mail ou senha inválidos" };
  redirect("/admin");
}
```

O middleware deve atualizar cookies de sessão e redirecionar `/admin` para `/admin/login` quando não houver usuário, exceto a própria rota de login.

- [ ] **Step 5: Criar formulário de login acessível**

Criar campos rotulados `E-mail` e `Senha`, botão `Entrar`, estado de envio e região `aria-live` para erros. Usar a logo em versão compacta.

- [ ] **Step 6: Verificar e commitar**

Run: `npx vitest run tests/admin/auth-actions.test.ts && npm run build`

Expected: PASS e build sem importação da service role no cliente.

```bash
git add lib/supabase middleware.ts "app/(admin)" tests/admin
git commit -m "feat: protect wedding administration with Supabase auth"
```

---

### Task 4: Consultas e edição administrativa

**Files:**
- Create: `lib/wedding/queries.ts`
- Create: `app/(admin)/admin/page.tsx`
- Modify: `app/(admin)/admin/actions.ts`
- Create: `components/admin/editor-form.tsx`
- Create: `components/admin/module-editor.tsx`
- Test: `tests/components/editor-form.test.tsx`

**Interfaces:**
- Produces: `getWeddingContent(): Promise<WeddingContent>`
- Produces: `saveWeddingContent(input: unknown): Promise<{ ok: true } | { ok: false; error: string }>`
- Produces: `EditorForm({ initialContent: WeddingContent })`

- [ ] **Step 1: Escrever teste de edição e preservação em erro**

```tsx
// tests/components/editor-form.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EditorForm } from "@/components/admin/editor-form";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

it("mantém o valor digitado quando o salvamento falha", async () => {
  const user = userEvent.setup();
  render(<EditorForm initialContent={EMPTY_WEDDING_CONTENT} saveAction={async () => ({ ok: false, error: "Falha ao salvar" })} />);
  const field = screen.getByLabelText("Observações da igreja");
  await user.type(field, "Confirmar microfones");
  await user.click(screen.getByRole("button", { name: "Salvar alterações" }));
  expect(field).toHaveValue("Confirmar microfones");
  expect(await screen.findByText("Falha ao salvar")).toBeInTheDocument();
});
```

- [ ] **Step 2: Rodar e confirmar falha**

Run: `npx vitest run tests/components/editor-form.test.tsx`

Expected: FAIL porque o editor não existe.

- [ ] **Step 3: Implementar queries e Server Action**

`getWeddingContent` deve buscar `wedding_content` pelo slug `thaiany-julio` e validar com `weddingContentSchema`. `saveWeddingContent` deve exigir usuário autenticado, validar a entrada, atualizar o JSON e chamar `revalidatePath("/admin")` e `revalidatePath("/acesso/[token]", "page")`.

- [ ] **Step 4: Implementar o painel e editores**

Criar navegação em abas para `Resumo`, `Cronograma`, `Igreja`, `DJ`, `Banda 1`, `Banda 2`, `Cerimonial`, `Contatos` e `Financeiro`. Cada editor deve usar campos repetíveis com botões explícitos de adicionar/remover, mostrar pendências e enviar o documento completo validado à Server Action.

O resumo deve calcular:

```ts
const progress = {
  timeline: content.timeline.length,
  churchSongs: content.church.music.length,
  djSongs: content.vendors.dj.music.length,
  band1Songs: content.vendors.band1.music.length,
  band2Songs: content.vendors.band2.music.length,
};
```

- [ ] **Step 5: Verificar e commitar**

Run: `npx vitest run tests/components/editor-form.test.tsx tests/wedding/schema.test.ts && npm run build`

Expected: PASS e painel compilado.

```bash
git add lib/wedding/queries.ts "app/(admin)/admin" components/admin tests/components/editor-form.test.tsx
git commit -m "feat: add administrative wedding editors"
```

---

### Task 5: Links revogáveis e projeções privadas

**Files:**
- Create: `lib/access/types.ts`
- Create: `lib/access/projection.ts`
- Create: `app/(admin)/admin/link-actions.ts`
- Create: `app/acesso/[token]/page.tsx`
- Create: `components/public/access-view.tsx`
- Create: `components/public/timeline.tsx`
- Create: `components/ui/empty-state.tsx`
- Test: `tests/access/projection.test.ts`
- Test: `tests/components/access-view.test.tsx`

**Interfaces:**
- Produces: `projectContent(content: WeddingContent, role: AccessRole): AccessProjection`
- Produces: `resolveAccessToken(token: string): Promise<{ role: AccessRole; content: WeddingContent } | null>`
- Produces: `createAccessLink(role: AccessRole): Promise<{ url: string }>`
- Produces: `revokeAccessLink(id: string): Promise<void>`

- [ ] **Step 1: Escrever testes de isolamento**

```ts
// tests/access/projection.test.ts
import { projectContent } from "@/lib/access/projection";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

it("nunca projeta financeiro", () => {
  const projection = projectContent(EMPTY_WEDDING_CONTENT, "ceremonial");
  expect(projection).not.toHaveProperty("finance");
});

it("DJ não recebe ficha ou agenda de outra banda", () => {
  const projection = projectContent(EMPTY_WEDDING_CONTENT, "dj");
  expect(projection).not.toHaveProperty("ceremonial");
  expect(projection.vendor?.key).toBe("dj");
});

it("cerimonial recebe ficha e cronograma completo", () => {
  const projection = projectContent(EMPTY_WEDDING_CONTENT, "ceremonial");
  expect(projection.ceremonial).toBeDefined();
  expect(projection.vendor).toBeUndefined();
});
```

- [ ] **Step 2: Rodar e confirmar falha**

Run: `npx vitest run tests/access/projection.test.ts`

Expected: FAIL porque a projeção não existe.

- [ ] **Step 3: Implementar projeções por perfil**

Definir `AccessProjection` apenas com `couple`, `timeline`, `church`, `contacts`, `vendor?`, `ceremonial?` e `role`. Filtrar `timeline` por `audience.includes(role)` para fornecedores; cerimonial recebe todo o cronograma. Filtrar contatos por `visibleTo`. O retorno não deve possuir chave `finance`.

- [ ] **Step 4: Implementar tokens privados**

Gerar token com `randomBytes(32).toString("base64url")`, salvar apenas `sha256(token)` em `access_links` e retornar a URL com o token original. Ao resolver, aplicar o mesmo hash, rejeitar `revoked_at` preenchido e projetar o conteúdo no servidor.

- [ ] **Step 5: Criar página privada**

`app/acesso/[token]/page.tsx` deve usar `notFound()` para token inválido ou revogado. `AccessView` renderiza cabeçalho, cronograma, repertório, instruções, contatos permitidos e botão `Baixar PDF`, omitindo valores vazios.

- [ ] **Step 6: Verificar e commitar**

Run: `npx vitest run tests/access/projection.test.ts tests/components/access-view.test.tsx && npm run build`

Expected: PASS, sem financeiro no HTML das visualizações.

```bash
git add lib/access "app/acesso" "app/(admin)/admin/link-actions.ts" components/public components/ui/empty-state.tsx tests/access tests/components/access-view.test.tsx
git commit -m "feat: add isolated private supplier views"
```

---

### Task 6: Central do Cerimonial

**Files:**
- Modify: `components/admin/module-editor.tsx`
- Create: `components/admin/ceremonial-editor.tsx`
- Create: `components/public/ceremonial-view.tsx`
- Test: `tests/components/ceremonial-editor.test.tsx`

**Interfaces:**
- Produces: `CeremonialEditor({ value, onChange })`
- Produces: `CeremonialView({ profile, timeline, contacts })`

- [ ] **Step 1: Escrever teste dos blocos e pendências**

```tsx
// tests/components/ceremonial-editor.test.tsx
import { render, screen } from "@testing-library/react";
import { CeremonialEditor } from "@/components/admin/ceremonial-editor";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

it("organiza a ficha e informa perguntas pendentes", () => {
  render(<CeremonialEditor value={EMPTY_WEDDING_CONTENT.ceremonial} onChange={() => {}} />);
  expect(screen.getByRole("heading", { name: "Cortejo e família" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Fotos protocolares" })).toBeInTheDocument();
  expect(screen.getByText(/itens pendentes/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Rodar e confirmar falha**

Run: `npx vitest run tests/components/ceremonial-editor.test.tsx`

Expected: FAIL porque o editor não existe.

- [ ] **Step 3: Implementar editor estruturado**

Criar seções expansíveis para comunicação, locais, família, cortejo, ficha técnica, pré-cerimônia, cerimônia, recepção, festa, música, fotos e padrinhos. Linhas do cortejo devem permitir nome, idade, responsável, telefone, e-mail, parentesco e `Assina no altar`. O contador de pendências deve considerar strings vazias nas perguntas exibidas e não exigir campos condicionais ocultos.

- [ ] **Step 4: Implementar visualização operacional**

Renderizar apenas respostas preenchidas, destacar cronograma do dia e agrupar padrinhos na ordem cadastrada. Dados pessoais aparecem somente porque essa visualização será usada exclusivamente na projeção `ceremonial`.

- [ ] **Step 5: Verificar e commitar**

Run: `npx vitest run tests/components/ceremonial-editor.test.tsx tests/access/projection.test.ts && npm run build`

Expected: PASS e Central disponível no painel e link cerimonial.

```bash
git add components/admin components/public tests/components/ceremonial-editor.test.tsx
git commit -m "feat: add ceremonial operations center"
```

---

### Task 7: PDFs específicos por perfil

**Files:**
- Create: `lib/pdf/access-document.tsx`
- Create: `app/acesso/[token]/pdf/route.ts`
- Test: `tests/pdf/access-document.test.tsx`

**Interfaces:**
- Produces: `AccessDocument({ projection, generatedAt }): ReactElement`
- Produces: `GET /acesso/[token]/pdf -> application/pdf`

- [ ] **Step 1: Escrever teste de conteúdo seguro**

```tsx
// tests/pdf/access-document.test.tsx
import { renderToBuffer } from "@react-pdf/renderer";
import { AccessDocument } from "@/lib/pdf/access-document";
import { projectContent } from "@/lib/access/projection";
import { EMPTY_WEDDING_CONTENT } from "@/lib/wedding/constants";

it("gera PDF do DJ sem financeiro nem ficha do cortejo", async () => {
  const projection = projectContent(EMPTY_WEDDING_CONTENT, "dj");
  const buffer = await renderToBuffer(<AccessDocument projection={projection} generatedAt={new Date("2026-07-14T22:00:00Z")} />);
  expect(buffer.byteLength).toBeGreaterThan(500);
  expect(projection).not.toHaveProperty("finance");
  expect(projection).not.toHaveProperty("ceremonial");
});
```

- [ ] **Step 2: Rodar e confirmar falha**

Run: `npx vitest run tests/pdf/access-document.test.tsx`

Expected: FAIL porque o documento não existe.

- [ ] **Step 3: Implementar documento**

Criar capa com logo, `Thaiany & Julio`, `17 de outubro de 2026`, perfil e data de geração. Criar seções de cronograma, horários específicos, repertório, instruções e contatos. Para `ceremonial`, incluir ficha, cortejo, fotos protocolares e pendências. Usar cores da identidade visual e omitir campos vazios.

- [ ] **Step 4: Implementar rota protegida pelo token**

Resolver o token com a mesma função da página, retornar `404` para token inválido e responder:

```ts
return new Response(buffer, {
  headers: {
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename="${filename}.pdf"`,
    "Cache-Control": "private, no-store",
  },
});
```

- [ ] **Step 5: Verificar e commitar**

Run: `npx vitest run tests/pdf/access-document.test.tsx tests/access/projection.test.ts && npm run build`

Expected: PASS e rota compila no runtime Node.js.

```bash
git add lib/pdf "app/acesso/[token]/pdf" tests/pdf
git commit -m "feat: export role-specific wedding PDFs"
```

---

### Task 8: Testes de jornada, acessibilidade e publicação

**Files:**
- Create: `playwright.config.ts`
- Create: `e2e/admin.spec.ts`
- Create: `e2e/access.spec.ts`
- Create: `README.md`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: login, painel, links privados, projeções e PDFs das tarefas anteriores.
- Produces: jornadas verificadas e instruções reproduzíveis de configuração.

- [ ] **Step 1: Configurar Playwright**

```ts
// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://127.0.0.1:3000", trace: "on-first-retry" },
  webServer: { command: "npm run dev", url: "http://127.0.0.1:3000", reuseExistingServer: true },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["iPhone 13"] } },
  ],
});
```

- [ ] **Step 2: Escrever jornadas críticas**

`e2e/admin.spec.ts` deve autenticar com credenciais de teste, editar uma observação da igreja, salvar, recarregar e confirmar persistência. `e2e/access.spec.ts` deve abrir tokens de DJ, banda e cerimonial; confirmar isolamento do conteúdo; baixar o PDF; revogar um link no painel e confirmar `404`.

- [ ] **Step 3: Completar acessibilidade e responsividade**

Garantir foco visível, labels em todos os campos, contraste AA, alvos de toque mínimos de 44px, navegação por teclado e tabelas convertidas em cartões no celular.

- [ ] **Step 4: Documentar configuração**

O `README.md` deve conter:

```markdown
## Configuração
1. Crie um projeto Supabase.
2. Execute `supabase/migrations/202607140001_initial_schema.sql`.
3. Execute `supabase/seed.sql`.
4. Crie o único usuário do casal no Supabase Auth.
5. Copie `.env.example` para `.env.local` e preencha as chaves.
6. Execute `npm install` e `npm run dev`.

## Publicação
Importe o repositório na Vercel, configure as quatro variáveis de ambiente e publique. Depois do primeiro acesso, gere os links privados no painel.
```

- [ ] **Step 5: Rodar verificação completa**

Run:

```bash
npm run lint
npm test -- --run
npm run build
npx playwright test
```

Expected: lint sem erros, testes unitários PASS, build concluído e jornadas desktop/mobile PASS.

- [ ] **Step 6: Verificar ausência de segredos**

Run: `git status --short && git diff --check`

Expected: `.env.local` ausente do status e nenhuma falha de whitespace.

- [ ] **Step 7: Commit**

```bash
git add playwright.config.ts e2e README.md app/globals.css
git commit -m "test: verify wedding planning journeys"
```

## Verificação final da especificação

- Login único e edição administrativa: Tasks 3 e 4.
- Links privados revogáveis e isolamento: Task 5.
- Igreja, festa, DJ e bandas fixas: Tasks 2 e 4.
- Central do Cerimonial e dados pessoais protegidos: Task 6.
- PDFs específicos e sem financeiro: Task 7.
- Identidade visual e imagens fornecidas: Task 1.
- Celular, acessibilidade, testes e publicação gratuita: Task 8.

