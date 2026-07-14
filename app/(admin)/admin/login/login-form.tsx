"use client";

import { FormEvent, useState, useTransition } from "react";

type LoginAction = (
  formData: FormData,
) => Promise<{ error?: string } | never>;

export function LoginForm({ action }: { action: LoginAction }) {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const result = await action(formData);
      setError(result.error ?? "");
    });
  }

  return (
    <>
      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={isPending}
        />

        <label htmlFor="password">Senha</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={isPending}
        />

        <button type="submit" disabled={isPending}>
          {isPending ? "Entrando…" : "Entrar"}
        </button>
      </form>

      <p className="form-error" role="status" aria-live="polite">
        {error}
      </p>
    </>
  );
}
