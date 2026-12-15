import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-md text-sm leading-7 text-ink-muted">
            Platformă locală pentru anunțuri auto publicate și administrate cu atenție, pentru cumpărători din județul Hunedoara.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm text-ink-muted">
            <MapPin className="size-4 text-primary" /> Hunedoara, România
          </p>
        </div>
        <div>
          <h2 className="heading-display text-lg">Navigare</h2>
          <div className="mt-5 flex flex-col items-start gap-3 text-sm text-ink-muted">
            <Link className="transition-colors hover:text-ink-foreground" to="/">Acasă</Link>
            <Link className="transition-colors hover:text-ink-foreground" to="/masini">Toate mașinile</Link>
            <Link className="transition-colors hover:text-ink-foreground" to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h2 className="heading-display text-lg">Găsește mașina potrivită</h2>
          <p className="mt-5 text-sm leading-6 text-ink-muted">Compară anunțurile disponibile și contactează direct vânzătorul.</p>
          <Link to="/masini" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-foreground">
            <span className="text-primary">Vezi anunțurile</span><ArrowUpRight className="size-4 text-primary" />
          </Link>
        </div>
      </div>
      <div className="border-t border-ink-muted/15">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MASINI HUNEDOARA. Toate drepturile rezervate.</p>
          <p>Anunțuri auto locale. Contact direct cu vânzătorul.</p>
        </div>
      </div>
    </footer>
  );
}
