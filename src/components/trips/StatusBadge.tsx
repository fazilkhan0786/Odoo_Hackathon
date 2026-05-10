import type { TripStatus } from "@/lib/mock-data";

const styles: Record<TripStatus, string> = {
  Upcoming: "bg-primary-soft text-primary",
  Planning: "bg-accent-soft text-accent-foreground",
  Draft: "bg-secondary text-secondary-foreground",
  Completed: "bg-success-soft text-success",
};

export function StatusBadge({ status }: { status: TripStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
