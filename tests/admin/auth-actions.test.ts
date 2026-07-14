const dependencies = vi.hoisted(() => ({
  createServerClient: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createServerClient: dependencies.createServerClient,
}));

vi.mock("next/navigation", () => ({
  redirect: dependencies.redirect,
}));

import { loginInputSchema } from "@/app/(admin)/admin/login/actions";
import { login } from "@/app/(admin)/admin/login/actions";

function validLoginFormData() {
  const formData = new FormData();
  formData.set("email", "casal@example.com");
  formData.set("password", "segura");
  return formData;
}

function createSupabaseDouble(membership: { user_id: string } | null) {
  const maybeSingle = vi.fn().mockResolvedValue({
    data: membership,
    error: null,
  });
  const eq = vi.fn(() => ({ maybeSingle }));
  const select = vi.fn(() => ({ eq }));
  const from = vi.fn(() => ({ select }));
  const signOut = vi.fn().mockResolvedValue({ error: null });
  const signInWithPassword = vi.fn().mockResolvedValue({
    data: {
      user: {
        id: "user-1",
      },
      session: null,
      weakPassword: null,
    },
    error: null,
  });

  return {
    client: {
      auth: {
        signInWithPassword,
        signOut,
      },
      from,
    },
    from,
    signOut,
  };
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("loginInputSchema", () => {
  it("exige e-mail válido e senha", () => {
    expect(
      loginInputSchema.safeParse({ email: "x", password: "" }).success,
    ).toBe(false);
    expect(
      loginInputSchema.safeParse({
        email: "casal@example.com",
        password: "segura",
      }).success,
    ).toBe(true);
  });
});

describe("login", () => {
  it("encerra a sessão autenticada sem vínculo administrativo", async () => {
    const supabase = createSupabaseDouble(null);
    dependencies.createServerClient.mockResolvedValue(supabase.client);

    const result = await login(validLoginFormData());

    expect(result).toEqual({
      error: "Acesso administrativo não autorizado",
    });
    expect(supabase.from).toHaveBeenCalledWith("wedding_admins");
    expect(supabase.signOut).toHaveBeenCalledOnce();
    expect(dependencies.redirect).not.toHaveBeenCalled();
  });

  it("redireciona usuário com vínculo administrativo", async () => {
    const supabase = createSupabaseDouble({ user_id: "user-1" });
    dependencies.createServerClient.mockResolvedValue(supabase.client);

    await login(validLoginFormData());

    expect(supabase.from).toHaveBeenCalledWith("wedding_admins");
    expect(supabase.signOut).not.toHaveBeenCalled();
    expect(dependencies.redirect).toHaveBeenCalledOnce();
    expect(dependencies.redirect).toHaveBeenCalledWith("/admin");
  });
});
