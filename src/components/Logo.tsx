import { Link } from "@tanstack/react-router";
import { Gauge } from "lucide-react";

interface LogoProps {
  inverted?: boolean;
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label="MASINI HUNEDOARA — Acasă">
      <span className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground transition-transform group-hover:-rotate-3">
        <Gauge className="size-5" strokeWidth={2.2} />
      </span>
      <span className="leading-none">
        <span className={`heading-display block text-[1.35rem] ${inverted ? "text-ink-foreground" : "text-foreground"}`}>
          MASINI <span className="text-primary">HUNEDOARA</span>
        </span>
        <span className={`mt-1 block text-[0.58rem] font-bold tracking-[0.24em] ${inverted ? "text-ink-muted" : "text-muted-foreground"}`}>
          AUTO DIN JUDEȚUL HUNEDOARA
        </span>
      </span>
    </Link>
  );
}
