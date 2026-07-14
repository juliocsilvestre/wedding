import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const migration = readFileSync(
  resolve(
    process.cwd(),
    "supabase/migrations/202607140001_initial_schema.sql",
  ),
  "utf8",
);

it("protege todas as policies operacionais com is_admin()", () => {
  const policies = migration
    .match(/create policy[\s\S]*?;/gi)
    ?.filter((policy) =>
      /on public\.(weddings|wedding_content|access_links)\b/i.test(policy),
    );

  expect(policies).toHaveLength(5);
  expect(policies?.every((policy) => /public\.is_admin\(\)/i.test(policy))).toBe(
    true,
  );
  expect(migration).not.toMatch(/\busing\s*\(\s*true\s*\)/i);
});

it("define vínculo administrativo seguro e visível apenas ao próprio usuário", () => {
  expect(migration).toMatch(
    /create table public\.wedding_admins[\s\S]*references auth\.users/i,
  );
  expect(migration).toMatch(
    /create or replace function public\.is_admin\(\)[\s\S]*security definer[\s\S]*set search_path = ''/i,
  );
  expect(migration).toMatch(
    /on public\.wedding_admins[\s\S]*using\s*\(\s*user_id\s*=\s*\(select auth\.uid\(\)\)\s*\)/i,
  );
});
