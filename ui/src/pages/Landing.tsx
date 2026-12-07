import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDownLeft, ArrowUpRight, Check, Zap } from "lucide-react";
import { useT } from "@/i18n";
import { Cooked, TopBar } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LoginForm } from "@/components/LoginForm";
import { RegisterForm } from "@/components/RegisterForm";

const PERKS = [
  "A dollar account created the moment you sign up",
  "Network fees covered, you never need ETH",
  "Sign in from any device with your email",
];

const FEED = [
  { name: "aziz", amount: 50 },
  { name: "mila", amount: -12.5 },
  { name: "jun", amount: 20 },
  { name: "sara", amount: -7.25 },
  { name: "timur", amount: 35 },
];

const usd = (n: number) => `$${Math.abs(n).toFixed(2)}`;

function DemoCard() {
  const t = useT();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => s + 1), 2200);
    return () => clearInterval(id);
  }, []);

  const shown = [0, 1, 2].map((i) => ({ ...FEED[(((step - i) % FEED.length) + FEED.length) % FEED.length]!, key: step - i }));
  const balance = 120 + FEED.slice(0, (step % FEED.length) + 1).reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-6 rounded-[32px] bg-indigo/10 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-[22px] border border-line bg-card p-5 shadow-xl sm:p-6">
        <div className="flex items-center justify-between text-[12px] text-ink-faint">
          <span>{t("Balance")}</span>
          <span className="rounded-full bg-saffron-wash px-2 py-0.5 font-medium text-saffron">USDC · Base</span>
        </div>
        <p key={balance} className="mt-2 font-display text-[40px] font-semibold tracking-[-0.02em] text-ink animate-[fade-in_400ms_ease-out]">
          {usd(balance)}
        </p>
        <p className="font-mono text-[12px] text-ink-faint">0x7a3f…c91e</p>

        <p className="mt-6 text-[12px] font-medium uppercase tracking-wider text-ink-faint">{t("Recent activity")}</p>
        <ul className="mt-2 space-y-1">
          {shown.map((tx, i) => {
            const credit = tx.amount > 0;
            return (
              <li
                key={tx.key}
                className={`flex items-center gap-3 rounded-[12px] px-2 py-2.5 ${i === 0 ? "bg-indigo-wash/60 animate-[slide-in_450ms_ease-out]" : ""}`}
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${credit ? "bg-credit/10 text-credit" : "bg-debit/10 text-debit"}`}>
                  {credit ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-medium text-ink">
                    {credit ? t("Received from {name}", { name: `@${tx.name}` }) : t("Sent to {name}", { name: `@${tx.name}` })}
                  </span>
                  <span className="block text-[12px] text-ink-faint">{t("Network fee: covered")}</span>
                </span>
                <span className={`font-mono text-[14px] font-medium ${credit ? "text-credit" : "text-ink"}`}>
                  {credit ? "+" : "−"}
                  {usd(tx.amount)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function Landing({ auth }: { auth?: "signin" | "signup" }) {
  const t = useT();
  const navigate = useNavigate();
  const close = () => void navigate("/", { replace: true });

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-paper">
      <TopBar>
        <button
          onClick={() => void navigate("/login")}
          className="mr-1 rounded-[10px] px-2.5 py-2 text-[13.5px] font-medium text-ink transition-colors hover:bg-indigo-wash/60"
        >
          {t("Sign in")}
        </button>
      </TopBar>

      <main className="mx-auto grid w-full grid-cols-1 [&>*]:min-w-0 max-w-5xl flex-1 items-center gap-14 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div className="animate-[fade-in_500ms_ease-out]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-wash px-3 py-1 text-[12.5px] font-medium text-indigo">
            <Zap className="h-3.5 w-3.5" />
            {t("Base Sepolia testnet")}
          </span>
          <h1 className="mt-5 font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[52px]">
            {t("A dollar account that lives on Base")}
          </h1>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-ink-soft">
            {t("Hold and send USDC from any device with just your email. Network fees are covered for you.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => void navigate("/register")}>
              {t("Get started")}
            </Button>
            <Button size="lg" variant="secondary" onClick={() => void navigate("/login")}>
              {t("I have an account")}
            </Button>
          </div>
          <ul className="mt-8 space-y-2.5">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-2.5 text-[14px] text-ink-soft">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-credit" aria-hidden="true" />
                {t(perk)}
              </li>
            ))}
          </ul>
        </div>
        <DemoCard />
      </main>

      <p className="px-4 text-center text-[12px] text-ink-faint">{t("Base Sepolia testnet · balances have no real value")}</p>
      <footer className="px-4 pb-8 pt-4">
        <Cooked />
      </footer>

      <Dialog open={!!auth} onOpenChange={(open) => !open && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{auth === "signup" ? t("Create your account") : t("Sign in")}</DialogTitle>
            <DialogDescription>
              {auth === "signup"
                ? t("Takes about twenty seconds. No wallet app, no seed phrase.")
                : t("Your wallet follows your account, any device, any browser.")}
            </DialogDescription>
          </DialogHeader>
          {auth === "signup" ? (
            <RegisterForm onSwitch={() => void navigate("/login", { replace: true })} />
          ) : (
            <LoginForm onSwitch={() => void navigate("/register", { replace: true })} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
