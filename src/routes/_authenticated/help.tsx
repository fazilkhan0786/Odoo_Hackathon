import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, MessageCircle, Mail, BookOpen, Plane, Wallet, Map, Share2, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/_authenticated/help")({
  head: () => ({
    meta: [
      { title: "Help & Support — Traveloop" },
      { name: "description", content: "Find answers, guides and contact support." },
    ],
  }),
  component: HelpPage,
});

const topics = [
  { icon: Plane, title: "Getting started", desc: "Plan your first trip in under 5 minutes." },
  { icon: Map, title: "Itinerary builder", desc: "Add stops, reorder days and customize." },
  { icon: Wallet, title: "Budgets & expenses", desc: "Track spend across trips and categories." },
  { icon: Share2, title: "Sharing & collaboration", desc: "Invite friends and publish itineraries." },
];

const faqs = [
  ["How do I create my first trip?", "Click 'Plan New Trip' from the sidebar or dashboard. The wizard walks you through dates, stops and activities."],
  ["Can I share a trip publicly?", "Yes — open any trip and click 'Public preview' to get a beautiful share page that works without login."],
  ["How does collaboration work?", "Invite friends from a trip's Travelers panel. Editors can change the itinerary; Viewers can only see it."],
  ["Is my data backed up?", "All trips sync to Lovable Cloud and are backed up daily. You can also export to CSV at any time."],
  ["Can I plan trips in a different currency?", "Yes — set your default in Settings → Regional. Each trip can also override the currency individually."],
  ["How do I cancel my Pro subscription?", "Settings → Billing → Manage Plan. You'll keep Pro features until the end of your billing period."],
];

function HelpPage() {
  const [q, setQ] = useState("");
  const filtered = faqs.filter(([qn, a]) => (qn + a).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      {/* Hero */}
      <section className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary via-primary-hover to-[oklch(0.42_0.21_270)] p-8 text-primary-foreground shadow-card lg:p-12">
        <h1 className="font-display text-3xl font-bold lg:text-4xl">How can we help?</h1>
        <p className="mt-2 max-w-md opacity-90">Search articles, browse topics or reach out — we usually reply within a few hours.</p>
        <div className="relative mt-6 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search help articles…"
            className="h-12 w-full rounded-2xl border border-white/20 bg-white pl-11 pr-4 text-sm text-foreground shadow-lift outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </section>

      {/* Topics */}
      <section className="mt-8">
        <h2 className="mb-4 font-display text-xl font-semibold">Browse by topic</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t) => (
            <article key={t.title} className="tl-card tl-card-hover p-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <t.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-display text-base font-semibold">{t.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
        {/* FAQs */}
        <section>
          <h2 className="mb-4 font-display text-xl font-semibold">Frequently asked</h2>
          <ul className="tl-card divide-y divide-border overflow-hidden">
            {filtered.map(([question, answer], i) => (
              <Faq key={i} question={question} answer={answer} />
            ))}
            {filtered.length === 0 && (
              <li className="p-6 text-center text-sm text-muted-foreground">No articles match your search.</li>
            )}
          </ul>
        </section>

        {/* Contact */}
        <aside className="space-y-5">
          <section className="tl-card p-5">
            <h3 className="font-display text-base font-semibold">Still need help?</h3>
            <p className="mt-1 text-sm text-muted-foreground">Our support team replies in under 4 hours on weekdays.</p>
            <div className="mt-4 space-y-2">
              <button className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left transition hover:bg-secondary">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary"><MessageCircle className="h-4 w-4" /></span>
                <div>
                  <p className="text-sm font-semibold">Live chat</p>
                  <p className="text-xs text-muted-foreground">Mon–Fri, 9am–7pm IST</p>
                </div>
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left transition hover:bg-secondary">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent-foreground"><Mail className="h-4 w-4" /></span>
                <div>
                  <p className="text-sm font-semibold">Email us</p>
                  <p className="text-xs text-muted-foreground">support@traveloop.app</p>
                </div>
              </button>
            </div>
          </section>

          <section className="tl-card p-5">
            <h3 className="inline-flex items-center gap-2 font-display text-base font-semibold">
              <BookOpen className="h-4 w-4" /> Guides
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {["The 5-step trip planning method", "How to build a multi-city budget", "Sharing trips with non-users", "Packing like a pro"].map((g) => (
                <li key={g}>
                  <a className="block rounded-lg px-2 py-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">{g} →</a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}

function Faq({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-secondary/40"
      >
        <span className="font-medium text-foreground">{question}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-5 pb-4 text-sm text-muted-foreground">{answer}</div>}
    </li>
  );
}
