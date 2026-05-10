import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CalendarDays, MapPin, Plane, Sparkles, Wallet, ExternalLink } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { trips, stops, budgetBreakdown } from "@/lib/mock-data";
import { DonutChart } from "@/components/charts/DonutChart";

export const Route = createFileRoute("/share/$tripId")({
  loader: ({ params }) => {
    const trip = trips.find((t) => t.id === params.tripId);
    if (!trip) throw notFound();
    return { trip };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.trip.name ?? "Trip"} — Public Itinerary` },
      { name: "description", content: `Explore ${loaderData?.trip.name}, shared via Traveloop.` },
      { property: "og:title", content: `${loaderData?.trip.name} — shared on Traveloop` },
      { property: "og:image", content: loaderData?.trip.cover ?? "" },
    ],
  }),
  component: PublicShare,
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function PublicShare() {
  const { trip } = Route.useLoaderData();
  const total = stops.reduce((s, x) => s + x.estCost, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-border bg-card/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <Logo />
          <Link
            to="/dashboard"
            className="inline-flex h-9 items-center gap-2 rounded-xl bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            Plan your own trip <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-[360px] overflow-hidden">
        <img src={trip.cover} alt={trip.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-10 text-white">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
            <Sparkles className="h-3 w-3" /> Public itinerary
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold">{trip.name}</h1>
          <p className="mt-2 inline-flex items-center gap-3 text-sm text-white/90">
            <span className="inline-flex items-center gap-1"><CalendarDays className="h-4 w-4" /> {trip.startDate} – {trip.endDate}</span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {trip.cities} Cities</span>
            <span className="inline-flex items-center gap-1"><Plane className="h-4 w-4" /> {trip.days} Days</span>
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Summary */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <SumTile label="Duration" value={`${trip.days} Days`} />
          <SumTile label="Stops" value={`${trip.cities} Cities`} />
          <SumTile label="Activities" value={stops.reduce((s, x) => s + x.activitiesCount, 0).toString()} />
          <SumTile label="Est. Cost" value={inr(total)} accent />
        </section>

        {/* Stops */}
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">The Journey</h2>
          <ol className="relative mt-6 space-y-6 border-l-2 border-dashed border-border pl-6">
            {stops.map((s, i) => (
              <li key={s.id} className="relative">
                <span className="absolute -left-[34px] top-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground ring-4 ring-background">
                  {i + 1}
                </span>
                <article className="tl-card overflow-hidden">
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr]">
                    <img src={s.cover} alt={s.city} className="h-44 w-full object-cover sm:h-full" loading="lazy" />
                    <div className="p-5">
                      <p className="font-display text-xl font-semibold">{s.city}, {s.country} {s.flag}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{s.startDate} – {s.endDate} · {s.nights} nights</p>
                      <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="tl-chip">{s.activitiesCount} activities</span>
                        <span className="font-display font-bold text-success">{inr(s.estCost)}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        {/* Budget */}
        <section className="mt-10 tl-card p-6">
          <h2 className="font-display text-xl font-semibold">Budget Breakdown</h2>
          <div className="mt-4 flex flex-wrap items-center gap-8">
            <DonutChart data={budgetBreakdown} centerLabel={inr(trip.budget)} centerSub="Total" size={180} />
            <ul className="flex-1 space-y-2 text-sm min-w-[220px]">
              {budgetBreakdown.map((b) => (
                <li key={b.label} className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: b.color }} />
                    {b.label}
                  </span>
                  <span className="font-semibold">{inr(b.value)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-10 overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary-hover p-8 text-primary-foreground">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold">Loved this trip?</h2>
              <p className="mt-1 text-sm opacity-90">Build and share your own with Traveloop in minutes.</p>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-primary hover:bg-white/90"
            >
              <Wallet className="h-4 w-4" /> Start planning free
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Made with ❤️ on Traveloop
      </footer>
    </div>
  );
}

function SumTile({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="tl-card p-5 text-center">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={`mt-1 font-display text-xl font-bold ${accent ? "text-success" : "text-foreground"}`}>{value}</p>
    </div>
  );
}
