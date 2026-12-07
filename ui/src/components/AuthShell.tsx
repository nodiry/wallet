import { useT } from "@/i18n";
import type { ReactNode } from "react";
import { Cooked, TopBar } from "@/components/Brand";

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
  intro = false,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  intro?: boolean;
}) {
  const t = useT();
  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <TopBar />
      <div className="mx-auto w-full max-w-[400px] flex-1 px-4 py-10 sm:py-14">
        {intro && (
          <div className="mb-8 text-center">
            <h2 className="font-display text-[30px] font-semibold leading-tight tracking-[-0.02em] text-ink">
              {t("A dollar account that lives on Base")}
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
              {t("Hold and send USDC from any device with just your email. Network fees are covered for you.")}
            </p>
          </div>
        )}

        <div className="rounded-card border border-line bg-card p-6 shadow-[0_1px_2px_rgba(16,24,43,0.04)] sm:p-7">
          <h1 className="font-display text-[23px] font-semibold tracking-[-0.015em] text-ink">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{subtitle}</p>
          )}

          <div className="mt-6">{children}</div>
        </div>

        {footer && <div className="mt-5 text-center text-[13.5px] text-ink-soft">{footer}</div>}

        <p className="mt-8 text-center text-[12px] text-ink-faint">
          {t("Base Sepolia testnet · balances have no real value")}
        </p>
      </div>
      <footer className="px-4 pb-8">
        <Cooked />
      </footer>
    </div>
  );
}
