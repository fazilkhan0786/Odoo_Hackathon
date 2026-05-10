import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Filter, TrendingDown, TrendingUp, Wallet, ArrowUpRight, Download } from "lucide-react";
import { monthlySpend } from "@/lib/mock-data-extra";
import { DonutChart } from "@/components/charts/DonutChart";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState, useMemo } from "react";
import { useTrips, useExpenses, useAddExpense } from "@/hooks/useData";

export const Route = createFileRoute("/_authenticated/budget")({
  head: () => ({
    meta: [
      { title: "Budget — Traveloop" },
      { name: "description", content: "Track expenses, monitor spend and stay on budget across all your trips." },
    ],
  }),
  component: BudgetPage,
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function BudgetPage() {
  const { data: trips = [] } = useTrips();
  const { data: expenses = [] } = useExpenses();
  const addExpense = useAddExpense();
  const [open, setOpen] = useState(false);
  const [filterCat, setFilterCat] = useState("All");

  // Form states
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<"Stay" | "Transport" | "Activities" | "Food" | "Other">("Food");
  const [tripId, setTripId] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount || !tripId) return;
    const selectedTrip = trips.find(t => t.id === tripId);
    
    addExpense.mutate({
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      trip: selectedTrip ? selectedTrip.name : tripId,
      category,
      description: desc,
      amount: Number(amount),
      paidBy: "You",
    }, {
      onSuccess: () => {
        setOpen(false);
        setDesc("");
        setAmount("");
      }
    });
  };

  const total = trips.reduce((s, t) => s + (t.budget || 0), 0);
  const spent = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = Math.max(0, total - spent);
  const pct = total > 0 ? Math.round((spent / total) * 100) : 0;

  const computedMonthlySpend = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const now = new Date();
    const result = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      result.push({ m: months[d.getMonth()], v: 0, monthIndex: d.getMonth(), year: d.getFullYear() });
    }
    expenses.forEach(e => {
      const d = new Date(e.date);
      if (isNaN(d.getTime())) return;
      const m = result.find(r => r.monthIndex === d.getMonth() && r.year === d.getFullYear());
      if (m) m.v += e.amount;
    });
    return result;
  }, [expenses]);
  
  const maxMonth = Math.max(...computedMonthlySpend.map((m) => m.v), 100);

  // Compute budget breakdown by category
  const categories: Record<string, { value: number; color: string }> = {
    Stay: { value: 0, color: "var(--color-success)" },
    Transport: { value: 0, color: "var(--color-primary)" },
    Activities: { value: 0, color: "oklch(0.65 0.2 300)" },
    Food: { value: 0, color: "var(--color-accent)" },
    Other: { value: 0, color: "oklch(0.55 0.03 257)" },
  };

  expenses.forEach((e) => {
    if (categories[e.category]) {
      categories[e.category].value += e.amount;
    } else {
      categories["Other"].value += e.amount;
    }
  });

  const budgetBreakdown = Object.entries(categories)
    .filter(([_, data]) => data.value > 0)
    .map(([label, data]) => ({ label, ...data }));

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Budget</h1>
          <p className="mt-1 text-muted-foreground">Track expenses, monitor spend and stay on budget.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              // Generate CSV content
              const headers = ["Date", "Description", "Trip", "Category", "Paid By", "Amount"];
              const rows = expenses.map(e => [
                e.date,
                e.description,
                e.trip,
                e.category,
                e.paidBy,
                e.amount.toString()
              ]);
              
              const csvContent = [
                headers.join(","),
                ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
              ].join("\n");
              
              // Create blob and download
              const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
              const link = document.createElement("a");
              link.href = URL.createObjectURL(blob);
              link.download = `traveloop-expenses-${new Date().toISOString().split('T')[0]}.csv`;
              link.click();
            }}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-medium hover:bg-secondary transition"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
          
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">
                <Plus className="h-4 w-4" /> Add Expense
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Expense</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAdd} className="mt-4 space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Trip</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    value={tripId}
                    onChange={(e) => setTripId(e.target.value)}
                    required
                  >
                    <option value="" disabled>Select Trip</option>
                    {trips.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Description</label>
                  <input
                    required
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="e.g. Dinner at Ammoudi Bay"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-foreground">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    >
                      <option value="Stay">Stay</option>
                      <option value="Transport">Transport</option>
                      <option value="Activities">Activities</option>
                      <option value="Food">Food</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-foreground">Amount (₹)</label>
                    <input
                      required
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  Save Expense
                </button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {/* Stat tiles */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile label="Total Budget" value={inr(total)} icon={Wallet} accent="primary" />
        <StatTile label="Spent" value={inr(spent)} sub={`${pct}% of budget`} icon={TrendingUp} accent="accent" />
        <StatTile label="Remaining" value={inr(remaining)} sub="Keep going!" icon={TrendingDown} accent="success" />
        <StatTile label="Avg / Day" value={inr(Math.round(spent / 14))} sub="14 active days" icon={Wallet} accent="secondary" />
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        {/* Main */}
        <div className="space-y-6 min-w-0">
          {/* Progress bar */}
          <section className="tl-card p-5">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-lg font-semibold">Overall Progress</h2>
              <p className="text-sm text-muted-foreground">{inr(spent)} / {inr(total)}</p>
            </div>
            <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>Started</span>
              <span className="font-semibold text-foreground">{pct}% used</span>
              <span>Budget</span>
            </div>
          </section>

          {/* Monthly chart */}
          <section className="tl-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Monthly Spend</h2>
              <button className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Last 6 months <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 flex h-48 items-end gap-3">
              {computedMonthlySpend.map((m) => (
                <div key={m.m} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-primary to-primary/40 transition-all hover:from-primary-hover"
                      style={{ height: `${(m.v / maxMonth) * 100}%` }}
                      title={inr(m.v)}
                    />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">{m.m}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Expenses table */}
          <section className="tl-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h2 className="font-display text-lg font-semibold">Recent Expenses</h2>
              <div className="relative group">
                <button className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm hover:bg-secondary">
                  <Filter className="h-4 w-4" /> {filterCat === "All" ? "Filter" : filterCat}
                </button>
                <div className="absolute right-0 top-11 w-40 rounded-xl border border-border bg-popover shadow-lift hidden group-hover:block z-50">
                  {["All", "Stay", "Transport", "Activities", "Food", "Other"].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setFilterCat(cat)}
                      className={`block w-full px-4 py-2 text-left text-sm hover:bg-secondary ${filterCat === cat ? "bg-primary-soft text-primary font-semibold" : "text-foreground"}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 text-left font-medium">Date</th>
                    <th className="px-5 py-3 text-left font-medium">Description</th>
                    <th className="px-5 py-3 text-left font-medium">Trip</th>
                    <th className="px-5 py-3 text-left font-medium">Category</th>
                    <th className="px-5 py-3 text-left font-medium">Paid by</th>
                    <th className="px-5 py-3 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.filter(e => filterCat === "All" || e.category === filterCat).map((e) => (
                    <tr key={e.id} className="border-t border-border hover:bg-secondary/40">
                      <td className="px-5 py-3 text-muted-foreground">{e.date}</td>
                      <td className="px-5 py-3 font-medium text-foreground">{e.description}</td>
                      <td className="px-5 py-3 text-muted-foreground">{e.trip}</td>
                      <td className="px-5 py-3">
                        <span className="tl-chip">{e.category}</span>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">{e.paidBy}</td>
                      <td className="px-5 py-3 text-right font-display font-bold text-foreground">{inr(e.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <section className="tl-card p-5">
            <h3 className="font-display text-base font-semibold">By Category</h3>
            <div className="mt-3 flex items-center gap-3">
              <DonutChart data={budgetBreakdown} centerLabel={inr(total)} centerSub="Total" size={160} />
              <ul className="flex-1 space-y-1.5 text-xs">
                {budgetBreakdown.map((b) => (
                  <li key={b.label} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: b.color }} />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{b.label}</p>
                      <p className="text-muted-foreground">{inr(b.value)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="tl-card p-5">
            <h3 className="font-display text-base font-semibold">By Trip</h3>
            <ul className="mt-3 space-y-3">
              {trips.slice(0, 4).map((t) => {
                const ts = t.spent ?? Math.round(t.budget * 0.6);
                const p = Math.min(100, Math.round((ts / t.budget) * 100));
                return (
                  <li key={t.id}>
                    <div className="flex items-baseline justify-between text-sm">
                      <Link to="/trips" className="font-medium text-foreground hover:text-primary">{t.name}</Link>
                      <span className="text-xs text-muted-foreground">{inr(ts)} / {inr(t.budget)}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${p}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-2xl border border-success-soft bg-success-soft/40 p-4">
            <p className="font-display text-sm font-semibold">You're on track ✨</p>
            <p className="mt-1 text-xs text-muted-foreground">
              You've used {pct}% of your total travel budget. Keep an eye on dining-out spend in Paris.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

function StatTile({
  label, value, sub, icon: Icon, accent,
}: {
  label: string; value: string; sub?: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: "primary" | "accent" | "success" | "secondary";
}) {
  const map = {
    primary: "bg-primary-soft text-primary",
    accent: "bg-accent-soft text-accent-foreground",
    success: "bg-success-soft text-success",
    secondary: "bg-secondary text-muted-foreground",
  } as const;
  return (
    <div className="tl-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${map[accent]}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 font-display text-2xl font-bold text-foreground">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}
