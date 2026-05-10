import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Info, Image as ImageIcon, Lightbulb, X, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useCreateTrip } from "@/hooks/useData";
import { TripStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/_authenticated/trips/new")({
  head: () => ({ meta: [{ title: "Create New Trip — Traveloop" }] }),
  component: NewTrip,
});

const steps = ["Trip Details", "Add Stops", "Activities", "Review"];

function NewTrip() {
  const router = useRouter();
  const createTrip = useCreateTrip();

  const [step] = useState(0);
  const [name, setName] = useState("Europe Summer Escape");
  const [desc, setDesc] = useState(
    "A 14-day journey across some of Europe's most beautiful cities. Exploring culture, food, and breathtaking landscapes."
  );
  const [start, setStart] = useState("2025-05-12");
  const [end, setEnd] = useState("2025-05-25");
  const [type, setType] = useState<"Leisure" | "Adventure" | "Business" | "Other">("Leisure");
  const [budget, setBudget] = useState("150000");

  const handleSave = () => {
    createTrip.mutate({
      name,
      cover: "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=900&h=600&fit=crop&auto=format&q=70",
      startDate: new Date(start).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      endDate: new Date(end).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      cities: 0,
      days: Math.max(1, Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / (1000 * 3600 * 24))),
      budget: Number(budget) || 0,
      status: "Planning" as TripStatus,
    }, {
      onSuccess: () => {
        router.navigate({ to: "/trips" });
      }
    });
  };

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      <div className="tl-card overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-5 lg:px-8">
          <div className="flex items-start gap-3">
            <Link
              to="/trips"
              className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
                Create New Trip
              </h1>
              <p className="text-sm text-muted-foreground">Let's start planning your next adventure</p>
            </div>
          </div>

          <ol className="flex items-center gap-2">
            {steps.map((s, i) => {
              const active = i === step;
              const done = i < step;
              return (
                <li key={s} className="flex items-center gap-2">
                  <span
                    className={[
                      "inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition",
                      active
                        ? "bg-primary text-primary-foreground ring-4 ring-primary-soft"
                        : done
                        ? "bg-success text-success-foreground"
                        : "bg-secondary text-muted-foreground",
                    ].join(" ")}
                  >
                    {done ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                  </span>
                  <span
                    className={`hidden text-xs font-semibold sm:inline ${
                      active ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {s}
                  </span>
                  {i < steps.length - 1 && <span className="hidden h-px w-6 bg-border sm:inline-block" />}
                </li>
              );
            })}
          </ol>
        </header>

        <div className="grid grid-cols-1 gap-8 px-6 py-6 lg:grid-cols-2 lg:px-8">
          {/* LEFT */}
          <div>
            <h2 className="inline-flex items-center gap-2 font-display text-lg font-semibold text-foreground">
              <Info className="h-5 w-5 text-primary" /> Basic Information
            </h2>

            <div className="mt-5 space-y-5">
              <Field label="Trip Name" right={`${name.length}/100`}>
                <input
                  value={name}
                  maxLength={100}
                  onChange={(e) => setName(e.target.value)}
                  className="tl-input"
                />
              </Field>

              <Field label="Trip Description" right={`${desc.length}/500`}>
                <textarea
                  value={desc}
                  rows={4}
                  maxLength={500}
                  onChange={(e) => setDesc(e.target.value)}
                  className="tl-input resize-none"
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Start Date">
                  <input
                    type="date"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                    className="tl-input"
                  />
                </Field>
                <Field label="End Date">
                  <input
                    type="date"
                    value={end}
                    onChange={(e) => setEnd(e.target.value)}
                    className="tl-input"
                  />
                </Field>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-foreground">Trip Type</p>
                <div className="flex flex-wrap gap-2">
                  {(["Leisure", "Adventure", "Business", "Other"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setType(t)}
                      className={[
                        "inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition",
                        type === t
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:bg-secondary",
                      ].join(" ")}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-foreground">
                  Budget <span className="font-normal text-muted-foreground">(Optional)</span>
                </p>
                <div className="grid grid-cols-[120px_1fr] gap-3">
                  <select className="tl-input">
                    <option>INR (₹)</option>
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                  </select>
                  <input
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="tl-input"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <p className="mb-2 text-sm font-semibold text-foreground">
              Cover Photo <span className="font-normal text-muted-foreground">(Optional)</span>
            </p>
            <div className="relative h-72 overflow-hidden rounded-2xl border border-border">
              <img
                src="https://images.unsplash.com/photo-1499678329028-101435549a4e?w=900&h=600&fit=crop&auto=format&q=70"
                alt=""
                className="h-full w-full object-cover"
              />
              <button className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 text-sm font-semibold text-foreground shadow backdrop-blur hover:bg-card">
                <ImageIcon className="h-4 w-4" /> Change Photo
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-primary-soft bg-primary-soft/50 p-4">
              <p className="inline-flex items-center gap-2 font-display font-semibold text-foreground">
                <Lightbulb className="h-4 w-4 text-accent" /> Tips for a great trip
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {[
                  "Give your trip a catchy name",
                  "Add a cover photo to make it personal",
                  "Set a realistic budget to plan better",
                  "You can always edit these details later",
                ].map((t) => (
                  <li key={t} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <footer className="flex items-center justify-between border-t border-border px-6 py-5 lg:px-8">
          <Link
            to="/trips"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground hover:bg-secondary"
          >
            <X className="h-4 w-4" /> Cancel
          </Link>
          <button onClick={handleSave} className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow hover:bg-primary-hover">
            Save & Continue <ArrowRight className="h-4 w-4" />
          </button>
        </footer>
      </div>

      <style>{`.tl-input{width:100%;height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--color-border);background:var(--color-card);color:var(--color-foreground);font-size:14px;outline:none;transition:.15s} .tl-input:focus{border-color:var(--color-primary);box-shadow:0 0 0 3px color-mix(in oklab, var(--color-primary) 18%, transparent)} textarea.tl-input{height:auto;padding:12px 14px}`}</style>
    </div>
  );
}

function Field({
  label,
  children,
  right,
}: {
  label: string;
  children: React.ReactNode;
  right?: string;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">{label}</span>
        {right && <span className="text-xs text-muted-foreground">{right}</span>}
      </div>
      {children}
    </label>
  );
}
