import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Plane, Search, Map, Wallet, ListChecks, ChevronRight } from "lucide-react";
import { destinations, budgetBreakdown, recentNotes } from "@/lib/mock-data";
import { TripCard } from "@/components/trips/TripCard";
import { DonutChart } from "@/components/charts/DonutChart";
import { useTrips, useExpenses } from "@/hooks/useData";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Traveloop" },
      { name: "description", content: "Plan, organize and explore the world with Traveloop." },
    ],
  }),
  component: Dashboard,
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function Dashboard() {
  const { data: trips = [] } = useTrips();
  const { data: expenses = [] } = useExpenses();

  const upcoming = trips.filter((t) => t.status !== "Completed").slice(0, 4);
  const totalBudget = trips.reduce((s, t) => s + (t.budget || 0), 0);
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);

  // recalculate local mock budgetBreakdown just for illustration
  const computedBreakdown = budgetBreakdown.map(b => ({ ...b }));

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
        {/* MAIN */}
        <div className="min-w-0 space-y-8">
          <header>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Welcome back, Arjun! <span className="inline-block">👋</span>
            </h1>
            <p className="mt-1 text-muted-foreground">Ready to continue your next adventure?</p>
          </header>

          {/* Hero */}
          <section className="relative overflow-hidden rounded-3xl border border-border shadow-card">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=600&fit=crop&auto=format&q=70"
              alt=""
              className="h-[260px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/55 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center p-8 lg:p-10 max-w-xl">
              <h2 className="font-display text-3xl lg:text-4xl font-bold leading-tight text-white">
                Your next adventure
                <br />
                is calling! 🌍
              </h2>
              <p className="mt-2 max-w-sm text-white/85">
                Plan, organize and explore the world with Traveloop.
              </p>
              <Link
                to="/trips/new"
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary-hover"
              >
                <Plane className="h-4 w-4" /> Plan New Trip
              </Link>
            </div>
          </section>

          {/* Upcoming */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Upcoming Trips</h2>
              <Link to="/trips" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover">
                View all trips <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {upcoming.map((t) => (
                <TripCard key={t.id} trip={t} />
              ))}
            </div>
          </section>

          {/* Popular */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Popular Destinations</h2>
              <Link to="/explore" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover">
                Explore all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {destinations.map((d) => (
                <Link
                  key={d.id}
                  to="/explore"
                  className="group relative h-40 overflow-hidden rounded-2xl border border-border shadow-card hover:shadow-lift transition"
                >
                  <img
                    src={d.cover}
                    alt={d.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="font-display font-semibold text-white">{d.name}</p>
                    <div className="mt-1 flex items-center justify-between text-xs text-white/85">
                      <span>★ {d.rating}</span>
                      <span>{d.popularity}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <aside className="space-y-6">
          <section className="tl-card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Budget Overview</h3>
              <button className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-primary-soft">
                <Wallet className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center gap-4">
              <DonutChart
                data={computedBreakdown}
                centerLabel={inr(totalBudget)}
                centerSub="Total Budget"
              />
              <ul className="flex-1 space-y-2 text-sm">
                {computedBreakdown.map((b) => (
                  <li key={b.label} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ background: b.color }}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{b.label}</p>
                      <p className="text-xs text-muted-foreground">{inr(b.value)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-sm">
              <span className="text-muted-foreground">Total spent so far</span>
              <span className="font-semibold text-success">{inr(totalSpent)}</span>
            </div>
          </section>

          <section className="tl-card p-5">
            <h3 className="font-display text-lg font-semibold">Quick Actions</h3>
            <ul className="mt-3 divide-y divide-border">
              {[
                { icon: Plane, label: "Plan New Trip", to: "/trips/new", accent: true },
                { icon: Search, label: "Search Cities", to: "/explore" },
                { icon: Map, label: "Search Activities", to: "/explore" },
                { icon: Map, label: "View Itinerary", to: "/itinerary" },
                { icon: ListChecks, label: "Packing Checklist", to: "/packing" },
              ].map((a) => (
                <li key={a.label}>
                  <Link
                    to={a.to}
                    className="flex items-center justify-between py-3 text-sm font-medium text-foreground transition hover:text-primary"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${
                          a.accent ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"
                        }`}
                      >
                        <a.icon className="h-4 w-4" />
                      </span>
                      {a.label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-primary-soft bg-primary-soft/50 p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display font-semibold text-foreground">Travel Tip ✨</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Book activities in advance to save up to 30% on your trip!
                </p>
                <Link to="/explore" className="mt-2 inline-flex text-sm font-semibold text-primary">
                  Explore Activities →
                </Link>
              </div>
              <div className="text-3xl">🎒</div>
            </div>
          </section>

          <section className="tl-card p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Recent Notes</h3>
              <Link to="/notes" className="text-sm font-semibold text-primary">
                View all
              </Link>
            </div>
            <ul className="mt-3 space-y-3">
              {recentNotes.map((n) => (
                <li key={n.id} className="flex items-start gap-3 rounded-xl bg-secondary/60 p-3">
                  <div className="rounded-md bg-accent-soft p-1.5 text-accent-foreground">📝</div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.body}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{n.when}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
