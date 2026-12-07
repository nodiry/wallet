import type { ReactNode } from "react";
import { useLang } from "@/i18n";
import { COOKED } from "@/i18n/kitchen";
import { LangMenu } from "@/components/LangMenu";

const Github = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
  </svg>
);

const REPO = "https://github.com/nodiry/wallet";
const link =
  "flex items-center gap-1.5 rounded-[10px] px-2.5 py-2 text-[13.5px] font-medium text-ink-soft transition-colors hover:bg-indigo-wash/60 hover:text-ink";

export function TopBar({ children }: { children?: ReactNode }) {
  const { lang, setLang } = useLang();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-2xl items-center justify-between gap-2 px-4 sm:px-6">
        <a href="https://glasscube.uz" className="flex min-w-0 items-center gap-2">
          <img src="/favicon.png" alt="" className="h-7 w-7 shrink-0" />
          <span className="truncate text-[15px] font-semibold tracking-tight text-ink">
            glasscube <span className="font-medium text-ink-soft">Wallet</span>
          </span>
        </a>
        <div className="flex shrink-0 items-center">
          {children}
          <LangMenu lang={lang} setLang={setLang} />
          <a href={REPO} target="_blank" rel="noreferrer" className={link}>
            <Github />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a href="https://glasscube.uz" className={link}>
            glasscube.uz
          </a>
        </div>
      </div>
    </header>
  );
}

export function Cooked() {
  const { lang } = useLang();
  const [before, after] = COOKED[lang];
  return (
    <p className="text-center text-[12px] text-ink-faint">
      {before}
      <a
        href="https://github.com/nodiry"
        target="_blank"
        rel="noreferrer"
        className="text-ink-soft underline underline-offset-4 hover:text-ink"
      >
        Nodiry
      </a>
      {after}
    </p>
  );
}
