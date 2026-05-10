import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Plane, Map, Wallet, Share2, Sparkles, ArrowRight, Check, Star, Globe2, ListChecks,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { destinations } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Traveloop — Plan multi-city trips beautifully" },
      { name: "description", content: "Drag-and-drop itineraries, real-time budgets, and shareable plans. Traveloop makes multi-city travel effortless." },
      { property: "og:title", content: "Traveloop — Plan multi-city trips beautifully" },
      { property: "og:description", content: "Drag-and-drop itineraries, real-time budgets, and shareable plans." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=630&fit=crop&auto=format&q=70" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#destinations" className="hover:text-foreground">Destinations</a>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="hidden h-10 items-center rounded-xl px-4 text-sm font-semibold text-foreground hover:bg-secondary sm:inline-flex">
              Sign in
            </Link>
            <Link to="/signup" className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover">
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 pt-16 pb-20 lg:grid-cols-2 lg:items-center lg:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-soft bg-primary-soft/60 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3 w-3" /> New · Multi-city itinerary builder
            </span>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground lg:text-6xl">
              Plan trips that actually feel <span className="text-primary">effortless.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Traveloop turns scattered tabs and spreadsheets into one beautifully organized travel HQ — drag-and-drop itineraries, smart budgets, and shareable plans.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/signup" className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lift hover:bg-primary-hover">
                <Plane className="h-4 w-4" /> Start planning free
              </Link>
              <Link to="/dashboard" className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-semibold text-foreground hover:bg-secondary">
                See live demo <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["a", "b", "c", "d"].map((s) => (
                  <img key={s} src={`https://i.pravatar.cc/64?u=${s}`} alt="" className="h-9 w-9 rounded-full border-2 border-background object-cover" />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-semibold text-foreground">Loved by 12,000+ travelers</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <span className="ml-1">4.9 average rating</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-primary/15 via-accent/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-lift">
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=900&fit=crop&auto=format&q=70"
                alt="Traveler reading a map" className="h-[460px] w-full object-cover"
              />
              <div className="absolute right-4 top-4 rounded-2xl bg-card/95 p-4 shadow-lift backdrop-blur">
                <p className="text-xs font-semibold text-muted-foreground">Trip budget</p>
                <p className="font-display text-2xl font-bold text-foreground">₹1,25,000</p>
                <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-primary to-accent" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 max-w-[260px] rounded-2xl bg-card/95 p-4 shadow-lift backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-success-soft text-success">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">5 cities planned</p>
                    <p className="text-xs text-muted-foreground">Europe Summer Escape</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo strip */}
      <section className="border-y border-border bg-secondary/40 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-around gap-6 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span>Featured in</span>
          <span>· Lonely Planet</span>
          <span>· Condé Nast</span>
          <span>· The Verge</span>
          <span>· TechCrunch</span>
          <span>· Wired</span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight">Everything you need, nothing you don't.</h2>
          <p className="mt-3 text-muted-foreground">Built for travelers who care about the details.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Feature icon={Map} title="Multi-city itinerary builder" desc="Drag-and-drop stops, set durations and watch your route come alive on a clean timeline." color="primary" />
          <Feature icon={Wallet} title="Smart budgets" desc="Track every rupee across categories and trips. Get alerts before you overspend." color="success" />
          <Feature icon={Share2} title="Plan together" desc="Invite friends with one link. Edit, comment, and stay in sync — in real time." color="accent" />
          <Feature icon={ListChecks} title="Packing & notes" desc="Never forget the adapter. Categorized checklists with smart progress tracking." color="primary" />
          <Feature icon={Globe2} title="Curated activities" desc="Hand-picked things to do across hundreds of cities. Add to a trip in one tap." color="success" />
          <Feature icon={Sparkles} title="Beautiful share pages" desc="Send a polished public itinerary that looks like it took an agency to build." color="accent" />
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-tight">Get inspired</h2>
              <p className="mt-2 text-muted-foreground">Trending destinations Traveloop members are planning right now.</p>
            </div>
            <Link to="/explore" className="hidden text-sm font-semibold text-primary md:inline-flex">Explore all →</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {destinations.map((d) => (
              <article key={d.id} className="group relative h-48 overflow-hidden rounded-2xl border border-border shadow-card">
                <img src={d.cover} alt={d.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <p className="font-display font-semibold text-white">{d.name}</p>
                  <p className="text-xs text-white/85">★ {d.rating} · {d.popularity} popularity</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight">Simple pricing</h2>
          <p className="mt-3 text-muted-foreground">Start free. Upgrade only if you love it.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <PriceCard name="Free" price="₹0" desc="For your first adventure." features={["Up to 3 trips", "5 cities per trip", "Basic budgets", "Public share pages"]} />
          <PriceCard name="Pro" price="₹499" highlight desc="For frequent travelers." features={["Unlimited trips & cities", "Smart budget alerts", "AI suggestions", "Collaborators (up to 5)", "Priority support"]} />
          <PriceCard name="Teams" price="₹1,499" desc="For travel agents and groups." features={["Everything in Pro", "Unlimited collaborators", "Branded share pages", "SSO & admin controls"]} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-display text-4xl font-bold tracking-tight">Frequently asked</h2>
          <ul className="mt-10 space-y-3">
            {[
              ["Is Traveloop really free?", "Yes — the Free plan supports up to 3 trips with full budgeting and shareable pages."],
              ["Can I collaborate with friends?", "Absolutely. Invite up to 5 collaborators on the Pro plan, unlimited on Teams."],
              ["Does it work offline?", "Your itineraries are cached locally so you can view trips without a connection."],
              ["Which currencies are supported?", "INR, USD, EUR and 30+ more. Set a default in Settings → Regional."],
            ].map(([q, a]) => (
              <li key={q} className="tl-card p-5">
                <p className="font-display text-base font-semibold">{q}</p>
                <p className="mt-1 text-sm text-muted-foreground">{a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-hover to-[oklch(0.42_0.21_270)] p-12 text-center text-primary-foreground shadow-lift">
          <h2 className="font-display text-4xl font-bold">Your next trip starts here ✨</h2>
          <p className="mx-auto mt-3 max-w-md opacity-90">Join 12,000+ travelers planning smarter with Traveloop.</p>
          <Link to="/signup" className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-primary hover:bg-white/90">
            <Plane className="h-4 w-4" /> Create your free account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">Plan smarter, travel better. Built with ❤️ for the modern traveler.</p>
          </div>
          <FooterCol title="Product" items={["Features", "Pricing", "Destinations", "Changelog"]} />
          <FooterCol title="Company" items={["About", "Careers", "Press", "Contact"]} />
          <FooterCol title="Legal" items={["Privacy", "Terms", "Cookies", "Security"]} />
        </div>
        <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Traveloop. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function Feature({
  icon: Icon, title, desc, color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string; desc: string; color: "primary" | "success" | "accent";
}) {
  const map = {
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-success",
    accent: "bg-accent-soft text-accent-foreground",
  } as const;
  return (
    <article className="tl-card tl-card-hover p-6">
      <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${map[color]}`}>
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
    </article>
  );
}

function PriceCard({
  name, price, desc, features, highlight,
}: { name: string; price: string; desc: string; features: string[]; highlight?: boolean }) {
  return (
    <article className={`relative rounded-3xl border p-6 ${
      highlight ? "border-primary bg-primary-soft/30 shadow-lift" : "border-border bg-card shadow-card"
    }`}>
      {highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">
          Most popular
        </span>
      )}
      <p className="font-display text-lg font-semibold">{name}</p>
      <p className="mt-2 font-display text-4xl font-bold">{price}<span className="text-base font-medium text-muted-foreground">/mo</span></p>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      <ul className="mt-5 space-y-2 text-sm">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 text-success" /> {f}
          </li>
        ))}
      </ul>
      <Link
        to="/signup"
        className={`mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold transition ${
          highlight ? "bg-primary text-primary-foreground hover:bg-primary-hover" : "border border-border bg-card hover:bg-secondary"
        }`}
      >
        Get started
      </Link>
    </article>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-display text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {items.map((i) => <li key={i}><a className="hover:text-foreground">{i}</a></li>)}
      </ul>
    </div>
  );
}
