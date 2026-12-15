import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone, Search, ShieldCheck } from "lucide-react";

export function Contact() {
  return (
    <main>
      <section className="bg-ink py-20 text-ink-foreground">
        <div className="container-site max-w-4xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">Contact simplu și direct</p>
          <h1 className="heading-display mt-3 text-5xl sm:text-6xl">Discută despre mașina care te interesează</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink-muted">Pe MASINI HUNEDOARA contactezi direct persoana care a publicat anunțul, prin telefon sau WhatsApp.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="container-site grid gap-6 md:grid-cols-3">
          <article className="card-premium p-7"><span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground"><Search className="size-6" /></span><h2 className="heading-display mt-6 text-2xl">1. Alege mașina</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Folosește filtrele din catalog și deschide anunțul pentru fotografii și specificații complete.</p></article>
          <article className="card-premium p-7"><span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground"><Phone className="size-6" /></span><h2 className="heading-display mt-6 text-2xl">2. Contactează vânzătorul</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Apasă „SUNĂ ACUM” pentru apel telefonic sau alege WhatsApp pentru un mesaj direct.</p></article>
          <article className="card-premium p-7"><span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground"><ShieldCheck className="size-6" /></span><h2 className="heading-display mt-6 text-2xl">3. Verifică oferta</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Programează o întâlnire, verifică documentele și nu trimite avansuri fără confirmarea identității.</p></article>
        </div>
        <div className="container-site mt-10">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-ink p-8 text-ink-foreground md:flex-row md:items-center md:p-10">
            <div><h2 className="heading-display text-3xl">Găsește următoarea ta mașină</h2><p className="mt-2 text-sm text-ink-muted">Datele de contact sunt disponibile în fiecare anunț publicat.</p></div>
            <Link to="/masini" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Deschide catalogul <ArrowRight className="size-4" /></Link>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground"><MessageCircle className="size-4" /> Nu este nevoie de cont pentru a contacta un vânzător.</p>
        </div>
      </section>
    </main>
  );
}
