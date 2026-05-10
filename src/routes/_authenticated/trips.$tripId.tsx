import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft, CalendarDays, MapPin, Wallet, Users, Share2, Pencil, Plane, Eye, ChevronRight, Sparkles,
} from "lucide-react";
import { trips, stops, budgetBreakdown } from "@/lib/mock-data";
import { activities } from "@/lib/mock-data-extra";
import { StatusBadge } from "@/components/trips/StatusBadge";
import { DonutChart } from "@/components/charts/DonutChart";

export const Route = createFileRoute("/_authenticated/trips/$tripId")({
  loader: ({ params }) => {
    const trip = trips.find((t) => t.id === params.tripId);
    if (!trip) throw notFound();
    return { trip };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.trip.name ?? "Trip"} — Traveloop` },
      { name: "description", content: `Plan and review every detail of ${loaderData?.trip.name}.` },
      { property: "og:image", content: loaderData?.trip.cover ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="px-10 py-20 text-center">
      <h1 className="font-display text-2xl font-bold">Trip not found</h1>
      <Link to="/trips" className="mt-4 inline-block text-primary">← Back to My Trips</Link>
    </div>
  ),
  component: TripDetail,
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function TripDetail() {
  const { trip } = Route.useLoaderData();
  const totalActs = stops.reduce((s, x) => s + x.activitiesCount, 0);

  return (
    <div className="pb-12">
      {/* Hero */}
      <section className="relative h-[320px] w-full overflow-hidden">
        <img src={trip.cover} alt={trip.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-foreground/30" />
        <div className="absolute inset-0 flex flex-col justify-between p-6 lg:p-10">
          <nav className="flex items-center gap-1 text-sm text-white/85">
            <Link to="/trips" className="inline-flex items-center gap-1 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> My Trips
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">{trip.name}</span>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="text-white">
              <StatusBadge status={trip.status} />
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">{trip.name}</h1>
              <p className="mt-2 inline-flex items-center gap-3 text-sm text-white/85">
                <span className="inline-flex items-center gap-1"><CalendarDays className="h-4 w-4" /> {trip.startDate} – {trip.endDate}</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {trip.cities} Cities</span>
                <span className="inline-flex items-center gap-1"><Plane className="h-4 w-4" /> {trip.days} Days</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">
                <Share2 className="h-4 w-4" /> Share
              </button>
              <Link
                to="/itinerary"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-primary shadow-lift hover:bg-white/90"
              >
                <Pencil className="h-4 w-4" /> Edit Itinerary
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="px-6 lg:px-10 -mt-8">
        {/* Summary tiles */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat icon={CalendarDays} label="Duration" value={`${trip.days} Days`} />
          <Stat icon={MapPin} label="Stops" value={`${trip.cities} Cities`} />
          <Stat icon={Sparkles} label="Activities" value={`${totalActs}`} />
          <Stat icon={Wallet} label="Est. Budget" value={inr(trip.budget)} accent="success" />
        </section>

        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
          {/* Itinerary preview */}
          <section className="space-y-6 min-w-0">
            <div className="tl-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold">Itinerary</h2>
                <Link to="/itinerary" className="text-sm font-semibold text-primary">Open builder →</Link>
              </div>
              <ol className="mt-4 space-y-3">
                {stops.map((s, i) => (
                  <li key={s.id} className="flex items-center gap-4 rounded-xl border border-border p-3 hover:bg-secondary/40">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{i + 1}</span>
                    <img src={s.cover} alt={s.city} className="h-14 w-20 rounded-lg object-cover" loading="lazy" />
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-semibold text-foreground">{s.city}, {s.country} {s.flag}</p>
                      <p className="text-xs text-muted-foreground">{s.startDate} – {s.endDate} · {s.nights} nights · {s.activitiesCount} activities</p>
                    </div>
                    <span className="font-display font-bold text-success">{inr(s.estCost)}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Top activities */}
            <div className="tl-card p-6">
              <h2 className="font-display text-xl font-semibold">Featured Activities</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activities.slice(0, 6).map((a) => (
                  <div key={a.id} className="overflow-hidden rounded-xl border border-border">
                    <img src={a.cover} alt={a.title} className="h-28 w-full object-cover" loading="lazy" />
                    <div className="p-3">
                      <p className="font-display text-sm font-semibold">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.city} · {a.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Side */}
          <aside className="space-y-5">
            <section className="tl-card p-5">
              <h3 className="font-display text-base font-semibold">Budget Breakdown</h3>
              <div className="mt-3 flex items-center gap-3">
                <DonutChart data={budgetBreakdown} centerLabel={inr(trip.budget)} centerSub="Budget" size={160} />
                <ul className="flex-1 space-y-1.5 text-xs">
                  {budgetBreakdown.map((b) => (
                    <li key={b.label} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: b.color }} />
                      <div className="flex-1">
                        <p className="font-medium">{b.label}</p>
                        <p className="text-muted-foreground">{inr(b.value)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="tl-card p-5">
              <h3 className="inline-flex items-center gap-2 font-display text-base font-semibold">
                <Users className="h-4 w-4" /> Travelers
              </h3>
              <ul className="mt-3 space-y-3">
                {[
                  { name: "Arjun Sharma", role: "Owner" },
                  { name: "Priya R.", role: "Editor" },
                  { name: "Karan M.", role: "Viewer" },
                ].map((p) => (
                  <li key={p.name} className="flex items-center gap-3">
                    <img src={`https://i.pravatar.cc/80?u=${p.name}`} alt="" className="h-9 w-9 rounded-full object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border py-2 text-sm font-semibold hover:bg-secondary">
                <Share2 className="h-4 w-4" /> Invite traveler
              </button>
            </section>

            <Link
              to="/share/$tripId"
              params={{ tripId: trip.id }}
              className="flex items-center justify-between rounded-2xl border border-primary-soft bg-primary-soft/50 p-4 transition hover:bg-primary-soft"
            >
              <div>
                <p className="font-display text-sm font-semibold">Public preview</p>
                <p className="text-xs text-muted-foreground">See the read-only share page.</p>
              </div>
              <Eye className="h-5 w-5 text-primary" />
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon, label, value, accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string; value: string; accent?: "success";
}) {
  return (
    <div className="tl-card p-4">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className={`font-display text-lg font-bold ${accent === "success" ? "text-success" : "text-foreground"}`}>{value}</p>
        </div>
      </div>
    </div>
  );
}
