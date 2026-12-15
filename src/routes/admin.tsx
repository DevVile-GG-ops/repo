import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboard } from "@/pages/AdminDashboard";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Administrare | MASINI HUNEDOARA" },
      { name: "description", content: "Administrarea anunțurilor auto MASINI HUNEDOARA." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Administrare MASINI HUNEDOARA" },
      { property: "og:description", content: "Zonă protejată pentru administrator." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminDashboard,
});
