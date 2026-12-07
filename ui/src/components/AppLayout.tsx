import { useT } from "@/i18n";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { LogOut, Settings as SettingsIcon, Wallet, ListOrdered } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Cooked, TopBar } from "@/components/Brand";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Wallet", icon: Wallet, end: true },
  { to: "/activity", label: "Activity", icon: ListOrdered, end: false },
  { to: "/settings", label: "Settings", icon: SettingsIcon, end: false },
] as const;

export default function AppLayout() {
  const t = useT();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    void navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-dvh bg-paper">
      <TopBar>
            <nav className="flex items-center gap-1">
              {NAV.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-1.5 rounded-[10px] px-2.5 py-2 text-[13.5px] font-medium transition-colors",
                      isActive
                        ? "bg-indigo-wash text-indigo"
                        : "text-ink-soft hover:bg-indigo-wash/60 hover:text-ink",
                    )
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{t(label)}</span>
                </NavLink>
              ))}
            </nav>

            <button
              onClick={handleLogout}
              className="ml-1 flex items-center gap-1.5 rounded-[10px] px-2.5 py-2 text-[13.5px] font-medium text-ink-soft transition-colors hover:bg-indigo-wash/60 hover:text-ink"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{t("Sign out")} {user?.username}</span>
            </button>
      </TopBar>

      <main className="mx-auto max-w-2xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
        <Outlet />
      </main>

      <footer className="px-4 pb-8">
        <Cooked />
      </footer>
    </div>
  );
}
