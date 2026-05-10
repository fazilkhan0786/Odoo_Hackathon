import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Trash2, GripVertical, CalendarDays, MoreHorizontal } from "lucide-react";
import { Stop } from "@/lib/mock-data";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

interface StopItemProps {
  stop: Stop;
  index: number;
  onDelete: (id: string) => void;
}

export function StopItem({ stop, index, onDelete }: StopItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: stop.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : "auto",
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li ref={setNodeRef} style={style} className="relative flex gap-4 py-5">
      {/* index + drag */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground ring-4 ring-card">
          {index + 1}
        </span>
        <button
          className="text-muted-foreground/60 hover:text-muted-foreground cursor-grab active:cursor-grabbing"
          aria-label="Drag"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 items-stretch gap-4 rounded-2xl bg-card border border-transparent hover:border-border transition-colors">
        <img
          src={stop.cover}
          alt={stop.city}
          className="h-24 w-32 shrink-0 rounded-xl object-cover"
          loading="lazy"
        />

        <div className="min-w-0 flex-1 py-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-semibold text-foreground">
                {stop.city}, {stop.country} <span className="ml-1">{stop.flag}</span>
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5" />
                {stop.startDate} – {stop.endDate} ({stop.nights} Nights)
              </p>
              <p className="mt-1.5 max-w-md text-sm text-muted-foreground truncate">
                {stop.description}
              </p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex flex-col items-end justify-center gap-2 pr-1">
          <p className="text-xs text-muted-foreground">
            Activities <span className="ml-1 font-semibold text-foreground">{stop.activitiesCount}</span>
          </p>
          <div className="flex -space-x-2">
            {stop.activityImages?.slice(0, 4).map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt=""
                className="h-9 w-9 rounded-full border-2 border-card object-cover"
                loading="lazy"
              />
            ))}
            {stop.activitiesCount > 4 && (
              <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border-2 border-card bg-secondary px-1.5 text-xs font-semibold text-foreground">
                +{stop.activitiesCount - 4}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end justify-between py-1 pr-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onDelete(stop.id)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" /> Delete Stop
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Est. Cost</p>
            <p className="font-display text-lg font-bold text-success">{inr(stop.estCost)}</p>
          </div>
        </div>
      </div>
    </li>
  );
}
