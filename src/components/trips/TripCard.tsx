import { CalendarDays, Clock, MapPin, MoreHorizontal, Pencil, Eye, Copy, Download, Share2, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { Trip } from "@/lib/mock-data";
import { StatusBadge } from "./StatusBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDeleteTrip, useUpdateTrip } from "@/hooks/useData";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export function TripCard({ trip }: { trip: Trip }) {
  const completed = trip.status === "Completed";
  const [showDropdown, setShowDropdown] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  
  const [editName, setEditName] = useState(trip.name);
  const [editBudget, setEditBudget] = useState(trip.budget.toString());
  
  const deleteTrip = useDeleteTrip();
  const updateTrip = useUpdateTrip();

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName || !editBudget) return;
    updateTrip.mutate({ id: trip.id, data: { name: editName, budget: Number(editBudget) } }, {
      onSuccess: () => setShowEdit(false)
    });
  };

  return (
    <article className="tl-card tl-card-hover overflow-hidden flex flex-col">
      <div className="relative h-44 overflow-hidden">
        <img
          src={trip.cover}
          alt={trip.name}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <StatusBadge status={trip.status} />
          <DropdownMenu open={showDropdown} onOpenChange={setShowDropdown}>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-card/90 text-muted-foreground shadow-sm backdrop-blur transition hover:text-foreground">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem asChild>
                <Link
                  to="/trips/$tripId"
                  params={{ tripId: trip.id }}
                  className="flex items-center gap-2"
                >
                  <Share2 className="h-4 w-4" /> Share
                </Link>
              </DropdownMenuItem>
              {completed && (
                <DropdownMenuItem asChild>
                  <Link
                    to="/trips/new"
                    className="flex items-center gap-2"
                  >
                    <Copy className="h-4 w-4" /> Duplicate
                  </Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem asChild>
                <button className="flex w-full items-center gap-2">
                  <Download className="h-4 w-4" /> Export
                </button>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <button 
                  onClick={() => deleteTrip.mutate(trip.id)}
                  className="flex w-full items-center gap-2 text-destructive"
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex-1 p-4">
        <h3 className="font-display text-lg font-semibold text-foreground">{trip.name}</h3>

        <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <span>
            {trip.startDate} – {trip.endDate}
          </span>
        </div>

        <div className="mt-1.5 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            {trip.cities} {trip.cities === 1 ? "City" : "Cities"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {trip.days} Days
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="text-sm text-muted-foreground">
            {completed ? "Total Spent" : "Est. Budget"}
          </span>
          <span className="text-sm font-semibold text-success">
            {inr(trip.spent ?? trip.budget)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-border border-t border-border text-sm">
        <Link
          to="/trips/$tripId"
          params={{ tripId: trip.id }}
          className="flex items-center justify-center gap-1.5 py-2.5 font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
        >
          <Eye className="h-4 w-4" /> View
        </Link>
        <button
          onClick={() => setShowEdit(true)}
          className="flex items-center justify-center gap-1.5 py-2.5 font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
        >
          {completed ? <Copy className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
          {completed ? "Duplicate" : "Edit"}
        </button>
        <button className="flex items-center justify-center gap-1.5 py-2.5 font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground" onClick={() => setShowDropdown(true)}>
          <MoreHorizontal className="h-4 w-4" /> More
        </button>
      </div>

      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Trip Details</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="mt-4 space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-foreground">Trip Name</label>
              <input
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold text-foreground">Budget (₹)</label>
              <input
                required
                type="number"
                value={editBudget}
                onChange={(e) => setEditBudget(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
              />
            </div>
            <button
              type="submit"
              className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              Save Changes
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </article>
  );
}
