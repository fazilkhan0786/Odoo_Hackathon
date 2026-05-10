import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create your account — Traveloop" },
      { name: "description", content: "Join Traveloop and plan smarter, more memorable trips." },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Visual */}
      <div className="relative hidden overflow-hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1400&h=1200&fit=crop&auto=format&q=70"
          alt="" className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-foreground/80 via-foreground/30 to-accent/40" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <h2 className="font-display text-4xl font-bold leading-tight">
            Your travel HQ. Beautifully organized.
          </h2>
          <ul className="mt-4 space-y-2 text-white/90">
            <li>✓ Multi-city itinerary builder</li>
            <li>✓ Real-time budget tracking</li>
            <li>✓ Share & collaborate with friends</li>
          </ul>
        </div>
      </div>

      {/* Form */}
      <div className="flex flex-col justify-between px-6 py-8 lg:px-16">
        <Logo />

        <div className="mx-auto w-full max-w-sm">
          <h1 className="font-display text-3xl font-bold tracking-tight">Create your account ✨</h1>
          <p className="mt-1 text-sm text-muted-foreground">Start planning your next adventure in under a minute.</p>

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/dashboard" });
            }}
          >
            <Field label="Full name" icon={User}>
              <input required defaultValue="Arjun Sharma" className={inputCls} />
            </Field>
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

            <label className="flex items-start gap-2 text-xs text-muted-foreground">
              <input type="checkbox" defaultChecked className="mt-0.5 h-4 w-4 accent-primary" />
              <span>
                I agree to the <a className="font-semibold text-primary">Terms</a> and{" "}
                <a className="font-semibold text-primary">Privacy Policy</a>.
              </span>
            </label>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover"
            >
              <Sparkles className="h-4 w-4" /> Create Account
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="font-semibold text-primary hover:text-primary-hover">Sign in</Link>
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Traveloop</p>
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
