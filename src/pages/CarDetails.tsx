import { Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Check, Fuel, Gauge, MessageCircle, Phone, Settings2, Share2, ShieldCheck, UserRound, Zap } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { CarGallery } from "@/components/CarGallery";
import { LoadingState } from "@/components/LoadingState";
import { formatDate, formatNumber, formatPrice, whatsappUrl } from "@/lib/car-utils";
import { getPublicCar } from "@/lib/cars";
import type { CarWithImages } from "@/types/car";

export function CarDetails({ slug }: { slug: string }) {
  const [car, setCar] = useState<CarWithImages | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setCar(await getPublicCar(slug));
    } catch (caught) {
      console.error("Anunțul Supabase nu a putut fi încărcat:", caught);
      setError("Anunțul nu poate fi afișat momentan. Încearcă din nou în câteva minute.");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => { void load(); }, [load]);

  const share = async () => {
    if (!car) return;
    const data = { title: car.title, text: `${car.title} — ${formatPrice(car.price, car.currency)}`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Linkul anunțului a fost copiat.");
      }
    } catch (caught) {
      if (caught instanceof Error && caught.name === "AbortError") return;
      toast.error("Distribuirea nu a reușit. Copiază adresa din browser.");
    }
  };

  if (loading) return <main className="container-site py-20"><LoadingState label="Se încarcă detaliile mașinii…" /></main>;
  if (error) return <main className="container-site py-20"><div className="card-premium p-8 text-center"><p className="text-destructive">{error}</p><button type="button" onClick={() => void load()} className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Încearcă din nou</button></div></main>;
  if (!car) return (
    <main className="container-site py-20 text-center">
      <h1 className="heading-display text-4xl">Anunț indisponibil</h1>
      <p className="mt-3 text-muted-foreground">Acest anunț a fost retras sau adresa nu este corectă.</p>
      <Link to="/masini" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"><ArrowLeft className="size-4" /> Înapoi la mașini</Link>
    </main>
  );

  const specifications = [
    { icon: CalendarDays, label: "An fabricație", value: car.year },
    { icon: Gauge, label: "Kilometraj", value: `${formatNumber(car.mileage)} km` },
    { icon: Fuel, label: "Combustibil", value: car.fuel },
    { icon: Settings2, label: "Cutie de viteze", value: car.transmission },
    { icon: Zap, label: "Putere", value: `${formatNumber(car.power)} CP` },
    { icon: ShieldCheck, label: "Capacitate motor", value: `${formatNumber(car.engine_capacity)} cm³` },
  ];

  return (
    <main className="container-site py-8 md:py-12">
      <Link to="/masini" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-primary"><ArrowLeft className="size-4" /> Înapoi la toate mașinile</Link>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(20rem,0.8fr)]">
        <div>
          <CarGallery images={car.car_images} title={car.title} />
          <section className="card-premium mt-8 p-6 md:p-8">
            <h2 className="heading-display text-3xl">Specificații tehnice</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {specifications.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 rounded-lg bg-secondary/70 p-4"><Icon className="size-5 shrink-0 text-primary" /><div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-sm font-bold">{value}</p></div></div>
              ))}
            </div>
          </section>
          <section className="card-premium mt-6 p-6 md:p-8">
            <h2 className="heading-display text-3xl">Descriere</h2>
            <p className="mt-5 whitespace-pre-line text-sm leading-7 text-muted-foreground">{car.description}</p>
          </section>
        </div>
        <aside className="lg:sticky lg:top-28">
          <div className="card-premium p-6">
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${car.status === "sold" ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success"}`}>{car.status === "sold" ? "Vândută" : "Disponibilă"}</span>
            <h1 className="heading-display mt-4 text-4xl leading-none">{car.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{car.brand} · {car.model} · {car.year}</p>
            <p className="mt-6 text-4xl font-extrabold tracking-tight text-primary">{formatPrice(car.price, car.currency)}</p>
            <p className="mt-2 text-xs text-muted-foreground">Publicat pe {formatDate(car.created_at)}</p>
            <div className="mt-6 border-t pt-6">
              <p className="field-label">Contact vânzător</p>
              <p className="flex items-center gap-2 font-bold"><UserRound className="size-4 text-primary" />{car.contact_name}</p>
              <a href={`tel:${car.contact_phone}`} className="mt-3 block text-sm text-muted-foreground transition-colors hover:text-primary">{car.contact_phone}</a>
            </div>
            <div className="mt-6 space-y-3">
              <a href={`tel:${car.contact_phone}`} className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3.5 text-sm font-extrabold text-primary-foreground transition-colors hover:bg-primary/90"><Phone className="size-5" /> SUNĂ ACUM</a>
              <a href={whatsappUrl(car.contact_phone, car.title)} target="_blank" rel="noreferrer" className="flex w-full items-center justify-center gap-2 rounded-lg bg-success px-5 py-3.5 text-sm font-extrabold text-success-foreground transition-opacity hover:opacity-90"><MessageCircle className="size-5" /> WhatsApp</a>
              <button type="button" onClick={() => void share()} className="flex w-full items-center justify-center gap-2 rounded-lg border bg-card px-5 py-3 text-sm font-bold transition-colors hover:bg-secondary"><Share2 className="size-4" /> Distribuie anunțul</button>
            </div>
          </div>
          <div className="mt-4 flex gap-3 rounded-xl bg-secondary/70 p-4 text-xs leading-5 text-muted-foreground"><Check className="size-5 shrink-0 text-success" /><p>Verifică mașina și documentele înainte de orice plată. Nu trimite avansuri fără o întâlnire.</p></div>
        </aside>
      </div>
    </main>
  );
}
