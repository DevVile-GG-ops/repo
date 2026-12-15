import { createFileRoute } from "@tanstack/react-router";
import { CarDetails } from "@/pages/CarDetails";

export const Route = createFileRoute("/masini/$slug")({
  head: () => ({
    meta: [
      { title: "Detalii mașină | MASINI HUNEDOARA" },
      { name: "description", content: "Vezi fotografii, preț, specificații tehnice și datele de contact pentru acest anunț auto din Hunedoara." },
      { property: "og:title", content: "Anunț auto | MASINI HUNEDOARA" },
      { property: "og:description", content: "Detalii complete și contact direct cu vânzătorul." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CarDetailsPage,
});

function CarDetailsPage() {
  const { slug } = Route.useParams();
  return <CarDetails slug={slug} />;
}
