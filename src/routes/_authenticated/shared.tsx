import { createFileRoute, Link } from "@tanstack/react-router";
import { Share2, Link2, Plus, Users, Crown, Eye, Pencil } from "lucide-react";
import { useState } from "react";
import { sharedTrips } from "@/lib/mock-data-extra";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/shared")({
  head: () => ({
    meta: [
      { title: "Shared Trips — Traveloop" },
      { name: "description", content: "Trips you collaborate on with friends and family." },
    ],
  }),
  component: SharedPage,
});

function SharedPage() {
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [joinLink, setJoinLink] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");

  const handleJoinTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinLink) return;
    alert(`Joining trip with link: ${joinLink}`);
    setJoinLink("");
    setShowJoinModal(false);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    alert(`Sent invite to: ${inviteEmail}`);
    setInviteEmail("");
    setShowInviteModal(false);
  };

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Shared Trips</h1>
          <p className="mt-1 text-muted-foreground">Plan together — every traveler stays in sync.</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}>
            <DialogTrigger asChild>
              <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-medium hover:bg-secondary transition">
                <Link2 className="h-4 w-4" /> Join via Link
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Join a Shared Trip</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleJoinTrip} className="mt-4 space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Invite Link</label>
                  <input
                    required
                    value={joinLink}
                    onChange={(e) => setJoinLink(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="Paste the trip link here"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
                >
                  Join Trip
                </button>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={showInviteModal} onOpenChange={setShowInviteModal}>
            <DialogTrigger asChild>
              <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition">
                <Share2 className="h-4 w-4" /> Invite Travelers
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Invite Travelers</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleInvite} className="mt-4 space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-foreground">Email Address</label>
                  <input
                    required
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="friend@example.com"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
                >
                  Send Invite
                </button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat label="Trips you're in" value={sharedTrips.length.toString()} icon={Users} />
        <Stat label="Active collaborators" value="6" icon={Users} />
        <Stat label="Pending invites" value="2" icon={Plus} />
      </section>

      <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {sharedTrips.map((t) => (
          <article key={t.id} className="tl-card tl-card-hover overflow-hidden">
            <div className="relative h-40 overflow-hidden">
              <img src={t.cover} alt={t.name} className="h-full w-full object-cover" loading="lazy" />
              <span className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                t.role === "Editor" ? "bg-primary text-primary-foreground" : "bg-white/90 text-foreground"
              }`}>
                {t.role === "Editor" ? <Pencil className="h-3 w-3" /> : <Eye className="h-3 w-3" />} {t.role}
              </span>
            </div>

            <div className="p-5">
              <h3 className="font-display text-lg font-semibold text-foreground">{t.name}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{t.days} Days · {t.cities} Cities · {t.updatedAt}</p>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img src={t.owner.avatar} alt={t.owner.name} className="h-7 w-7 rounded-full border-2 border-card object-cover" title={`${t.owner.name} (owner)`} />
                    {t.collaborators.slice(0, 3).map((c) => (
                      <img key={c.name} src={c.avatar} alt={c.name} className="h-7 w-7 rounded-full border-2 border-card object-cover" title={c.name} />
                    ))}
                    {t.collaborators.length > 3 && (
                      <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border-2 border-card bg-secondary px-1.5 text-[10px] font-semibold">
                        +{t.collaborators.length - 3}
                      </span>
                    )}
                  </div>
                  <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Crown className="h-3 w-3 text-accent" /> {t.owner.name}
                  </p>
                </div>
                <Link
                  to="/itinerary"
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-primary-soft px-3 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition"
                >
                  Open
                </Link>
              </div>
            </div>
          </article>
        ))}

        <Link
          to="/trips/new"
          className="tl-card flex min-h-[280px] flex-col items-center justify-center gap-3 border-dashed bg-secondary/40 text-center hover:bg-secondary/50 transition"
        >
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
            <Plus className="h-6 w-6" />
          </span>
          <p className="font-display text-lg font-semibold text-primary">Start a Shared Trip</p>
          <p className="max-w-[200px] text-sm text-muted-foreground">Invite friends to plan and edit together in real time.</p>
        </Link>
      </section>
    </div>
  );
}

function Stat({
  label, value, icon: Icon,
}: { label: string; value: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="tl-card flex items-center gap-4 p-5">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-display text-2xl font-bold text-foreground">{value}</p>
      </div>
    </div>
  );
}
