export const publicRoutes = [
  "/",
  "/a-propos",
  "/services",
  "/produits",
  "/projets",
  "/contrats-maintenance",
  "/urgence",
  "/devis",
  "/rendez-vous",
  "/blog",
  "/faq",
  "/contact",
  "/confidentialite",
  "/conditions",
  "/cookies",
  "/conditions-vente",
  "/garantie",
  "/mentions-legales"
] as const;

export const protectedRoutes = ["/admin", "/portail/client", "/portail/technicien"] as const;
