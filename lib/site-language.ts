export const siteLanguages = ["es", "en", "pt", "it", "de", "fr"] as const;

export type SiteLanguage = (typeof siteLanguages)[number];

export function isSiteLanguage(value: string | undefined): value is SiteLanguage {
  return Boolean(value && siteLanguages.includes(value as SiteLanguage));
}

export const landingMetadata: Record<SiteLanguage, { title: string; description: string; openGraphLocale: string }> = {
  es: {
    title: "Mundo Sonoro | Marketplace de beats y licencias",
    description: "Descubrí beats, comprá licencias y encontrá sound kits y servicios para llevar tu música más lejos.",
    openGraphLocale: "es_AR",
  },
  en: {
    title: "Mundo Sonoro | Beat and License Marketplace",
    description: "Discover beats, buy licenses, and find sound kits and services to take your music further.",
    openGraphLocale: "en_US",
  },
  pt: {
    title: "Mundo Sonoro | Marketplace de beats e licenças",
    description: "Descubra beats, compre licenças e encontre sound kits e serviços para levar sua música mais longe.",
    openGraphLocale: "pt_BR",
  },
  it: {
    title: "Mundo Sonoro | Marketplace di beat e licenze",
    description: "Scopri beat, acquista licenze e trova sound kit e servizi per portare la tua musica più lontano.",
    openGraphLocale: "it_IT",
  },
  de: {
    title: "Mundo Sonoro | Marketplace für Beats und Lizenzen",
    description: "Entdecke Beats, kaufe Lizenzen und finde Sound-Kits und Services für deine Musik.",
    openGraphLocale: "de_DE",
  },
  fr: {
    title: "Mundo Sonoro | Marketplace de beats et licences",
    description: "Découvrez des beats, achetez des licences et trouvez des sound kits et services pour votre musique.",
    openGraphLocale: "fr_FR",
  },
};
