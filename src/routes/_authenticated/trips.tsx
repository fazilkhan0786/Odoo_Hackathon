import { createFileRoute, Link } from "@tanstack/react-router";
import { Filter, LayoutGrid, List, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useMemo } from "react";
import { TripCard } from "@/components/trips/TripCard";
import { useTrips } from "@/hooks/useData";
import type { TripStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/_authenticated/trips")({
  head: () => ({
    meta: [
      { title: "My Trips — Traveloop" },
      { name: "description", content: "All your trips in one place. Plan, organize and create memories." },
    ],
  }),
  component: TripsPage,
});

const tripStatuses: TripStatus[] = ["Upcoming", "Planning", "Draft", "Completed"];
const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "soon", label: "Coming Soon" },
  { value: "name", label: "Name (A-Z)" },
];

function TripsPage() {
  const { data: trips = [] } = useTrips();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterStatus, setFilterStatus] = useState<TripStatus | "All">("All");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter and sort
  const filtered = useMemo(() => {
    let result = trips;

    // Apply status filter
    if (filterStatus !== "All") {
      result = result.filter(t => t.status === filterStatus);
    }

    // Apply sorting
    switch (sortBy) {
      case "oldest":
        result.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
        break;
      case "soon":
        result.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
        result = result.filter(t => t.status !== "Completed");
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
      default:
        result.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
        break;
    }

    return result;
  }, [trips, filterStatus, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedTrips = filtered.slice(startIdx, startIdx + itemsPerPage);

  const handlePrevPage = () => setCurrentPage(Math.max(1, currentPage - 1));
  const handleNextPage = () => setCurrentPage(Math.min(totalPages, currentPage + 1));
  const handlePageClick = (page: number) => setCurrentPage(page);

  return (
    <div className="px-6 py-6 lg:px-10 lg:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">My Trips</h1>
          <p className="mt-1 text-muted-foreground">
            All your trips in one place. Plan, organize and create memories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative group">
            <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-medium text-foreground hover:bg-secondary">
              <Filter className="h-4 w-4" /> {filterStatus === "All" ? "All Trips" : filterStatus}
            </button>
            <div className="absolute right-0 top-12 w-40 rounded-xl border border-border bg-popover shadow-lift hidden group-hover:block z-50">
              <button onClick={() => { setFilterStatus("All"); setCurrentPage(1); }} className={`block w-full px-4 py-2 text-left text-sm hover:bg-secondary ${filterStatus === "All" ? "bg-primary-soft text-primary font-semibold" : "text-foreground"}`}>All Trips</button>
              {tripStatuses.map(status => (
                <button
                  key={status}
                  onClick={() => { setFilterStatus(status); setCurrentPage(1); }}
                  className={`block w-full px-4 py-2 text-left text-sm hover:bg-secondary ${filterStatus === status ? "bg-primary-soft text-primary font-semibold" : "text-foreground"}`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="relative group">
            <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-medium text-foreground hover:bg-secondary">
              Sort by: {sortOptions.find(o => o.value === sortBy)?.label}
            </button>
            <div className="absolute right-0 top-12 w-48 rounded-xl border border-border bg-popover shadow-lift hidden group-hover:block z-50">
              {sortOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { setSortBy(opt.value); setCurrentPage(1); }}
                  className={`block w-full px-4 py-2 text-left text-sm hover:bg-secondary ${sortBy === opt.value ? "bg-primary-soft text-primary font-semibold" : "text-foreground"}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="inline-flex h-10 items-center rounded-xl border border-border bg-card p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition ${viewMode === "grid" ? "bg-primary-soft text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition ${viewMode === "list" ? "bg-primary-soft text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <section className={`mt-6 ${viewMode === "grid" ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "space-y-3"}`}>
        {paginatedTrips.map((t) => (
          <div key={t.id} className={viewMode === "list" ? "tl-card" : undefined}>
            <TripCard trip={t} />
          </div>
        ))}

        {paginatedTrips.length === 0 && (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground mb-4">No trips found. Create your first trip to get started!</p>
            <Link
              to="/trips/new"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              <Plus className="h-4 w-4" /> Plan New Trip
            </Link>
          </div>
        )}

        <Link
          to="/trips/new"
          className={`${viewMode === "grid" ? "tl-card tl-card-hover flex min-h-[360px] flex-col items-center justify-center gap-3 border-dashed bg-secondary/40 text-center" : ""}`}
        >
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
            <Plus className="h-7 w-7" />
          </span>
          <p className="font-display text-lg font-semibold text-primary">Plan New Trip</p>
          <p className="max-w-[180px] text-sm text-muted-foreground">
            Start planning your next adventure now.
          </p>
        </Link>
      </section>

      <footer className="mt-8 flex items-center justify-between text-sm text-muted-foreground">
        <p>Showing {startIdx + 1} to {Math.min(startIdx + itemsPerPage, filtered.length)} of {filtered.length} trips</p>
        <nav className="inline-flex items-center gap-2">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => handlePageClick(pageNum)}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold ${
                  currentPage === pageNum
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card hover:bg-secondary"
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          {totalPages > 5 && <span className="px-2">...</span>}
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      </footer>
    </div>
  );
}
