import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { emptyFilters } from "@/lib/car-utils";
import { CURRENCIES, FUEL_TYPES, TRANSMISSIONS, type CarFilters } from "@/types/car";

interface SearchFiltersProps {
  filters: CarFilters;
  onChange: (filters: CarFilters) => void;
  resultCount: number;
}

export function SearchFilters({ filters, onChange, resultCount }: SearchFiltersProps) {
  const update = <K extends keyof CarFilters>(key: K, value: CarFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1989 }, (_, index) => currentYear + 1 - index);

  return (
    <section className="card-premium p-5 md:p-6" aria-label="Căutare și filtrare anunțuri">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground"><SlidersHorizontal className="size-5" /></span>
          <div>
            <h2 className="heading-display text-xl">Filtrează anunțurile</h2>
            <p className="text-xs text-muted-foreground">{resultCount} {resultCount === 1 ? "rezultat" : "rezultate"}</p>
          </div>
        </div>
        <button type="button" onClick={() => onChange(emptyFilters)} className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground transition-colors hover:text-primary">
          <RotateCcw className="size-4" /> Resetează
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="sm:col-span-2 lg:col-span-4">
          <span className="field-label">Marcă sau model</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input className="field-control pl-10" value={filters.query} onChange={(event) => update("query", event.target.value)} placeholder="Ex. BMW, Passat, Dacia…" />
          </span>
        </label>
        <label>
          <span className="field-label">Preț minim</span>
          <input className="field-control" type="number" min="0" value={filters.minPrice} onChange={(event) => update("minPrice", event.target.value)} placeholder="De la" />
        </label>
        <label>
          <span className="field-label">Preț maxim</span>
          <input className="field-control" type="number" min="0" value={filters.maxPrice} onChange={(event) => update("maxPrice", event.target.value)} placeholder="Până la" />
        </label>
        <label>
          <span className="field-label">Monedă</span>
          <select className="field-control" value={filters.currency} onChange={(event) => update("currency", event.target.value)}>
            <option value="">Toate</option>
            {CURRENCIES.map((currency) => <option key={currency} value={currency}>{currency}</option>)}
          </select>
        </label>
        <label>
          <span className="field-label">An fabricație</span>
          <select className="field-control" value={filters.year} onChange={(event) => update("year", event.target.value)}>
            <option value="">Orice an</option>
            {years.map((year) => <option key={year} value={year}>{year}</option>)}
          </select>
        </label>
        <label>
          <span className="field-label">Combustibil</span>
          <select className="field-control" value={filters.fuel} onChange={(event) => update("fuel", event.target.value)}>
            <option value="">Toate</option>
            {FUEL_TYPES.map((fuel) => <option key={fuel} value={fuel}>{fuel}</option>)}
          </select>
        </label>
        <label>
          <span className="field-label">Kilometraj maxim</span>
          <input className="field-control" type="number" min="0" value={filters.maxMileage} onChange={(event) => update("maxMileage", event.target.value)} placeholder="Ex. 150.000" />
        </label>
        <label>
          <span className="field-label">Transmisie</span>
          <select className="field-control" value={filters.transmission} onChange={(event) => update("transmission", event.target.value)}>
            <option value="">Toate</option>
            {TRANSMISSIONS.map((transmission) => <option key={transmission} value={transmission}>{transmission}</option>)}
          </select>
        </label>
        <label>
          <span className="field-label">Sortare</span>
          <select className="field-control" value={filters.sort} onChange={(event) => update("sort", event.target.value as CarFilters["sort"])}>
            <option value="newest">Cele mai recente</option>
            <option value="oldest">Cele mai vechi</option>
            <option value="price-asc">Preț crescător</option>
            <option value="price-desc">Preț descrescător</option>
          </select>
        </label>
      </div>
    </section>
  );
}
