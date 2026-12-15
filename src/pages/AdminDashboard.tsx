import { Link, useNavigate } from "@tanstack/react-router";
import { CarFront, CheckCircle2, Eye, EyeOff, FileImage, Image, LoaderCircle, LogOut, Pencil, Plus, ShieldCheck, Trash2, XCircle } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { CarForm } from "@/components/CarForm";
import { LoadingState } from "@/components/LoadingState";
import { Logo } from "@/components/Logo";
import { getAdminSession, signOutAdmin } from "@/lib/admin-auth";
import { deleteCar, listAdminCars, updateCar } from "@/lib/cars";
import { carToValues } from "@/lib/car-values";
import { formatPrice } from "@/lib/car-utils";
import type { CarWithImages } from "@/types/car";

export function AdminDashboard() {
  const navigate = useNavigate();
  const [cars, setCars] = useState<CarWithImages[]>([]);
  const [email, setEmail] = useState("");
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<CarWithImages | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CarWithImages | null>(null);
  const [busyId, setBusyId] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setCars(await listAdminCars());
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Anunțurile nu au putut fi încărcate.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const check = async () => {
      try {
        const session = await getAdminSession();
        if (!active) return;
        if (!session) {
          await navigate({ to: "/" });
          return;
        }
        setEmail(session.user.email ?? "Administrator");
        setAuthorized(true);
        await reload();
      } catch (caught) {
        toast.error(caught instanceof Error ? caught.message : "Verificarea accesului a eșuat.");
        if (active) await navigate({ to: "/" });
      } finally {
        if (active) setChecking(false);
      }
    };
    void check();
    return () => { active = false; };
  }, [navigate, reload]);

  const quickUpdate = async (car: CarWithImages, changes: Partial<ReturnType<typeof carToValues>>) => {
    setBusyId(car.id);
    try {
      await updateCar(car.id, { ...carToValues(car), ...changes });
      await reload();
      toast.success("Anunțul a fost actualizat.");
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Actualizarea nu a reușit.");
    } finally {
      setBusyId("");
    }
  };

  const remove = async () => {
    if (!deleteTarget) return;
    setBusyId(deleteTarget.id);
    try {
      await deleteCar(deleteTarget);
      setDeleteTarget(null);
      await reload();
      toast.success("Anunțul și fotografiile au fost șterse.");
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Ștergerea nu a reușit.");
    } finally {
      setBusyId("");
    }
  };

  const logout = async () => {
    try {
      await signOutAdmin();
      await navigate({ to: "/" });
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Ieșirea din cont a eșuat.");
    }
  };

  if (checking || !authorized) return <main className="grid min-h-screen place-items-center bg-background"><LoadingState label="Se verifică accesul administratorului…" /></main>;

  const stats = [
    { label: "Total anunțuri", value: cars.length, icon: CarFront },
    { label: "Anunțuri active", value: cars.filter((car) => car.published && car.status === "available").length, icon: CheckCircle2 },
    { label: "Mașini vândute", value: cars.filter((car) => car.status === "sold").length, icon: XCircle },
    { label: "Total fotografii", value: cars.reduce((total, car) => total + car.car_images.length, 0), icon: FileImage },
  ];
  const currentEditingCar = editingCar ? cars.find((car) => car.id === editingCar.id) ?? editingCar : null;

  return (
    <main className="min-h-screen bg-secondary/45">
      <header className="bg-ink text-ink-foreground">
        <div className="container-site flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
          <Logo inverted />
          <div className="flex items-center gap-3"><span className="hidden text-xs text-ink-muted sm:block">{email}</span><button type="button" onClick={() => void logout()} className="inline-flex items-center gap-2 rounded-lg border border-ink-muted/25 px-4 py-2 text-xs font-bold text-ink-foreground hover:bg-carbon"><LogOut className="size-4" /> Ieșire</button></div>
        </div>
      </header>
      <div className="container-site py-8 md:py-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-primary"><ShieldCheck className="size-4" /> Zonă protejată</p><h1 className="heading-display mt-2 text-5xl">Dashboard administrator</h1><p className="mt-2 text-sm text-muted-foreground">Gestionează anunțurile, vizibilitatea și fotografiile.</p></div>
          <button type="button" onClick={() => { setEditingCar(null); setFormOpen(true); }} className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"><Plus className="size-5" /> Adaugă anunț</button>
        </div>

        <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Statistici anunțuri">
          {stats.map(({ label, value, icon: Icon }) => <article key={label} className="card-premium p-5"><div className="flex items-center justify-between"><p className="text-xs font-bold text-muted-foreground">{label}</p><Icon className="size-5 text-primary" /></div><p className="mt-4 text-3xl font-extrabold">{value}</p></article>)}
        </section>

        <section className="card-premium mt-8 overflow-hidden">
          <div className="border-b px-5 py-5 md:px-6"><h2 className="heading-display text-2xl">Toate anunțurile</h2><p className="mt-1 text-xs text-muted-foreground">Include anunțurile publicate și cele retrase.</p></div>
          {loading && cars.length === 0 ? <LoadingState /> : cars.length === 0 ? (
            <div className="p-10 text-center"><CarFront className="mx-auto size-10 text-muted-foreground" /><h3 className="heading-display mt-4 text-2xl">Niciun anunț adăugat</h3><p className="mt-2 text-sm text-muted-foreground">Folosește butonul „Adaugă anunț” pentru prima mașină.</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[62rem] text-left">
                <thead className="bg-secondary/60 text-[0.68rem] uppercase tracking-wider text-muted-foreground"><tr><th className="px-6 py-4">Mașină</th><th className="px-4 py-4">Preț</th><th className="px-4 py-4">Vizibilitate</th><th className="px-4 py-4">Status</th><th className="px-4 py-4">Foto</th><th className="px-6 py-4 text-right">Acțiuni</th></tr></thead>
                <tbody className="divide-y">
                  {cars.map((car) => (
                    <tr key={car.id} className="align-middle">
                      <td className="px-6 py-4"><p className="max-w-64 truncate text-sm font-bold">{car.title}</p><p className="mt-1 text-xs text-muted-foreground">{car.brand} {car.model} · {car.year}</p></td>
                      <td className="px-4 py-4 text-sm font-bold text-primary">{formatPrice(car.price, car.currency)}</td>
                      <td className="px-4 py-4"><span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-bold ${car.published ? "bg-success/10 text-success" : "bg-secondary text-muted-foreground"}`}>{car.published ? <Eye className="size-3" /> : <EyeOff className="size-3" />}{car.published ? "Publicat" : "Retras"}</span></td>
                      <td className="px-4 py-4"><span className={`text-xs font-bold ${car.status === "sold" ? "text-destructive" : "text-success"}`}>{car.status === "sold" ? "Vândută" : "Disponibilă"}</span></td>
                      <td className="px-4 py-4"><span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><Image className="size-4" />{car.car_images.length}</span></td>
                      <td className="px-6 py-4"><div className="flex items-center justify-end gap-1.5">
                        {car.published && <Link to="/masini/$slug" params={{ slug: car.slug }} className="grid size-9 place-items-center rounded-lg bg-secondary text-muted-foreground hover:text-primary" aria-label={`Vezi ${car.title}`}><Eye className="size-4" /></Link>}
                        <button type="button" onClick={() => { setEditingCar(car); setFormOpen(true); }} className="grid size-9 place-items-center rounded-lg bg-secondary text-muted-foreground hover:text-primary" aria-label={`Editează ${car.title}`}><Pencil className="size-4" /></button>
                        <button type="button" disabled={busyId === car.id} onClick={() => void quickUpdate(car, { published: !car.published })} className="grid size-9 place-items-center rounded-lg bg-secondary text-muted-foreground hover:text-primary" aria-label={car.published ? `Retrage ${car.title}` : `Publică ${car.title}`}>{busyId === car.id ? <LoaderCircle className="size-4 animate-spin" /> : car.published ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
                        <button type="button" disabled={busyId === car.id} onClick={() => void quickUpdate(car, { status: car.status === "sold" ? "available" : "sold" })} className="rounded-lg bg-secondary px-3 py-2 text-[0.68rem] font-bold text-muted-foreground hover:text-primary">{car.status === "sold" ? "Reactivează" : "Marchează vândută"}</button>
                        <button type="button" onClick={() => setDeleteTarget(car)} className="grid size-9 place-items-center rounded-lg bg-destructive/10 text-destructive" aria-label={`Șterge ${car.title}`}><Trash2 className="size-4" /></button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
      <CarForm open={formOpen} car={currentEditingCar} onClose={() => setFormOpen(false)} onSaved={reload} />
      {deleteTarget && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-ink/80 p-4 backdrop-blur-sm">
          <section role="alertdialog" aria-modal="true" aria-labelledby="delete-title" className="card-premium w-full max-w-md p-6">
            <span className="grid size-12 place-items-center rounded-xl bg-destructive/10 text-destructive"><Trash2 className="size-6" /></span><h2 id="delete-title" className="heading-display mt-5 text-3xl">Ștergi anunțul?</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">„{deleteTarget.title}” și toate fotografiile asociate vor fi șterse definitiv.</p>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setDeleteTarget(null)} disabled={busyId === deleteTarget.id} className="rounded-lg border px-5 py-2.5 text-sm font-bold">Renunță</button><button type="button" onClick={() => void remove()} disabled={busyId === deleteTarget.id} className="inline-flex items-center gap-2 rounded-lg bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground">{busyId === deleteTarget.id && <LoaderCircle className="size-4 animate-spin" />}Șterge definitiv</button></div>
          </section>
        </div>
      )}
    </main>
  );
}
