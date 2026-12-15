import { CarFront, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { sortImages } from "@/lib/car-utils";
import { carImageUrl } from "@/lib/supabase";
import type { CarImage } from "@/types/car";

export function CarGallery({ images, title }: { images: CarImage[]; title: string }) {
  const sorted = sortImages(images);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = sorted[activeIndex];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (sorted.length < 2) return;
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index - 1 + sorted.length) % sorted.length);
      if (event.key === "ArrowRight") setActiveIndex((index) => (index + 1) % sorted.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sorted.length]);

  if (!active) {
    return (
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-xl bg-secondary text-muted-foreground">
        <CarFront className="size-14" strokeWidth={1.3} />
        <p className="text-sm">Fotografiile nu sunt disponibile încă.</p>
      </div>
    );
  }

  const previous = () => setActiveIndex((index) => (index - 1 + sorted.length) % sorted.length);
  const next = () => setActiveIndex((index) => (index + 1) % sorted.length);

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink">
        <img key={active.id} src={carImageUrl(active.storage_path)} alt={active.alt_text || title} className="animate-fade-up size-full object-contain" />
        {sorted.length > 1 && (
          <>
            <button type="button" onClick={previous} className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/80 text-ink-foreground backdrop-blur transition-colors hover:bg-primary" aria-label="Fotografia anterioară"><ChevronLeft className="size-6" /></button>
            <button type="button" onClick={next} className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/80 text-ink-foreground backdrop-blur transition-colors hover:bg-primary" aria-label="Fotografia următoare"><ChevronRight className="size-6" /></button>
            <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-ink-foreground">{activeIndex + 1} / {sorted.length}</span>
          </>
        )}
      </div>
      {sorted.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-2" aria-label="Miniaturi fotografii">
          {sorted.map((image, index) => (
            <button key={image.id} type="button" onClick={() => setActiveIndex(index)} className={`relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${index === activeIndex ? "border-primary" : "border-transparent opacity-65 hover:opacity-100"}`} aria-label={`Afișează fotografia ${index + 1}`} aria-pressed={index === activeIndex}>
              <img src={carImageUrl(image.storage_path)} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
