import { Link, useRouterState } from "@tanstack/react-router";
import {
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

function NavLink({ item }: { item: Item }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const active = pathname === item.to || pathname.startsWith(item.to + "/");
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      className={[
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-all",
        active
          ? "bg-sidebar-active text-sidebar-active-foreground shadow-sm"
          : "text-sidebar-foreground hover:bg-secondary hover:text-foreground",
      ].join(" ")}
    >
      <Icon className={["h-[18px] w-[18px]", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"].join(" ")} />
      <span>{item.label}</span>
    </Link>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex w-[260px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar h-screen sticky top-0">
      <div className="px-6 pt-6 pb-4">
        <Logo />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        <div className="flex flex-col gap-1">
          {main.map((i) => (
            <NavLink key={i.to} item={i} />
          ))}
        </div>
        <div className="my-4 border-t border-sidebar-border" />
        <div className="flex flex-col gap-1">
          {secondary.map((i) => (
            <NavLink key={i.to} item={i} />
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-sidebar-border bg-primary-soft/60 p-4">
          <div className="flex items-start gap-3">
            <div>
              <p className="font-display text-base font-semibold text-foreground leading-tight">
                Plan smarter.
                <br />
                Travel better.
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Build the perfect itinerary with ease.
              </p>
            </div>
            <div className="text-2xl">🧳</div>
          </div>
          <Link
            to="/trips/new"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-hover"
          >
            <Plane className="h-4 w-4" />
            Plan New Trip
          </Link>
        </div>
      </nav>

      <div className="flex items-center gap-3 border-t border-sidebar-border px-4 py-4">
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{currentUser.name}</p>
          <p className="truncate text-xs text-muted-foreground">{currentUser.email}</p>
        </div>
      </div>
    </aside>
  );
}
