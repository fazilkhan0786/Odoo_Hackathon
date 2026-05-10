import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Search, FileText, Plane, Shirt, Smartphone, Sparkles, Heart, Package } from "lucide-react";
import { type PackingItem } from "@/lib/mock-data-extra";
import { usePackingList, useUpdatePackingItem, useAddPackingItem } from "@/hooks/useData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/packing")({
  head: () => ({
    meta: [
      { title: "Packing List — Traveloop" },
      { name: "description", content: "Smart packing checklist organized by category." },
    ],
  }),
  component: PackingPage,
});

const icons: Record<PackingItem["category"], React.ComponentType<{ className?: string }>> = {
  Documents: FileText,
  Clothing: Shirt,
  Electronics: Smartphone,
  Toiletries: Sparkles,
  Health: Heart,
  Misc: Package,
};

function PackingPage() {
  const { data: items = [] } = usePackingList("global");
  const updateItem = useUpdatePackingItem();
  const addItem = useAddPackingItem();
  const [q, setQ] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeCategoryForAdd, setActiveCategoryForAdd] = useState<PackingItem["category"] | null>(null);
  const [newItemLabel, setNewItemLabel] = useState("");
  const [newItemQty, setNewItemQty] = useState("1");

  const filtered = useMemo(
    () => items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase())),
    [items, q]
  );

  const grouped = useMemo(() => {
    const g: Record<string, PackingItem[]> = {};
    for (const i of filtered) (g[i.category] ||= []).push(i);
    return g;
  }, [filtered]);

  const total = items.length;
  const done = items.filter((i) => i.done).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const toggle = (id: string, currentDone: boolean) => {
    updateItem.mutate({ tripId: "global", itemId: id, done: !currentDone });
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemLabel || !activeCategoryForAdd) return;

    addItem.mutate({
      tripId: "global",
      item: {
        label: newItemLabel,
        category: activeCategoryForAdd,
        done: false,
        qty: newItemQty ? parseInt(newItemQty) : undefined,
      }
    }, {
      onSuccess: () => {
        setNewItemLabel("");
        setNewItemQty("1");
        setActiveCategoryForAdd(null);
        setShowAddModal(false);
      }
    });
  };

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Packing List</h1>
          <p className="mt-1 text-muted-foreground">Stay organized — never forget the essentials.</p>
        </div>
        <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
          <DialogTrigger asChild>
            <button
              onClick={() => setActiveCategoryForAdd(null)}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
            >
              <Plus className="h-4 w-4" /> Add Item
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Packing Item</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddItem} className="mt-4 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">Category</label>
                <select
                  value={activeCategoryForAdd || ""}
                  onChange={(e) => setActiveCategoryForAdd(e.target.value as PackingItem["category"])}
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                >
                  <option value="" disabled>Select Category</option>
                  <option value="Documents">Documents</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Toiletries">Toiletries</option>
                  <option value="Health">Health</option>
                  <option value="Misc">Misc</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">Item Name</label>
                <input
                  required
                  value={newItemLabel}
                  onChange={(e) => setNewItemLabel(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  placeholder="e.g. Passport"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">Quantity (optional)</label>
                <input
                  type="number"
                  min="1"
                  value={newItemQty}
                  onChange={(e) => setNewItemQty(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  placeholder="1"
                />
              </div>
              <button
                type="submit"
                className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
              >
                Add Item
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </header>

      {/* Progress hero */}
      <section className="mt-6 overflow-hidden rounded-3xl border border-border bg-gradient-to-r from-primary to-primary-hover p-6 text-primary-foreground shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm opacity-80">Europe Summer Escape</p>
            <h2 className="mt-1 font-display text-2xl font-bold">{done} of {total} packed</h2>
            <p className="mt-1 text-sm opacity-90">
              {pct === 100 ? "All set — bon voyage! ✈️" : `${100 - pct}% to go before take-off`}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Plane className="h-10 w-10 opacity-90" />
            <div className="relative h-20 w-20">
              <svg viewBox="0 0 36 36" className="h-20 w-20 -rotate-90">
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15.9155" fill="none" stroke="white" strokeWidth="3"
                  strokeDasharray={`${pct}, 100`} strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold">
                {pct}%
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
        </div>
      </section>

      {/* Search */}
      <div className="mt-6 flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search items…"
            className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Categories */}
      <section className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(grouped).map(([cat, list]) => {
          const Icon = icons[cat as PackingItem["category"]];
          const cdone = list.filter((i) => i.done).length;
          return (
            <article key={cat} className="tl-card p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold">{cat}</h3>
                    <p className="text-xs text-muted-foreground">{cdone}/{list.length} packed</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-success">
                  {Math.round((cdone / list.length) * 100)}%
                </span>
              </div>

              <ul className="mt-4 space-y-1">
                {list.map((i) => (
                  <li key={i.id}>
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-secondary/60">
                      <input
                        type="checkbox"
                        checked={i.done}
                        onChange={() => toggle(i.id, i.done)}
                        className="h-4 w-4 accent-primary"
                      />
                      <span className={`flex-1 text-sm ${i.done ? "text-muted-foreground line-through" : "text-foreground"}`}>
                        {i.label}
                      </span>
                      {i.qty && (
                        <span className="text-xs font-medium text-muted-foreground">×{i.qty}</span>
                      )}
                    </label>
                  </li>
                ))}
              </ul>

              <Dialog>
                <DialogTrigger asChild>
                  <button
                    onClick={() => setActiveCategoryForAdd(cat as PackingItem["category"])}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border py-2 text-xs font-medium text-muted-foreground hover:border-primary hover:text-primary transition"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add to {cat.toLowerCase()}
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Add to {cat}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddItem} className="mt-4 space-y-4">
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-foreground">Item Name</label>
                      <input
                        required
                        value={newItemLabel}
                        onChange={(e) => setNewItemLabel(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                        placeholder="e.g. Extra socks"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-foreground">Quantity (optional)</label>
                      <input
                        type="number"
                        min="1"
                        value={newItemQty}
                        onChange={(e) => setNewItemQty(e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                        placeholder="1"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
                    >
                      Add Item
                    </button>
                  </form>
                </DialogContent>
              </Dialog>
            </article>
          );
        })}
      </section>
    </div>
  );
}
