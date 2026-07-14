const dependencies = vi.hoisted(() => ({
  createServerClient: vi.fn(),
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: dependencies.createServerClient,
}));

import { NextRequest } from "next/server";

import { proxy } from "@/proxy";

type User = { id: string } | null;

function configureSupabase({
  user,
  membership,
}: {
  user: User;
  membership: { user_id: string } | null;
}) {
  const maybeSingle = vi.fn().mockResolvedValue({
    data: membership,
    error: null,
  });
  const eq = vi.fn(() => ({ maybeSingle }));
  const select = vi.fn(() => ({ eq }));
  const from = vi.fn(() => ({ select }));
  const getUser = vi.fn().mockResolvedValue({ data: { user }, error: null });
  const signOut = vi.fn().mockResolvedValue({ error: null });

  dependencies.createServerClient.mockImplementation(
    (
      _url: string,
      _key: string,
      options: {
        cookies: {
          setAll: (
            cookies: Array<{
              name: string;
              value: string;
              options: { httpOnly: boolean; path: string };
            }>,
          ) => void;
        };
      },
    ) => {
      options.cookies.setAll([
        {
          name: "sb-session",
          value: "renovada",
          options: { httpOnly: true, path: "/" },
        },
      ]);

      return {
        auth: {
          getUser,
          signOut,
        },
        from,
      };
    },
  );

  return { from, signOut };
}

function request(pathname: string) {
  return new NextRequest(`https://casamento.example.com${pathname}`);
}

function redirectedPath(response: Response) {
  const location = response.headers.get("location");
  return location ? new URL(location).pathname : null;
}

beforeEach(() => {
  vi.clearAllMocks();
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://project.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-key";
});

describe("proxy administrativo", () => {
  it("libera a rota de login sem usuário", async () => {
    configureSupabase({ user: null, membership: null });

    const response = await proxy(request("/admin/login"));

    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
  });

  it("redireciona usuário ausente e preserva cookies da resposta", async () => {
    configureSupabase({ user: null, membership: null });

    const response = await proxy(request("/admin"));

    expect(response.status).toBe(307);
    expect(redirectedPath(response)).toBe("/admin/login");
    expect(response.cookies.get("sb-session")?.value).toBe("renovada");
  });

  it("redireciona usuário sem vínculo e preserva cookies da resposta", async () => {
    const supabase = configureSupabase({
      user: { id: "user-1" },
      membership: null,
    });

    const response = await proxy(request("/admin"));

    expect(response.status).toBe(307);
    expect(redirectedPath(response)).toBe("/admin/login");
    expect(response.cookies.get("sb-session")?.value).toBe("renovada");
    expect(supabase.signOut).toHaveBeenCalledOnce();
  });

  it("permite a rota administrativa para usuário vinculado", async () => {
    const supabase = configureSupabase({
      user: { id: "user-1" },
      membership: { user_id: "user-1" },
    });

    const response = await proxy(request("/admin"));

    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
    expect(supabase.from).toHaveBeenCalledWith("wedding_admins");
  });
});
