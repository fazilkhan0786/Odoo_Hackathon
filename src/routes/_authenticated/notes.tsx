import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Search, Pin, Tag } from "lucide-react";
import { type Note } from "@/lib/mock-data-extra";
import { useNotes, useAddNote } from "@/hooks/useData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/notes")({
  head: () => ({
    meta: [
      { title: "Notes — Traveloop" },
      { name: "description", content: "Capture ideas, reminders and travel research in one place." },
    ],
  }),
  component: NotesPage,
});

const colorMap: Record<Note["color"], string> = {
  blue: "bg-primary-soft border-primary/20",
  amber: "bg-accent-soft border-accent/30",
  green: "bg-success-soft border-success/20",
  violet: "bg-[oklch(0.95_0.05_300)] border-[oklch(0.7_0.15_300)]/30",
  pink: "bg-[oklch(0.96_0.04_350)] border-[oklch(0.7_0.15_350)]/30",
};

const colors: Note["color"][] = ["blue", "amber", "green", "violet", "pink"];

function NotesPage() {
  const { data: dbNotes = [] } = useNotes();
  const addNote = useAddNote();

  const [q, setQ] = useState("");
  const [showNewNoteModal, setShowNewNoteModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newColor, setNewColor] = useState<Note["color"]>("blue");

  const list = useMemo(
    () => dbNotes.filter((n) => (n.title + n.body + n.tags.join(" ")).toLowerCase().includes(q.toLowerCase())),
    [q, dbNotes]
  );
  const pinned = list.filter((n) => n.pinned);
  const others = list.filter((n) => !n.pinned);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    addNote.mutate({
      title: newTitle,
      body: newBody,
      color: newColor,
      updatedAt: "just now",
      tags: [],
      pinned: false,
    }, {
      onSuccess: () => {
        setNewTitle("");
        setNewBody("");
        setNewColor("blue");
        setShowNewNoteModal(false);
      }
    });
  };

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Notes</h1>
          <p className="mt-1 text-muted-foreground">
            Capture ideas, reminders and travel research — synced across your trips.
          </p>
        </div>
        <Dialog open={showNewNoteModal} onOpenChange={setShowNewNoteModal}>
          <DialogTrigger asChild>
            <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition">
              <Plus className="h-4 w-4" /> New Note
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Note</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddNote} className="mt-4 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">Title</label>
                <input
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  placeholder="Note title"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">Content</label>
                <textarea
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  className="flex min-h-32 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  placeholder="What do you want to remember?"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-foreground">Color</label>
                <div className="flex gap-2">
                  {colors.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNewColor(c)}
                      className={`h-8 w-8 rounded-lg border-2 transition ${newColor === c ? "border-foreground" : "border-transparent"} ${colorMap[c].split(" ")[0]}`}
                      title={c}
                    />
                  ))}
                </div>
              </div>
              <button
                type="submit"
                className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
              >
                Create Note
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </header>

      <div className="mt-6 max-w-md relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search notes & tags…"
          className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {pinned.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <Pin className="h-3.5 w-3.5" /> Pinned
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pinned.map((n) => <NoteCard key={n.id} n={n} />)}
          </div>
        </section>
      )}

      <section className="mt-8">
        {pinned.length > 0 && (
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">All notes</h2>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((n) => <NoteCard key={n.id} n={n} />)}

          <button 
            onClick={() => setShowNewNoteModal(true)}
            className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-secondary/30 text-muted-foreground transition hover:border-primary hover:text-primary hover:bg-primary-soft/20"
          >
            <Plus className="h-6 w-6" />
            <span className="text-sm font-semibold">Add a note</span>
          </button>
        </div>
        {list.length === 0 && (
          <p className="mt-12 text-center text-sm text-muted-foreground">No notes match your search.</p>
        )}
      </section>
    </div>
  );
}

function NoteCard({ n }: { n: Note }) {
  return (
    <article className={`group relative rounded-2xl border p-5 shadow-sm transition hover:shadow-lift ${colorMap[n.color]}`}>
      {n.pinned && (
        <Pin className="absolute right-3 top-3 h-4 w-4 fill-foreground/10 text-foreground/60" />
      )}
      <h3 className="font-display text-base font-semibold text-foreground pr-6">{n.title}</h3>
      <p className="mt-2 line-clamp-4 text-sm text-foreground/75">{n.body}</p>

      {n.trip && (
        <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-foreground/70">
          ✈️ {n.trip}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {n.tags.map((t) => (
            <span key={t} className="inline-flex items-center gap-1 rounded-full bg-card/70 px-2 py-0.5 text-[10px] font-medium text-foreground/70">
              <Tag className="h-2.5 w-2.5" /> {t}
            </span>
          ))}
        </div>
        <span className="text-[11px] text-foreground/55">{n.updatedAt}</span>
      </div>
    </article>
  );
}
