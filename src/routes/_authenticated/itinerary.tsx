import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  ChevronRight,
  Eye,
  MapPin,
  MoreHorizontal,
  Plus,
  Save,
  Wallet,
  Lightbulb,
  X,
  Pencil,
} from "lucide-react";
import { budgetBreakdown } from "@/lib/mock-data";
import { DonutChart } from "@/components/charts/DonutChart";
import { useStops, useUpdateStops, useAddStop } from "@/hooks/useData";
import { StopItem } from "@/components/trips/StopItem";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/itinerary")({
  head: () => ({
    meta: [
      { title: "Itinerary Builder — Traveloop" },
      { name: "description", content: "Add cities, stay duration and activities to build your perfect trip." },
    ],
  }),
  component: Itinerary,
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function Itinerary() {
  const tripId = "europe-summer-escape"; // Using a hardcoded trip id for this iteration
  const { data: stops = [] } = useStops(tripId);
  const updateStops = useUpdateStops();
  const addStop = useAddStop();

  const [showAddStopModal, setShowAddStopModal] = useState(false);
  const [newStopCity, setNewStopCity] = useState("");
  const [newStopCountry, setNewStopCountry] = useState("");
  const [newStopDays, setNewStopDays] = useState("3");

  const totalBudget = 125000;
  const totalActivities = stops.reduce((s, x) => s + x.activitiesCount, 0);
  const totalDays = 14;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = stops.findIndex((s) => s.id === active.id);
      const newIndex = stops.findIndex((s) => s.id === over.id);

      const newStops = arrayMove(stops, oldIndex, newIndex);
      updateStops.mutate({ tripId, stops: newStops });
    }
  }

  const handleAddStop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStopCity || !newStopCountry || !newStopDays) return;

    addStop.mutate({
      tripId,
      stop: {
        city: newStopCity,
        country: newStopCountry,
        flag: "🌍",
        cover: `https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop&auto=format&q=70`,
        startDate: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
        endDate: new Date(Date.now() + parseInt(newStopDays) * 24 * 60 * 60 * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
        nights: parseInt(newStopDays),
        description: `Visit ${newStopCity}, ${newStopCountry}`,
        activitiesCount: 0,
        estCost: 0,
        activityImages: [],
      }
    }, {
      onSuccess: () => {
        setShowAddStopModal(false);
        setNewStopCity("");
        setNewStopCountry("");
        setNewStopDays("3");
      }
    });
  };

  const handleSaveTrip = () => {
    // We already save changes instantly on re-order and add, so we just show a toast/success message here
    // We could use sonner/toast here, but an alert works for this mock setup
    alert("Trip saved successfully! All your stops and activities are synced.");
  };

  const handlePreview = () => {
    // Navigate to trip detail page
    window.location.href = `/trips/europe-summer-escape`;
  };

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      {/* Breadcrumb + actions */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1 text-sm text-muted-foreground">
            <Link to="/trips" className="inline-flex items-center gap-1 hover:text-foreground">
              <ArrowLeft className="h-3.5 w-3.5" /> My Trips
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground">Europe Summer Escape</span>
          </nav>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground">
            Itinerary Builder
          </h1>
          <p className="mt-1 text-muted-foreground">
            Add cities, stay duration and activities to build your perfect trip.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePreview}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground hover:bg-secondary transition"
          >
            <Eye className="h-4 w-4" /> Preview Itinerary
          </button>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground transition">
            <MoreHorizontal className="h-4 w-4" />
          </button>
          <button
            onClick={handleSaveTrip}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover transition"
          >
            <Save className="h-4 w-4" /> Save Trip
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
        {/* MAIN COLUMN */}
        <section className="tl-card p-5 lg:p-6">
          {/* Trip meta strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <Meta icon={CalendarDays} label="Trip Duration" value="12 May – 25 May 2025 (14 Days)" />
              <Meta icon={MapPin} label="Total Stops" value={`${stops.length} Cities`} />
              <Meta icon={Wallet} label="Est. Budget" value={inr(totalBudget)} valueAccent />
            </div>
            <Dialog open={showAddStopModal} onOpenChange={setShowAddStopModal}>
              <DialogTrigger asChild>
                <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-primary bg-card px-4 text-sm font-semibold text-primary hover:bg-primary-soft transition">
                  <Plus className="h-4 w-4" /> Add Stop
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add New Stop</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddStop} className="mt-4 space-y-4">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-foreground">City</label>
                    <input
                      required
                      value={newStopCity}
                      onChange={(e) => setNewStopCity(e.target.value)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                      placeholder="e.g. Paris"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-foreground">Country</label>
                    <input
                      required
                      value={newStopCountry}
                      onChange={(e) => setNewStopCountry(e.target.value)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                      placeholder="e.g. France"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-foreground">Duration (nights)</label>
                    <input
                      required
                      type="number"
                      min="1"
                      value={newStopDays}
                      onChange={(e) => setNewStopDays(e.target.value)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
                  >
                    Add Stop
                  </button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stop list */}
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <ol className="relative mt-2">
              <span
                aria-hidden
                className="absolute left-[35px] top-12 bottom-20 w-px bg-border"
              />
              <SortableContext items={stops.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                {stops.map((s, i) => (
                  <StopItem 
                    key={s.id} 
                    stop={s} 
                    index={i} 
                    onDelete={(id) => {
                      updateStops.mutate({ tripId, stops: stops.filter(stop => stop.id !== id) });
                    }}
                  />
                ))}
              </SortableContext>
            </ol>
          </DndContext>

          <Dialog>
            <DialogTrigger asChild>
              <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-secondary/40 py-4 text-sm font-semibold text-primary transition hover:bg-primary-soft">
                <Plus className="h-4 w-4" /> Add another stop
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Stop</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddStop} className="mt-4 space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">City</label>
                  <input
                    required
                    value={newStopCity}
                    onChange={(e) => setNewStopCity(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="e.g. Paris"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Country</label>
                  <input
                    required
                    value={newStopCountry}
                    onChange={(e) => setNewStopCountry(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="e.g. France"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Duration (nights)</label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={newStopDays}
                    onChange={(e) => setNewStopDays(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
                >
                  Add Stop
                </button>
              </form>
            </DialogContent>
          </Dialog>

          <p className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <Lightbulb className="h-3.5 w-3.5 text-accent" />
            Tip: Drag and drop to reorder your stops
          </p>
        </section>

        {/* RIGHT SIDEBAR */}
        <aside className="space-y-5">
          <section className="tl-card overflow-hidden p-3">
            <h3 className="px-2 pt-2 font-display text-base font-semibold">Trip Overview</h3>
            <div className="relative mt-3 h-40 overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=500&fit=crop&auto=format&q=70"
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <p className="font-display text-base font-semibold inline-flex items-center gap-2">
                  Europe Summer Escape <Pencil className="h-3.5 w-3.5 opacity-80" />
                </p>
                <p className="text-xs text-white/85">14 Days • 5 Cities</p>
              </div>
            </div>
          </section>

          <section className="tl-card p-5">
            <h3 className="font-display text-base font-semibold">Itinerary Summary</h3>
            <ul className="mt-3 space-y-3 text-sm">
              <SummaryRow icon={CalendarDays} label="Total Duration" value={`${totalDays} Days`} />
              <SummaryRow icon={MapPin} label="Total Stops" value={`${stops.length} Cities`} />
              <SummaryRow icon={Eye} label="Total Activities" value={`${totalActivities} Activities`} />
              <SummaryRow
                icon={Wallet}
                label="Est. Total Cost"
                value={inr(totalBudget)}
                valueClassName="text-success"
              />
            </ul>
          </section>

          <section className="tl-card p-5">
            <h3 className="font-display text-base font-semibold">Budget Breakdown</h3>
            <div className="mt-3 flex items-center gap-3">
              <DonutChart
                data={budgetBreakdown}
                size={150}
                thickness={18}
                centerLabel={inr(totalBudget)}
                centerSub="Total Budget"
              />
              <ul className="flex-1 space-y-1.5 text-xs">
                {budgetBreakdown.map((b) => (
                  <li key={b.label} className="flex items-start gap-2">
                    <span
                      className="mt-1 h-2 w-2 shrink-0 rounded-full"
                      style={{ background: b.color }}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{b.label}</p>
                      <p className="text-muted-foreground">
                        {inr(b.value)} ({Math.round((b.value / totalBudget) * 100)}%)
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/budget"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition"
            >
              View Budget Details →
            </Link>
          </section>

          <section className="relative rounded-2xl border border-primary-soft bg-primary-soft/50 p-4">
            <button className="absolute right-3 top-3 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
            <p className="inline-flex items-center gap-2 font-display text-sm font-semibold text-foreground">
              <Lightbulb className="h-4 w-4 text-accent" /> Pro Tip
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Add activities to each stop to get more accurate cost estimates.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

function Meta({
  icon: Icon,
  label,
  value,
  valueAccent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  valueAccent?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={`text-sm font-semibold ${valueAccent ? "text-success" : "text-foreground"}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  valueClassName,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <li className="flex items-center justify-between">
      <span className="inline-flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" /> {label}
      </span>
      <span className={`font-semibold text-foreground ${valueClassName ?? ""}`}>{value}</span>
    </li>
  );
}
