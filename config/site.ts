import { businessConfig } from "@/config/business";
import { publicRoutes } from "@/constants/routes";

export const siteConfig = {
  defaultLocale: "fr",
  supportedLocales: ["fr", "en"],
  futureLocales: ["ln", "sw", "pt"],
  publicRoutes,
  navigation: [
    { label: "Services", href: "/services" },
    { label: "Produits", href: "/produits" },
    { label: "Projets", href: "/projets" },
    { label: "Maintenance", href: "/contrats-maintenance" },
    { label: "Contact", href: "/contact" }
  ],
  callsToAction: {
    quote: { label: "Demander un devis", href: "/devis" },
    emergency: { label: "Urgence 24/7", href: "/urgence" },
    whatsapp: { label: "WhatsApp", href: `https://wa.me/${businessConfig.whatsapp}` }
  }
} as const;
