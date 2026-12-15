import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";

const navigation = [
  { to: "/", label: "Acasă" },
  { to: "/masini", label: "Mașini" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-muted/15 bg-ink/95 text-ink-foreground backdrop-blur-xl">
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Logo inverted />
        <nav className="hidden items-center gap-9 md:flex" aria-label="Navigare principală">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="relative py-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink-foreground"
              activeProps={{ className: "text-ink-foreground after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/masini"
          className="hidden rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 md:inline-flex"
        >
          Explorează anunțurile
        </Link>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-ink-muted/25 text-ink-foreground md:hidden"
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-ink-muted/15 bg-ink px-4 py-4 md:hidden" aria-label="Navigare mobilă">
          <div className="container-site flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="border-b border-ink-muted/10 py-4 text-sm font-semibold text-ink-muted"
                activeProps={{ className: "text-ink-foreground" }}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
