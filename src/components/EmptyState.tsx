import { CarFront, SearchX } from "lucide-react";

interface EmptyStateProps {
  filtered?: boolean;
  onReset?: () => void;
}

export function EmptyState({ filtered = false, onReset }: EmptyStateProps) {
  const Icon = filtered ? SearchX : CarFront;
  return (
    <div className="card-premium flex min-h-72 flex-col items-center justify-center px-6 py-12 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-accent text-accent-foreground">
        <Icon className="size-7" />
      </span>
      <h3 className="heading-display mt-5 text-2xl">{filtered ? "Niciun rezultat" : "Anunțurile apar aici"}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        {filtered
          ? "Încearcă să modifici sau să resetezi filtrele pentru a vedea mai multe mașini."
          : "Încă nu există anunțuri publicate. Mașinile adăugate din dashboard vor apărea automat aici."}
      </p>
      {filtered && onReset && (
        <button type="button" onClick={onReset} className="mt-5 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
          Resetează filtrele
        </button>
      )}
    </div>
  );
}
