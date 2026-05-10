import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bell,
  ChevronDown,
  Search,
  Menu,
  User,
  Settings,
  LogOut,
  HelpCircle,
  Plane,
  Sparkles,
  Wallet,
  Users,
} from "lucide-react";
import { MobileNav } from "./MobileNav";
import { useTrips } from "@/hooks/useData";
import { destinations } from "@/lib/mock-data";
import { activities } from "@/lib/mock-data-extra";

type Notif = {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  when: string;
  unread?: boolean;
  tone: "primary" | "accent" | "success";
};

const initialNotifs: Notif[] = [
  { id: "1", icon: Plane, title: "Trip starts in 4 days", body: "Europe Summer Escape — final packing checklist", when: "2h ago", unread: true, tone: "primary" },
  { id: "2", icon: Users, title: "Priya joined your trip", body: "She accepted your invite to Bali Bliss", when: "Yesterday", unread: true, tone: "success" },
  { id: "3", icon: Wallet, title: "Budget at 60%", body: "You've used ₹95k of ₹150k for May", when: "2 days ago", unread: true, tone: "accent" },
  { id: "4", icon: Sparkles, title: "New activity ideas", body: "5 hand-picked spots for Paris", when: "3 days ago", tone: "primary" },
];

const toneMap = {
  primary: "bg-primary-soft text-primary",
  accent: "bg-accent-soft text-accent-foreground",
  success: "bg-success-soft text-success",
} as const;

export function Topbar() {
  const [navOpen, setNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifs, setNotifs] = useState<Notif[]>(initialNotifs);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const { data: trips = [] } = useTrips();

  // outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchFocused(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const unread = notifs.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifs(notifs.map((n) => ({ ...n, unread: false })));
  };

  const filteredTrips = trips.filter(t => t.name.toLowerCase().includes(searchQ.toLowerCase()));
  const filteredDests = destinations.filter(d => d.name.toLowerCase().includes(searchQ.toLowerCase()));
  const filteredActs = activities.filter(a => a.title.toLowerCase().includes(searchQ.toLowerCase()));
  const hasSearchResults = searchQ.length > 0 && (filteredTrips.length > 0 || filteredDests.length > 0 || filteredActs.length > 0);
  
  const handleMarkAllRead = () => {
    // Mark all notifications as read (in a real app, this would update state)
    notifs.forEach(n => { n.unread = false; });
    // Force re-render by toggling notifOpen
    setNotifOpen(false);
    setNotifOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/80 px-4 py-3 backdrop-blur-md lg:px-6">
        <button
          onClick={() => setNavOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-secondary lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div ref={searchRef} className="relative flex-1 max-w-2xl mx-auto">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            placeholder="Search cities, activities, or trips…"
            className="h-11 w-full rounded-xl border border-border bg-card pl-11 pr-4 text-sm text-foreground shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
          {searchFocused && searchQ.length > 0 && (
            <div className="absolute top-[calc(100%+8px)] left-0 right-0 rounded-2xl border border-border bg-popover p-2 shadow-lift z-50 max-h-[400px] overflow-y-auto animate-in fade-in slide-in-from-top-2">
              {!hasSearchResults ? (
                <div className="p-4 text-center text-sm text-muted-foreground">No results found for "{searchQ}"</div>
              ) : (
                <div className="space-y-4 py-2">
                  {filteredTrips.length > 0 && (
                    <div>
                      <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Your Trips</div>
                      {filteredTrips.map(t => (
                        <Link key={t.id} to="/trips/$tripId" params={{ tripId: t.id }} onClick={() => setSearchFocused(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-secondary">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-primary"><Plane className="h-4 w-4" /></span>
                          <span className="text-sm font-medium">{t.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                  {filteredDests.length > 0 && (
                    <div>
                      <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Destinations</div>
                      {filteredDests.map(d => (
                        <Link key={d.id} to="/explore" onClick={() => setSearchFocused(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-secondary">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent"><MapPin className="h-4 w-4" /></span>
                          <span className="text-sm font-medium">{d.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                  {filteredActs.length > 0 && (
                    <div>
                      <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Activities</div>
                      {filteredActs.map(a => (
                        <Link key={a.id} to="/explore" onClick={() => setSearchFocused(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-secondary">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-success-soft text-success"><Sparkles className="h-4 w-4" /></span>
                          <span className="text-sm font-medium">{a.title} <span className="text-muted-foreground ml-1">in {a.city}</span></span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => { setNotifOpen((v) => !v); setMenuOpen(false); }}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unread > 0 && (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
                {unread}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-[360px] origin-top-right rounded-2xl border border-border bg-popover shadow-lift animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <p className="font-display font-semibold">Notifications</p>
                <button
                  onClick={handleMarkAllRead}
                  className="text-xs font-semibold text-primary hover:text-primary-hover transition"
                >
                  Mark all read
                </button>
              </div>
              <ul className="max-h-[420px] overflow-y-auto py-1">
                {notifs.map((n) => (
                  <li key={n.id}>
                    <button className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-secondary/60">
                      <span className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${toneMap[n.tone]}`}>
                        <n.icon className="h-4 w-4" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-foreground truncate">{n.title}</p>
                          {n.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">{n.body}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">{n.when}</p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border p-2">
                <Link
                  to="/notifications"
                  className="block w-full rounded-lg py-2 text-sm font-semibold text-primary hover:bg-primary-soft transition text-center"
                >
                  View all notifications
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div ref={menuRef} className="relative">
          <button
            onClick={() => { setMenuOpen((v) => !v); setNotifOpen(false); }}
            className="flex items-center gap-2 rounded-full pl-1 pr-3 py-1 transition hover:bg-secondary"
          >
            <img src={"https://i.pravatar.cc/150?u=manav"} alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-card" />
            <span className="hidden text-sm font-semibold text-foreground sm:inline">Manav</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-[260px] origin-top-right rounded-2xl border border-border bg-popover shadow-lift animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <img src={"https://i.pravatar.cc/150?u=manav"} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">Manav Modi</p>
                  <p className="truncate text-xs text-muted-foreground">manav@traveloop.app</p>
                </div>
              </div>
              <div className="p-1.5">
                <MenuItem to="/profile" icon={User} label="Profile" />
                <MenuItem to="/settings" icon={Settings} label="Settings" />
                <MenuItem to="/help" icon={HelpCircle} label="Help & Support" />
              </div>
              <div className="border-t border-border p-1.5">
                <Link
                  to="/login"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4" /> Sign Out
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      <MobileNav open={navOpen} onClose={() => setNavOpen(false)} />
    </>
  );
}

function MenuItem({
  to, icon: Icon, label,
}: { to: string; icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
    >
      <Icon className="h-4 w-4 text-muted-foreground" /> {label}
    </Link>
  );
}
