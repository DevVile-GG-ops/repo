import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <main className="container-site flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <p className="heading-display text-8xl text-primary">404</p>
      <h1 className="heading-display mt-4 text-4xl">Pagina nu există</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">Adresa accesată nu este disponibilă sau pagina a fost mutată.</p>
      <Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"><ArrowLeft className="size-4" /> Înapoi acasă</Link>
    </main>
  );
}
