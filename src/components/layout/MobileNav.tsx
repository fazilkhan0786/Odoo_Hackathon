import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  X,
  LayoutDashboard,
  CalendarDays,
  Map,
  Wallet,
  Briefcase,
  StickyNote,
  Compass,
  Share2,
  User,
  Settings,
  Plane,
  HelpCircle,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { currentUser } from "@/lib/mock-data";

type Item = { to: string; label: string; icon: React.ComponentType<{ className?: string }> };

const main: Item[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/trips", label: "My Trips", icon: CalendarDays },
  { to: "/itinerary", label: "Itinerary", icon: Map },
  { to: "/budget", label: "Budget", icon: Wallet },
  { to: "/packing", label: "Packing List", icon: Briefcase },
  { to: "/notes", label: "Notes", icon: StickyNote },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/shared", label: "Shared Trips", icon: Share2 },
];

const secondary: Item[] = [
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/help", label: "Help & Support", icon: HelpCircle },
];

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close on route change
  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Lock scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />
      <aside className="absolute left-0 top-0 flex h-full w-[280px] flex-col bg-sidebar shadow-2xl animate-in slide-in-from-left">
        <div className="flex items-center justify-between px-5 py-4 border-b border-sidebar-border">
          <Logo />
          <button
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="flex flex-col gap-1">
            {main.map((i) => (
              <Row key={i.to} item={i} active={pathname === i.to || pathname.startsWith(i.to + "/")} />
            ))}
          </div>
          <div className="my-4 border-t border-sidebar-border" />
          <div className="flex flex-col gap-1">
            {secondary.map((i) => (
              <Row key={i.to} item={i} active={pathname === i.to} />
            ))}
          </div>

          <Link
            to="/trips/new"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover"
          >
            <Plane className="h-4 w-4" /> Plan New Trip
          </Link>
        </nav>

        <div className="flex items-center gap-3 border-t border-sidebar-border px-4 py-4">
          <img src={currentUser.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{currentUser.name}</p>
            <p className="truncate text-xs text-muted-foreground">{currentUser.email}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Row({ item, active }: { item: Item; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      className={[
        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition",
        active
          ? "bg-sidebar-active text-sidebar-active-foreground"
          : "text-sidebar-foreground hover:bg-secondary hover:text-foreground",
      ].join(" ")}
    >
      <Icon className={`h-[18px] w-[18px] ${active ? "text-primary" : "text-muted-foreground"}`} />
      {item.label}
    </Link>
  );
}
