import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Plane } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In — Traveloop" },
      { name: "description", content: "Welcome back. Sign in to continue planning your next adventure." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Form */}
      <div className="flex flex-col justify-between px-6 py-8 lg:px-16">
        <Logo />

        <div className="mx-auto w-full max-w-sm">
          <h1 className="font-display text-3xl font-bold tracking-tight">Welcome back ✈️</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to continue planning your next adventure.</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <SocialBtn label="Google" />
            <SocialBtn label="Apple" />
          </div>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or continue with email <span className="h-px flex-1 bg-border" />
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/dashboard" });
            }}
          >
            <Field label="Email" icon={Mail}>
              <input type="email" required defaultValue="arjun@example.com" className={inputCls} />
            </Field>
            <Field label="Password" icon={Lock}>
              <input type={show ? "text" : "password"} required defaultValue="password" className={inputCls + " pr-10"} />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-secondary"
                aria-label="Toggle password"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </Field>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="h-4 w-4 accent-primary" defaultChecked /> Remember me
              </label>
              <Link to="/login" className="font-semibold text-primary hover:text-primary-hover">Forgot password?</Link>
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover"
            >
              <Plane className="h-4 w-4" /> Sign In
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            New to Traveloop? <Link to="/signup" className="font-semibold text-primary hover:text-primary-hover">Create an account</Link>
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Traveloop · Plan smart, travel better.</p>
      </div>

      {/* Visual */}
      <div className="relative hidden overflow-hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1400&h=1200&fit=crop&auto=format&q=70"
          alt="" className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/85 via-primary/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <h2 className="font-display text-4xl font-bold leading-tight">
            Plan multi-city trips that actually feel effortless.
          </h2>
          <p className="mt-3 max-w-md text-white/90">
            Drag-and-drop itineraries, smart budgets and shareable plans — all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "h-11 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

function Field({
  label, icon: Icon, children,
}: { label: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        {children}
      </div>
    </label>
  );
}

function SocialBtn({ label }: { label: string }) {
  return (
    <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card text-sm font-semibold hover:bg-secondary">
      Continue with {label}
    </button>
  );
}
