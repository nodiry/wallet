import { useT } from "@/i18n";
import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { MailCheck } from "lucide-react";
import AuthShell from "@/components/AuthShell";
import { Button } from "@/components/ui/button";
import { OtpField } from "@/components/ui/otp-input";
import { useAuth } from "@/context/AuthContext";
import { authApi } from "@/lib/api";

const RESEND_COOLDOWN_SECONDS = 30;

/**
 * The step between creating an account and reaching the wallet.
 *
 * Registration sends one email — this code. Confirming it is what triggers the
 * "your wallet is ready" note, so nobody gets two emails seconds apart and no
 * mail goes to an address that hasn't been proven.
 */
export default function VerifyEmail() {
  const t = useT();
  const { user, refresh } = useAuth();
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);

  // A visible countdown beats a button that silently does nothing when the
  // provider rate-limits a second send.
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  // Nothing to verify if they arrived here signed out, or already verified.
  if (!user) return <Navigate to="/login" replace />;
  if (user.emailVerified) return <Navigate to="/" replace />;

  async function confirm(value?: string) {
    const submitted = value ?? code;
    if (submitted.length !== 6) return;

    setBusy(true);
    setError(null);
    try {
      await authApi.confirmEmailVerification(submitted);
      await refresh();
      toast.success(t("Email confirmed. Your wallet is ready."));
      void navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : t("Something went wrong"));
      setCode("");
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    setBusy(true);
    setError(null);
    try {
      await authApi.requestEmailVerification();
      setCooldown(RESEND_COOLDOWN_SECONDS);
      toast.success(t("New code sent."));
    } catch (err) {
      setError(err instanceof Error ? err.message : t("Something went wrong"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title={t("Confirm your email")}
      subtitle={t("We sent a 6-digit code to {email}. Entering it finishes setting up your wallet.", { email: user.email })}
    >
      <div className="space-y-5">
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-wash">
            <MailCheck className="h-5 w-5 text-indigo" aria-hidden="true" />
          </div>
        </div>

        <div className="flex justify-center">
          <OtpField
            value={code}
            onChange={setCode}
            onComplete={confirm}
            disabled={busy}
            autoFocus
          />
        </div>

        {error && (
          <p role="alert" className="text-center text-[12.5px] text-debit">
            {error}
          </p>
        )}

        <Button
          size="lg"
          className="w-full"
          loading={busy}
          disabled={code.length !== 6}
          onClick={() => void confirm()}
        >
          {busy ? t("Confirming") : t("Confirm email")}
        </Button>

        <button
          type="button"
          onClick={() => void resend()}
          disabled={busy || cooldown > 0}
          className="w-full text-center text-[13px] text-ink-soft transition-colors hover:text-indigo disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:text-ink-soft"
        >
          {cooldown > 0 ? t("Send a new code in {s}s", { s: cooldown }) : t("Send a new code")}
        </button>
      </div>
    </AuthShell>
  );
}
