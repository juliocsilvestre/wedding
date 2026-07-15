import { BrandHeader } from "@/components/ui/brand-header";
import { PageShell } from "@/components/ui/page-shell";

import { login } from "./actions";
import { LoginForm } from "./login-form";

export default function AdminLoginPage() {
  return (
    <PageShell width="narrow" className="page--login">
      <BrandHeader compact centered eyebrow="Área reservada" subtitle="Acesso do casal" />
      <section className="card login-card" aria-labelledby="login-title">
        <h2 id="login-title">Entrar</h2>
        <p>Use o e-mail e a senha configurados para organizar o casamento.</p>
        <LoginForm action={login} />
      </section>
    </PageShell>
  );
}
