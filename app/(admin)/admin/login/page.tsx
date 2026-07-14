import { BrandHeader } from "@/components/ui/brand-header";

import { login } from "./actions";
import { LoginForm } from "./login-form";

export default function AdminLoginPage() {
  return (
    <main className="shell shell--narrow">
      <BrandHeader compact />
      <section className="card login-card" aria-labelledby="login-title">
        <h2 id="login-title">Acesso administrativo</h2>
        <p>Entre com as credenciais autorizadas para organizar o casamento.</p>
        <LoginForm action={login} />
      </section>
    </main>
  );
}
