import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Pencil, Plane, Wallet, CalendarDays, Globe2, Trophy } from "lucide-react";
import { currentUser } from "@/lib/mock-data";
import { userStats, userBadges } from "@/lib/mock-data-extra";
import { TripCard } from "@/components/trips/TripCard";
import { useTrips } from "@/hooks/useData";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Traveloop" },
      { name: "description", content: "Your travel story, stats and badges." },
    ],
  }),
  component: ProfilePage,
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function ProfilePage() {
  const { data: trips = [] } = useTrips();
  const past = trips.filter((t) => t.status === "Completed");

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      {/* Cover */}
      <section className="relative overflow-hidden rounded-3xl border border-border shadow-card">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600&h=400&fit=crop&auto=format&q=70"
          alt="" className="h-44 w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-transparent to-accent/30" />
      </section>

      {/* Identity card */}
      <section className="-mt-16 px-4 lg:px-8">
        <div className="tl-card flex flex-wrap items-center gap-6 p-6">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="h-24 w-24 rounded-2xl object-cover ring-4 ring-card"
          />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl font-bold tracking-tight">{currentUser.name}</h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                <Trophy className="h-3 w-3" /> Pro Traveler
              </span>
            </div>
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> Bengaluru, India · joined Mar 2024
            </p>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              "Collecting sunsets, train rides and street food across the world. Always planning the next escape."
            </p>
          </div>
          <Link
            to="/settings"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground hover:bg-secondary"
          >
            <Pencil className="h-4 w-4" /> Edit Profile
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatTile icon={Globe2} label="Countries" value={userStats.countries.toString()} />
        <StatTile icon={MapPin} label="Cities" value={userStats.cities.toString()} />
        <StatTile icon={Plane} label="Trips" value={userStats.trips.toString()} />
        <StatTile icon={CalendarDays} label="Days Traveled" value={userStats.daysTraveled.toString()} />
        <StatTile icon={Wallet} label="Total Spend" value={inr(userStats.totalSpend)} />
      </section>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        {/* Past trips */}
        <section>
          <h2 className="mb-4 font-display text-xl font-semibold">Past Adventures</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {past.map((t) => <TripCard key={t.id} trip={t} />)}
          </div>
        </section>

        {/* Badges */}
        <aside className="space-y-5">
          <section className="tl-card p-5">
            <h3 className="font-display text-base font-semibold">Badges Earned</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {userBadges.map((b) => (
                <li key={b.id} className="rounded-xl border border-border bg-secondary/40 p-3 text-center">
                  <div className="text-3xl">{b.emoji}</div>
                  <p className="mt-1 font-display text-sm font-semibold">{b.label}</p>
                  <p className="text-[10px] text-muted-foreground">{b.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="tl-card p-5">
            <h3 className="font-display text-base font-semibold">Travel Style</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {["🍜 Foodie", "📸 Photography", "⛰️ Mountains", "🏖️ Beaches", "🏛️ Culture", "🎒 Backpacking"].map((s) => (
                <li key={s} className="tl-chip">{s}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}

function StatTile({
  icon: Icon, label, value,
}: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="tl-card p-5">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-3 font-display text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
