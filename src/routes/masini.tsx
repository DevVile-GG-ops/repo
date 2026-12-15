import { createFileRoute } from "@tanstack/react-router";
import { Cars } from "@/pages/Cars";

interface CarsSearch {
  q?: string;
}

export const Route = createFileRoute("/masini")({
  validateSearch: (search: Record<string, unknown>): CarsSearch =>
    typeof search["q"] === "string" ? { q: search["q"] } : {},
  head: () => ({
    meta: [
      { title: "Mașini de vânzare în Hunedoara | MASINI HUNEDOARA" },
      { name: "description", content: "Explorează anunțurile auto din Hunedoara și filtrează după marcă, model, preț, an, kilometraj, combustibil și transmisie." },
      { property: "og:title", content: "Catalog auto Hunedoara" },
      { property: "og:description", content: "Toate mașinile publicate, cu filtre rapide și informații complete." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CarsPage,
});

function CarsPage() {
  const search = Route.useSearch();
  return <Cars initialQuery={search.q ?? ""} />;
}
