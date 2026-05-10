import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, MapPin, Star, Sparkles, Plus, Check } from "lucide-react";
import { destinations } from "@/lib/mock-data";
import { activities, type Activity } from "@/lib/mock-data-extra";
import { useTrips } from "@/hooks/useData";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/explore")({
  head: () => ({
    meta: [
      { title: "Explore — Traveloop" },
      { name: "description", content: "Discover destinations and curated activities for your next trip." },
    ],
  }),
  component: ExplorePage,
});

const cats: Activity["category"][] = ["Sightseeing", "Food", "Adventure", "Culture", "Relax"];

function ExplorePage() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState<Activity["category"] | "All">("All");
  const [showAllDests, setShowAllDests] = useState(false);
  const { data: trips = [] } = useTrips();
  
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  const filteredActs = useMemo(
    () =>
      activities.filter(
        (a) =>
          (active === "All" || a.category === active) &&
          (a.title + a.city).toLowerCase().includes(q.toLowerCase())
      ),
    [q, active]
  );

  const filteredDests = useMemo(
    () => destinations.filter((d) => d.name.toLowerCase().includes(q.toLowerCase())),
    [q]
  );
  
  const displayedDests = showAllDests ? filteredDests : filteredDests.slice(0, 5);

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border shadow-card">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&h=500&fit=crop&auto=format&q=70"
          alt=""
          className="h-[240px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center gap-4 p-8 lg:p-10 max-w-2xl">
          <h1 className="font-display text-3xl lg:text-4xl font-bold text-white">
            Explore the world ✨
          </h1>
          <p className="max-w-md text-white/85">
            Hand-picked cities and activities to inspire your next adventure.
          </p>
          <div className="relative max-w-lg">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search cities or activities…"
              className="h-12 w-full rounded-2xl border border-white/20 bg-white pl-11 pr-4 text-sm shadow-lift outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold">Trending Destinations</h2>
            <p className="text-sm text-muted-foreground">Where Traveloop members are heading this season.</p>
          </div>
          {filteredDests.length > 5 && (
            <button 
              onClick={() => setShowAllDests(!showAllDests)}
              className="text-sm font-semibold text-primary hover:text-primary-hover transition"
            >
              {showAllDests ? "View less ↑" : "View all →"}
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {displayedDests.map((d) => (
            <button
              key={d.id}
              onClick={() => setQ(d.name)}
              className="group relative h-44 overflow-hidden rounded-2xl border border-border shadow-card hover:shadow-lift transition"
            >
              <img src={d.cover} alt={d.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[11px] font-semibold text-foreground">
                <Star className="h-3 w-3 fill-accent text-accent" /> {d.rating}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3 text-left">
                <p className="font-display font-semibold text-white">{d.name}</p>
                <p className="text-xs text-white/85">{d.popularity} popularity</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Activities */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">Curated Activities</h2>
            <p className="text-sm text-muted-foreground">Add any to a trip in one tap.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(["All", ...cats] as const).map((c) => (
              <button
                key={c}
                onClick={() => setActive(c as any)}
                className={`h-9 rounded-full px-3 text-xs font-semibold transition ${
                  active === c
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredActs.map((a) => (
            <article key={a.id} className="tl-card tl-card-hover overflow-hidden">
              <div className="relative h-40 overflow-hidden">
                <img src={a.cover} alt={a.title} className="h-full w-full object-cover" loading="lazy" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-foreground">
                  <Sparkles className="h-3 w-3 text-primary" /> {a.category}
                </span>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-foreground/80 px-2 py-1 text-[10px] font-semibold text-white">
                  <Star className="h-3 w-3 fill-accent text-accent" /> {a.rating}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-semibold text-foreground">{a.title}</h3>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {a.city} · {a.duration}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <p className="font-display text-base font-bold text-success">
                    {a.cost === 0 ? "Free" : "₹" + a.cost.toLocaleString("en-IN")}
                  </p>
                  <button
                    onClick={() => setSelectedActivity(a)}
                    className="inline-flex items-center gap-1 rounded-lg bg-primary-soft px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredActs.length === 0 && (
          <p className="mt-12 text-center text-sm text-muted-foreground">No activities match your filters.</p>
        )}
      </section>

      <Dialog open={!!selectedActivity} onOpenChange={(open) => !open && setSelectedActivity(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add to Trip</DialogTitle>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            <p className="text-sm text-muted-foreground">
              Select a trip to add <strong>{selectedActivity?.title}</strong> to:
            </p>
            <ul className="space-y-2">
              {trips.map(trip => (
                <li key={trip.id}>
                  <button 
                    onClick={() => {
                      alert(`Added ${selectedActivity?.title} to ${trip.name}!`);
                      setSelectedActivity(null);
                    }}
                    className="w-full flex items-center justify-between p-3 rounded-xl border border-border bg-card hover:border-primary hover:bg-primary-soft transition"
                  >
                    <span className="font-medium text-foreground">{trip.name}</span>
                    <Plus className="h-4 w-4 text-primary" />
                  </button>
                </li>
              ))}
              {trips.length === 0 && (
                <li className="text-sm text-center text-muted-foreground py-4">
                  No trips yet. Plan a new trip first!
                </li>
              )}
            </ul>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
