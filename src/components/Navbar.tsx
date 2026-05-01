import { Link } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/" className="text-display text-lg font-semibold tracking-tight">
          Lina<span className="text-gradient-warm"> .</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/creator"
            activeProps={{ className: "ring-1 ring-foreground/30" }}
            className="glass rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-foreground transition-all hover:scale-105 hover:shadow-glow"
          >
            Creator
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
