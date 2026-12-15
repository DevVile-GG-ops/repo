import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/pages/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MASINI HUNEDOARA | Anunțuri auto din Hunedoara" },
      { name: "description", content: "Găsește mașina potrivită dintre anunțurile auto publicate în județul Hunedoara. Compară prețuri, specificații și contactează direct vânzătorul." },
      { property: "og:title", content: "MASINI HUNEDOARA | Găsește mașina potrivită" },
      { property: "og:description", content: "Anunțuri auto locale, fotografii și date de contact directe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
