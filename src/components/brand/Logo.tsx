import { Link } from "@tanstack/react-router";

export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Link to="/dashboard" className="flex items-center gap-2 select-none">
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-primary">
        <span className="absolute inset-1 rounded-full bg-primary/15" />
        <span className="absolute -bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full bg-primary shadow" />
      </span>
      {!collapsed && (
        <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
          trave<span className="text-primary">loop</span>
        </span>
      )}
    </Link>
  );
}
