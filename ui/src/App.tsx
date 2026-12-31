import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { LangProvider } from "@/i18n";

import Landing from "@/pages/Landing";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import Dashboard from "@/pages/Dashboard";
import Activity from "@/pages/Activity";
import Settings from "@/pages/Settings";
import VerifyEmail from "@/pages/VerifyEmail";
import AppLayout from "@/components/AppLayout";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { StatusPage } from "@/components/StatusPage";
import { LOGO } from "@/brand";

function Splash() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper">
      <div className="animate-[fade-in_400ms_ease-out]">
        <img src={LOGO} alt="" className="h-14 w-14" />
      </div>
    </div>
  );
}

function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Splash />;
  // Remember where they were headed so sign-in can return them there.
  if (!user)
    return location.pathname === "/" ? <Landing /> : <Navigate to="/login" state={{ from: location }} replace />;
  return <Outlet />;
}

/**
 * The wallet is only reachable once the email is confirmed. Registration lands
 * on the code screen, and anyone who signs back in before finishing is returned
 * to it rather than to a dashboard they can't use.
 */
function RequireVerified() {
  const { user, loading } = useAuth();
  if (loading) return <Splash />;
  if (user && !user.emailVerified)
    return <Navigate to="/verify-email" replace />;
  return <Outlet />;
}

function RedirectIfAuthed() {
  const { user, loading } = useAuth();
  if (loading) return <Splash />;
  if (user) return <Navigate to="/" replace />;
  return <Outlet />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <LangProvider>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route element={<RedirectIfAuthed />}>
              <Route path="/login" element={<Landing auth="signin" />} />
              <Route path="/register" element={<Landing auth="signup" />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
            </Route>

            <Route element={<RequireAuth />}>
              {/* Signed in but not yet confirmed — the only page they can reach. */}
              <Route path="/verify-email" element={<VerifyEmail />} />

              <Route element={<RequireVerified />}>
                <Route element={<AppLayout />}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/activity" element={<Activity />} />
                  <Route path="/settings" element={<Settings />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<StatusPage code={404} />} />
          </Routes>

          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "var(--color-card)",
                color: "var(--color-ink)",
                border: "1px solid var(--color-line-strong)",
                borderRadius: "12px",
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
              },
            }}
          />
        </AuthProvider>
      </BrowserRouter>
      </LangProvider>
    </ErrorBoundary>
  );
}
