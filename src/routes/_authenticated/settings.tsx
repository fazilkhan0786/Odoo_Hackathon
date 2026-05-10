import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { User, Bell, Lock, CreditCard, Globe, Palette, LogOut, Check } from "lucide-react";
import { currentUser } from "@/lib/mock-data";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Traveloop" },
      { name: "description", content: "Manage your account, preferences and notifications." },
    ],
  }),
  component: SettingsPage,
});

const tabs = [
  { id: "account", label: "Account", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "preferences", label: "Preferences", icon: Palette },
  { id: "security", label: "Security", icon: Lock },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "regional", label: "Regional", icon: Globe },
] as const;

type TabId = (typeof tabs)[number]["id"];

function SettingsPage() {
  const [tab, setTab] = useState<TabId>("account");

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-muted-foreground">Manage your account, preferences and notifications.</p>
      </header>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="tl-card h-fit p-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                tab === t.id
                  ? "bg-primary-soft text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
          <div className="my-2 border-t border-border" />
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10">
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </nav>

        <div className="space-y-6 min-w-0">
          {tab === "account" && <AccountTab />}
          {tab === "notifications" && <NotificationsTab />}
          {tab === "preferences" && <PreferencesTab />}
          {tab === "security" && <SecurityTab />}
          {tab === "billing" && <BillingTab />}
          {tab === "regional" && <RegionalTab />}
        </div>
      </div>
    </div>
  );
}

function Card({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="tl-card p-6">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      {desc && <p className="mt-1 text-sm text-muted-foreground">{desc}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  "h-10 w-full rounded-xl border border-border bg-card px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

function AccountTab() {
  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Profile updated successfully!");
  };

  return (
    <Card title="Profile Details" desc="Your public information across Traveloop.">
      <form onSubmit={handleSaveChanges}>
        <div className="flex flex-wrap items-center gap-4 mb-6">
        <img src={currentUser.avatar} alt={currentUser.name} className="h-20 w-20 rounded-2xl object-cover" />
        <div className="flex gap-2">
          <button className="inline-flex h-9 items-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">Upload new</button>
          <button className="inline-flex h-9 items-center rounded-lg border border-border px-3 text-sm font-medium hover:bg-secondary">Remove</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="Full Name"><input className={inputCls} defaultValue={currentUser.name} /></Field>
        <Field label="Email"><input className={inputCls} defaultValue={currentUser.email} /></Field>
        <Field label="Phone"><input className={inputCls} defaultValue="+91 98765 43210" /></Field>
        <Field label="City"><input className={inputCls} defaultValue="Bengaluru, India" /></Field>
      </div>
      <Field label="Bio">
        <textarea
          rows={3}
          className="w-full rounded-xl border border-border bg-card p-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          defaultValue="Collecting sunsets, train rides and street food across the world."
        />
      </Field>
        <div className="flex justify-end mt-6">
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
          >
            <Check className="h-4 w-4" /> Save Changes
          </button>
        </div>
      </form>
    </Card>
  );
}

function NotificationsTab() {
  const items = [
    { k: "trips", label: "Trip reminders", desc: "Pre-departure checklists and timelines.", on: true },
    { k: "co", label: "Collaborator activity", desc: "When teammates edit a shared trip.", on: true },
    { k: "deals", label: "Deals & destinations", desc: "Curated weekly inspiration.", on: false },
    { k: "budget", label: "Budget alerts", desc: "When you cross 80% of a trip budget.", on: true },
  ];
  return (
    <Card title="Notifications" desc="Choose what gets to your inbox and devices.">
      {items.map((i) => <Toggle key={i.k} {...i} />)}
    </Card>
  );
}

function Toggle({ label, desc, on }: { label: string; desc: string; on: boolean }) {
  const [v, setV] = useState(on);
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
      <div>
        <p className="font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <button
        onClick={() => setV(!v)}
        className={`relative h-6 w-11 rounded-full transition ${v ? "bg-primary" : "bg-secondary"}`}
        aria-pressed={v}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${v ? "left-5" : "left-0.5"}`} />
      </button>
    </div>
  );
}

function PreferencesTab() {
  return (
    <Card title="Preferences" desc="Personalize your Traveloop experience.">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="Theme">
          <select className={inputCls}><option>System</option><option>Light</option><option>Dark</option></select>
        </Field>
        <Field label="Default trip view">
          <select className={inputCls}><option>Grid</option><option>List</option><option>Map</option></select>
        </Field>
        <Field label="Distance unit">
          <select className={inputCls}><option>Kilometers</option><option>Miles</option></select>
        </Field>
        <Field label="Date format">
          <select className={inputCls}><option>DD MMM YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select>
        </Field>
      </div>
    </Card>
  );
}

function SecurityTab() {
  return (
    <Card title="Security" desc="Keep your account protected.">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="Current password"><input type="password" className={inputCls} placeholder="••••••••" /></Field>
        <Field label="New password"><input type="password" className={inputCls} placeholder="••••••••" /></Field>
      </div>
      <Toggle label="Two-factor authentication" desc="Add an extra layer of security via authenticator app." on={false} />
      <Toggle label="Sign-in alerts" desc="Email me when a new device signs in." on={true} />
    </Card>
  );
}

function BillingTab() {
  return (
    <Card title="Billing & Plan" desc="You're on the Pro plan. Renews 12 Aug 2026.">
      <div className="rounded-2xl border border-primary-soft bg-primary-soft/40 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-xl font-bold">Pro · ₹499/mo</p>
            <p className="text-sm text-muted-foreground">Unlimited trips, collaborators and AI features.</p>
          </div>
          <button 
            onClick={() => alert("Redirecting to billing portal...")}
            className="inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            Manage Plan
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-border p-4">
        <p className="text-sm font-semibold">Visa •••• 4242</p>
        <p className="text-xs text-muted-foreground">Expires 09/2027</p>
      </div>
    </Card>
  );
}

function RegionalTab() {
  return (
    <Card title="Regional" desc="Currency, language and timezone.">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Field label="Currency">
          <select className={inputCls}><option>INR (₹)</option><option>USD ($)</option><option>EUR (€)</option></select>
        </Field>
        <Field label="Language">
          <select className={inputCls}><option>English</option><option>हिन्दी</option><option>Français</option></select>
        </Field>
        <Field label="Timezone">
          <select className={inputCls}><option>Asia/Kolkata (GMT+5:30)</option><option>Europe/London</option><option>America/New_York</option></select>
        </Field>
      </div>
    </Card>
  );
}
