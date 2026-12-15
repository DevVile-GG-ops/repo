import { useNavigate } from "@tanstack/react-router";
import { KeyRound, LoaderCircle, LockKeyhole, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { signInAdmin } from "@/lib/admin-auth";

interface AdminLoginProps {
  open: boolean;
  onClose: () => void;
}

export function AdminLogin({ open, onClose }: AdminLoginProps) {
  const navigate = useNavigate();
  const emailRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    setPassword("");
    const timer = window.setTimeout(() => emailRef.current?.focus(), 50);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signInAdmin(email.trim(), password);
      onClose();
      await navigate({ to: "/admin" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Autentificarea nu a reușit.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget && !loading) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="admin-login-title" className="card-premium animate-fade-up w-full max-w-md overflow-hidden">
        <div className="bg-ink px-6 py-7 text-ink-foreground">
          <div className="flex items-start justify-between">
            <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground"><LockKeyhole className="size-6" /></span>
            <button type="button" onClick={onClose} disabled={loading} className="grid size-9 place-items-center rounded-lg text-ink-muted transition-colors hover:bg-carbon hover:text-ink-foreground" aria-label="Închide autentificarea"><X className="size-5" /></button>
          </div>
          <h2 id="admin-login-title" className="heading-display mt-5 text-3xl">Acces administrator</h2>
          <p className="mt-2 text-sm leading-6 text-ink-muted">Autentificare securizată pentru gestionarea anunțurilor.</p>
        </div>
        <form onSubmit={submit} className="space-y-4 p-6">
          <label className="block">
            <span className="field-label">E-mail administrator</span>
            <input ref={emailRef} className="field-control" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nume@exemplu.ro" />
          </label>
          <label className="block">
            <span className="field-label">Parolă</span>
            <input className="field-control" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Introdu parola" />
          </label>
          {error && <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">{error}</p>}
          <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? <LoaderCircle className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
            {loading ? "Se verifică…" : "Autentificare"}
          </button>
          <p className="text-center text-xs leading-5 text-muted-foreground">Sesiunea este gestionată de Supabase. Parola nu este salvată în browser.</p>
        </form>
      </section>
    </div>
  );
}
