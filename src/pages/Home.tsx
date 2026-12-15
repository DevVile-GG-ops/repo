import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, CarFront, MapPin, Search, ShieldCheck, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import heroAsset from "@/assets/masini-hunedoara-hero.webp.asset.json";
import { CarCard } from "@/components/CarCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { usePublicCars } from "@/hooks/use-public-cars";

export function Home() {
  const navigate = useNavigate();
  const { cars, loading, error, reload } = usePublicCars();
  const [query, setQuery] = useState("");
  const latest = cars.slice(0, 6);
  const recommended = cars.filter((car) => car.status === "available" && car.car_images.length > 0).slice(0, 3);
  const availableCount = cars.filter((car) => car.status === "available").length;
  const brandCount = new Set(cars.map((car) => car.brand)).size;

  const search = (event: FormEvent) => {
    event.preventDefault();
    const trimmedQuery = query.trim();
    if (trimmedQuery) void navigate({ to: "/masini", search: { q: trimmedQuery } });
    else void navigate({ to: "/masini" });
  };

  return (
    <main>
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-ink text-ink-foreground">
        <div className="hero-media">
          <img src={heroAsset.url} alt="Mașină premium pe un drum din Carpați" className="animate-hero-image size-full object-cover object-center" fetchPriority="high" />
        </div>
        <div className="container-site relative z-10 py-20">
          <div className="max-w-2xl animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-ink-muted/30 bg-ink/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-muted backdrop-blur">
              <MapPin className="size-4 text-primary" /> Anunțuri auto din Hunedoara
            </p>
            <h1 className="heading-display mt-6 text-6xl leading-[0.92] sm:text-7xl lg:text-[6.5rem]">
              Găsește mașina <span className="text-primary">potrivită</span> pentru tine
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">Cele mai bune anunțuri auto din Hunedoara. Compară ofertele și discută direct cu vânzătorul.</p>
            <form onSubmit={search} className="mt-8 flex max-w-xl flex-col gap-3 rounded-xl border border-ink-muted/20 bg-ink/70 p-3 backdrop-blur-md sm:flex-row">
              <label className="relative flex-1">
                <span className="sr-only">Caută după marcă sau model</span>
                <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-muted" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} className="h-12 w-full rounded-lg border border-ink-muted/25 bg-carbon/80 pl-12 pr-4 text-sm text-ink-foreground placeholder:text-ink-muted" placeholder="Caută marcă sau model…" />
              </label>
              <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">Caută <ArrowRight className="size-4" /></button>
            </form>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link to="/masini" className="inline-flex items-center gap-2 text-sm font-bold text-ink-foreground underline decoration-primary decoration-2 underline-offset-8">Vezi toate mașinile <ArrowRight className="size-4 text-primary" /></Link>
              <span className="text-xs text-ink-muted">{availableCount} disponibile · {brandCount} mărci publicate</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-site">
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">Proaspete în catalog</p>
              <h2 className="heading-display mt-2 text-4xl sm:text-5xl">Ultimele anunțuri</h2>
            </div>
            <Link to="/masini" className="inline-flex items-center gap-2 text-sm font-bold text-foreground transition-colors hover:text-primary">Vezi tot catalogul <ArrowRight className="size-4" /></Link>
          </div>
          {loading ? <LoadingState /> : error ? (
            <div className="card-premium p-8 text-center"><p className="text-sm text-destructive">{error}</p><button type="button" onClick={() => void reload()} className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Încearcă din nou</button></div>
          ) : latest.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{latest.map((car) => <CarCard key={car.id} car={car} />)}</div>
          ) : <EmptyState />}
        </div>
      </section>

      {recommended.length > 0 && (
        <section className="section-space bg-secondary/60">
          <div className="container-site">
            <div className="mb-9">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-primary"><Sparkles className="size-4" /> Selecția noastră</p>
              <h2 className="heading-display mt-2 text-4xl sm:text-5xl">Mașini recomandate</h2>
              <p className="mt-3 text-sm text-muted-foreground">Anunțuri disponibile, cu fotografii și informații complete.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{recommended.map((car) => <CarCard key={car.id} car={car} />)}</div>
          </div>
        </section>
      )}

      <section className="border-y bg-card">
        <div className="container-site grid gap-8 py-12 md:grid-cols-3">
          {[
            { icon: BadgeCheck, title: "Informații clare", text: "Preț, specificații și fotografii într-un singur loc." },
            { icon: ShieldCheck, title: "Anunțuri administrate", text: "Publicarea este controlată pentru un catalog îngrijit." },
            { icon: CarFront, title: "Contact direct", text: "Sună sau trimite mesaj vânzătorului direct din anunț." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground"><Icon className="size-5" /></span><div><h3 className="heading-display text-xl">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div></div>
          ))}
        </div>
      </section>
    </main>
  );
}
