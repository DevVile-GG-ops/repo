import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/pages/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact vânzători auto | MASINI HUNEDOARA" },
      { name: "description", content: "Află cum contactezi direct vânzătorii din anunțurile auto MASINI HUNEDOARA, prin telefon sau WhatsApp." },
      { property: "og:title", content: "Contact | MASINI HUNEDOARA" },
      { property: "og:description", content: "Contact direct cu vânzătorul, din fiecare anunț auto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});
