import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, ArrowLeft, Check } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset password — Traveloop" },
      { name: "description", content: "Get back into your Traveloop account." },
    ],
  }),
  component: ForgotPassword,
});

function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("arjun@example.com");

  return (
    <div className="grid min-h-screen place-items-center bg-background px-6">
      <div className="w-full max-w-md">
        <Logo />
        <div className="tl-card mt-6 p-8">
          {!sent ? (
            <>
              <h1 className="font-display text-2xl font-bold tracking-tight">Forgot your password?</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter the email tied to your account and we'll send you a reset link.
              </p>
              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              >
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Email</span>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </label>
                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover"
                >
                  Send reset link
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-success-soft text-success">
                <Check className="h-7 w-7" />
              </span>
              <h1 className="mt-4 font-display text-2xl font-bold">Check your inbox</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                We sent a password reset link to <span className="font-semibold text-foreground">{email}</span>.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-5 text-sm font-semibold text-primary hover:text-primary-hover"
              >
                Use a different email
              </button>
            </div>
          )}

          <Link
            to="/login"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
