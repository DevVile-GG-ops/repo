import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, CarFront, Fuel, Gauge, Settings2 } from "lucide-react";
import { formatNumber, formatPrice, primaryImage } from "@/lib/car-utils";
import { carImageUrl } from "@/lib/supabase";
import type { CarWithImages } from "@/types/car";

export function CarCard({ car }: { car: CarWithImages }) {
  const image = primaryImage(car);

  return (
    <article className="card-premium group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
      <Link to="/masini/$slug" params={{ slug: car.slug }} className="block" aria-label={`Vezi ${car.title}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
          {image ? (
            <img
              src={carImageUrl(image.storage_path)}
              alt={image.alt_text || car.title}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">
              <CarFront className="size-10" strokeWidth={1.4} />
              <span className="text-xs">Fotografiile urmează să fie adăugate</span>
            </div>
          )}
          <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[0.68rem] font-extrabold uppercase tracking-wider ${car.status === "sold" ? "bg-destructive text-destructive-foreground" : "bg-success text-success-foreground"}`}>
            {car.status === "sold" ? "Vândută" : "Disponibilă"}
          </span>
        </div>
        <div className="p-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{car.brand}</p>
          <div className="mt-1 flex items-start justify-between gap-3">
            <h3 className="heading-display text-2xl leading-tight text-card-foreground">{car.title}</h3>
            <ArrowUpRight className="mt-1 size-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-primary">{formatPrice(car.price, car.currency)}</p>
          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3 border-t pt-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-2"><CalendarDays className="size-4 text-foreground" />{car.year}</span>
            <span className="flex items-center gap-2"><Gauge className="size-4 text-foreground" />{formatNumber(car.mileage)} km</span>
            <span className="flex items-center gap-2"><Fuel className="size-4 text-foreground" />{car.fuel}</span>
            <span className="flex items-center gap-2"><Settings2 className="size-4 text-foreground" />{car.transmission}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
