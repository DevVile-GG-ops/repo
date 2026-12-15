import { ImagePlus, LoaderCircle, Star, Trash2, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { createCar, deleteCarImage, setPrimaryCarImage, updateCar, uploadCarImages } from "@/lib/cars";
import { carToValues, emptyCarValues } from "@/lib/car-values";
import { sortImages } from "@/lib/car-utils";
import { carImageUrl } from "@/lib/supabase";
import { CURRENCIES, FUEL_TYPES, TRANSMISSIONS, type CarFormValues, type CarImage, type CarWithImages } from "@/types/car";

interface CarFormProps {
  open: boolean;
  car: CarWithImages | null;
  onClose: () => void;
  onSaved: () => Promise<void>;
}

export function CarForm({ open, car, onClose, onSaved }: CarFormProps) {
  const [values, setValues] = useState<CarFormValues>(emptyCarValues);
  const [files, setFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [imageBusy, setImageBusy] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setValues(car ? carToValues(car) : emptyCarValues());
    setFiles([]);
    setError("");
  }, [open, car]);

  if (!open) return null;

  const update = <K extends keyof CarFormValues>(key: K, value: CarFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    let savedCar: CarWithImages;
    try {
      savedCar = car ? { ...car, ...values } : await createCar(values);
      if (car) await updateCar(car.id, values);
      const nextOrder = car?.car_images.length ? Math.max(...car.car_images.map((image) => image.sort_order)) + 1 : 0;
      if (files.length) {
        try {
          await uploadCarImages(savedCar.id, files, values.title, nextOrder);
        } catch (uploadError) {
          await onSaved();
          toast.error(uploadError instanceof Error ? `Anunțul a fost salvat, dar fotografiile nu: ${uploadError.message}` : "Anunțul a fost salvat, dar fotografiile nu au fost încărcate.");
          onClose();
          return;
        }
      }
      await onSaved();
      toast.success(car ? "Anunțul a fost actualizat." : "Anunțul a fost adăugat.");
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Salvarea nu a reușit.");
    } finally {
      setSaving(false);
    }
  };

  const removeImage = async (image: CarImage) => {
    if (!window.confirm("Ștergi definitiv această fotografie?")) return;
    setImageBusy(image.id);
    try {
      await deleteCarImage(image);
      await onSaved();
      toast.success("Fotografia a fost ștearsă.");
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Fotografia nu a putut fi ștearsă.");
    } finally {
      setImageBusy("");
    }
  };

  const makePrimary = async (image: CarImage) => {
    if (!car) return;
    setImageBusy(image.id);
    try {
      await setPrimaryCarImage(car.id, image.id);
      await onSaved();
      toast.success("Fotografia principală a fost schimbată.");
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Modificarea nu a reușit.");
    } finally {
      setImageBusy("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/80 p-3 backdrop-blur-sm md:p-8">
      <section role="dialog" aria-modal="true" aria-labelledby="car-form-title" className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-card shadow-2xl">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-card px-5 py-4 md:px-8">
          <div><p className="text-xs font-bold uppercase tracking-widest text-primary">Gestionare anunț</p><h2 id="car-form-title" className="heading-display mt-1 text-3xl">{car ? "Editează mașina" : "Adaugă o mașină"}</h2></div>
          <button type="button" onClick={onClose} disabled={saving} className="grid size-10 place-items-center rounded-lg bg-secondary text-muted-foreground hover:text-foreground" aria-label="Închide formularul"><X className="size-5" /></button>
        </header>
        <form onSubmit={save} className="space-y-8 p-5 md:p-8">
          <section>
            <h3 className="heading-display text-xl">Informații generale</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <label className="sm:col-span-2 lg:col-span-3"><span className="field-label">Titlu anunț</span><input className="field-control" required maxLength={140} value={values.title} onChange={(event) => update("title", event.target.value)} placeholder="Ex. BMW Seria 3 320d xDrive" /></label>
              <label><span className="field-label">Marcă</span><input className="field-control" required value={values.brand} onChange={(event) => update("brand", event.target.value)} /></label>
              <label><span className="field-label">Model</span><input className="field-control" required value={values.model} onChange={(event) => update("model", event.target.value)} /></label>
              <label><span className="field-label">An fabricație</span><input className="field-control" required type="number" min="1900" max={new Date().getFullYear() + 1} value={values.year} onChange={(event) => update("year", Number(event.target.value))} /></label>
              <label><span className="field-label">Preț</span><input className="field-control" required type="number" min="0" step="1" value={values.price} onChange={(event) => update("price", Number(event.target.value))} /></label>
              <label><span className="field-label">Monedă</span><select className="field-control" value={values.currency} onChange={(event) => update("currency", event.target.value as CarFormValues["currency"])}>{CURRENCIES.map((currency) => <option key={currency}>{currency}</option>)}</select></label>
              <label><span className="field-label">Kilometraj (km)</span><input className="field-control" required type="number" min="0" value={values.mileage} onChange={(event) => update("mileage", Number(event.target.value))} /></label>
              <label><span className="field-label">Combustibil</span><select className="field-control" value={values.fuel} onChange={(event) => update("fuel", event.target.value as CarFormValues["fuel"])}>{FUEL_TYPES.map((fuel) => <option key={fuel}>{fuel}</option>)}</select></label>
              <label><span className="field-label">Capacitate motor (cm³)</span><input className="field-control" required type="number" min="0" value={values.engine_capacity} onChange={(event) => update("engine_capacity", Number(event.target.value))} /></label>
              <label><span className="field-label">Cutie de viteze</span><select className="field-control" value={values.transmission} onChange={(event) => update("transmission", event.target.value as CarFormValues["transmission"])}>{TRANSMISSIONS.map((transmission) => <option key={transmission}>{transmission}</option>)}</select></label>
              <label><span className="field-label">Putere (CP)</span><input className="field-control" required type="number" min="1" value={values.power} onChange={(event) => update("power", Number(event.target.value))} /></label>
              <label><span className="field-label">Status</span><select className="field-control" value={values.status} onChange={(event) => update("status", event.target.value as CarFormValues["status"])}><option value="available">Disponibilă</option><option value="sold">Vândută</option></select></label>
            </div>
          </section>

          <section>
            <h3 className="heading-display text-xl">Descriere</h3>
            <label className="mt-4 block"><span className="sr-only">Descrierea completă</span><textarea className="field-control min-h-36 resize-y" required minLength={20} value={values.description} onChange={(event) => update("description", event.target.value)} placeholder="Dotări, istoric, stare tehnică și alte informații utile…" /></label>
          </section>

          <section>
            <h3 className="heading-display text-xl">Date de contact</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label><span className="field-label">Nume contact</span><input className="field-control" required value={values.contact_name} onChange={(event) => update("contact_name", event.target.value)} /></label>
              <label><span className="field-label">Telefon</span><input className="field-control" required type="tel" value={values.contact_phone} onChange={(event) => update("contact_phone", event.target.value)} placeholder="+40 7xx xxx xxx" /></label>
            </div>
          </section>

          <section>
            <h3 className="heading-display text-xl">Fotografii</h3>
            {car && sortImages(car.car_images).length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {sortImages(car.car_images).map((image) => (
                  <div key={image.id} className="overflow-hidden rounded-xl border bg-secondary/40">
                    <div className="relative aspect-[4/3]"><img src={carImageUrl(image.storage_path)} alt={image.alt_text} className="size-full object-cover" />{image.is_primary && <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-[0.65rem] font-bold text-primary-foreground"><Star className="size-3 fill-current" /> Principală</span>}</div>
                    <div className="flex gap-2 p-2">
                      <button type="button" disabled={imageBusy === image.id || image.is_primary} onClick={() => void makePrimary(image)} className="flex-1 rounded-md bg-card px-2 py-2 text-[0.68rem] font-bold disabled:opacity-45">Setează principală</button>
                      <button type="button" disabled={imageBusy === image.id} onClick={() => void removeImage(image)} className="grid size-8 place-items-center rounded-md bg-destructive/10 text-destructive" aria-label={`Șterge ${image.alt_text}`}><Trash2 className="size-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed bg-secondary/40 px-5 py-8 text-center transition-colors hover:border-primary">
              <ImagePlus className="size-7 text-primary" /><span className="mt-3 text-sm font-bold">Alege una sau mai multe fotografii</span><span className="mt-1 text-xs text-muted-foreground">JPG, PNG sau WebP · maximum 8 MB per fotografie</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(event) => setFiles(Array.from(event.target.files ?? []))} />
            </label>
            {files.length > 0 && <p className="mt-3 text-xs font-medium text-muted-foreground">{files.length} {files.length === 1 ? "fotografie selectată" : "fotografii selectate"}: {files.map((file) => file.name).join(", ")}</p>}
          </section>

          <label className="flex items-start gap-3 rounded-xl bg-secondary/60 p-4"><input type="checkbox" className="mt-1 size-4 accent-primary" checked={values.published} onChange={(event) => update("published", event.target.checked)} /><span><span className="block text-sm font-bold">Publică anunțul</span><span className="mt-1 block text-xs leading-5 text-muted-foreground">Dacă este retras, anunțul rămâne vizibil doar în dashboard.</span></span></label>

          {error && <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}
          <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} disabled={saving} className="rounded-lg border px-6 py-3 text-sm font-bold">Renunță</button>
            <button type="submit" disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-7 py-3 text-sm font-bold text-primary-foreground disabled:opacity-60">{saving && <LoaderCircle className="size-4 animate-spin" />}{saving ? "Se salvează…" : car ? "Salvează modificările" : "Adaugă anunțul"}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
