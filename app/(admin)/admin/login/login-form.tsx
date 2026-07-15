"use client";

import { FormEvent, useState, useTransition } from "react";

import { Field, Input } from "@/components/ui/field";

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
        <Field label="E-mail" htmlFor="email">
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={isPending}
          />
        </Field>

        <Field label="Senha" htmlFor="password">
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            disabled={isPending}
          />
        </Field>

        <button type="submit" disabled={isPending}>
          {isPending ? "Entrando…" : "Entrar"}
        </button>
      </form>

      {error && (
        <p className="form-message form-message--error" role="status" aria-live="polite">
          {error}
        </p>
      )}
    </>
  );
}
