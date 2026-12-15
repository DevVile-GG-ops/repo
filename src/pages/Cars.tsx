import { useEffect, useMemo, useState } from "react";
import { CarCard } from "@/components/CarCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { SearchFilters } from "@/components/SearchFilters";
import { usePublicCars } from "@/hooks/use-public-cars";
import { emptyFilters, filterAndSortCars } from "@/lib/car-utils";
import type { CarFilters } from "@/types/car";

export function Cars({ initialQuery = "" }: { initialQuery?: string }) {
  const { cars, loading, error, reload } = usePublicCars();
  const [filters, setFilters] = useState<CarFilters>({ ...emptyFilters, query: initialQuery });

  useEffect(() => {
    setFilters((current) => ({ ...current, query: initialQuery }));
  }, [initialQuery]);

  const filteredCars = useMemo(() => filterAndSortCars(cars, filters), [cars, filters]);

  return (
    <main>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="container-site">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">Catalog auto Hunedoara</p>
          <h1 className="heading-display mt-3 text-5xl sm:text-6xl">Toate mașinile</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-muted">Caută după marcă și model, apoi rafinează rezultatele după preț, an, kilometraj sau transmisie.</p>
        </div>
      </section>
      <section className="container-site py-10 md:py-14">
        <SearchFilters filters={filters} onChange={setFilters} resultCount={filteredCars.length} />
        <div className="mt-8">
          {loading ? <LoadingState /> : error ? (
            <div className="card-premium p-8 text-center"><p className="text-sm text-destructive">{error}</p><button type="button" onClick={() => void reload()} className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Încearcă din nou</button></div>
          ) : filteredCars.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filteredCars.map((car) => <CarCard key={car.id} car={car} />)}</div>
          ) : <EmptyState filtered={cars.length > 0} onReset={() => setFilters(emptyFilters)} />}
        </div>
      </section>
    </main>
  );
}
