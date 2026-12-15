import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useLocation, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { AdminLogin } from "@/components/AdminLogin";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { NotFound } from "@/pages/NotFound";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center"><h1 className="heading-display text-4xl">Pagina nu s-a încărcat</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">A apărut o problemă temporară. Reîncearcă sau revino la pagina principală.</p><div className="mt-6 flex justify-center gap-3"><button type="button" onClick={() => { void router.invalidate(); reset(); }} className="rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Încearcă din nou</button><Link to="/" className="rounded-lg border px-5 py-2.5 text-sm font-bold">Acasă</Link></div></div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MASINI HUNEDOARA" },
      { name: "description", content: "Anunțuri auto din județul Hunedoara." },
      { name: "author", content: "MASINI HUNEDOARA" },
      { property: "og:title", content: "MASINI HUNEDOARA" },
      { property: "og:description", content: "Anunțuri auto din județul Hunedoara." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="ro"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (location) => location.pathname });
  const [adminOpen, setAdminOpen] = useState(false);
  const closeAdmin = useCallback(() => setAdminOpen(false), []);
  const isAdminPage = pathname === "/admin";

  useEffect(() => {
    const openAdmin = (event: KeyboardEvent) => {
      if (event.altKey && (event.key.toLowerCase() === "g" || event.code === "KeyG")) {
        event.preventDefault();
        setAdminOpen(true);
      }
    };
    window.addEventListener("keydown", openAdmin);
    return () => window.removeEventListener("keydown", openAdmin);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {!isAdminPage && <Header />}
      <Outlet />
      {!isAdminPage && <Footer />}
      <AdminLogin open={adminOpen} onClose={closeAdmin} />
      <Toaster position="top-center" closeButton />
    </QueryClientProvider>
  );
}
