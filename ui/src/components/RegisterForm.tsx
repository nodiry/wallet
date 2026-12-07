import { useT } from "@/i18n";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input, Field } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { ApiError, type ErrorDetails } from "@/lib/api";

type FormKey = "username" | "email" | "password";

export function RegisterForm({ onSwitch }: { onSwitch: () => void }) {
  const t = useT();
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState<ErrorDetails>({});
  const [submitting, setSubmitting] = useState(false);

  function update(key: FormKey, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      const { [key]: _field, _: _general, ...rest } = e;
      return rest;
    });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});

    try {
      await register(form);
      // Registration sends a code; confirming it is what opens the wallet.
      void navigate("/verify-email", { replace: true });
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.details).length)
        setErrors(err.details);
      else
        setErrors({
          _: err instanceof Error ? err.message : t("Something went wrong"),
        });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Field label={t("Username")} error={errors.username}>
          {({ id, invalid, ...aria }) => (
            <Input
              id={id}
              invalid={invalid}
              value={form.username}
              onChange={(e) => update("username", e.target.value)}
              autoComplete="username"
              autoFocus
              placeholder="nodir"
              {...aria}
            />
          )}
        </Field>

        <Field label={t("Email")} error={errors.email}>
          {({ id, invalid, ...aria }) => (
            <Input
              id={id}
              invalid={invalid}
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
              {...aria}
            />
          )}
        </Field>

        <Field
          label={t("Password")}
          error={errors.password}
          hint={t("At least 8 characters.")}
        >
          {({ id, invalid, ...aria }) => (
            <Input
              id={id}
              invalid={invalid}
              type="password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              autoComplete="new-password"
              placeholder="••••••••"
              {...aria}
            />
          )}
        </Field>

        {errors._ && (
          <p
            role="alert"
            className="rounded-[10px] bg-debit/8 px-3 py-2.5 text-[13px] text-debit"
          >
            {errors._}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" loading={submitting}>
          {submitting ? t("Creating your wallet") : t("Create account")}
        </Button>
      </form>

      <p className="mt-5 text-center text-[13.5px] text-ink-soft">
        {t("Already have an account?")}{" "}
        <button type="button" onClick={onSwitch} className="font-medium text-indigo hover:underline">
          {t("Sign in")}
        </button>
      </p>
    </>
  );
}
