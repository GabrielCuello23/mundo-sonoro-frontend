"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Language = "es" | "en" | "pt" | "it" | "de" | "fr";

export const languages: Array<{
  code: Language;
  label: string;
  nativeLabel: string;
}> = [
  { code: "es", label: "Español", nativeLabel: "ES" },
  { code: "en", label: "English", nativeLabel: "EN" },
  { code: "pt", label: "Português", nativeLabel: "PT" },
  { code: "it", label: "Italiano", nativeLabel: "IT" },
  { code: "de", label: "Deutsch", nativeLabel: "DE" },
  { code: "fr", label: "Français", nativeLabel: "FR" },
];

const translations: Record<Language, Record<string, string>> = {
  es: {
    language: "Idioma",
    navExplore: "Explorar beats",
    navProducers: "Para productores",
    navPlans: "Planes",
    navRegister: "Registrarme",
    navStore: "Crear mi tienda",
    heroKicker: "El sonido que te estaba faltando",
    heroTitle: "Tu sonido. Tu mundo.",
    heroDescription:
      "Descubrí beats que te representan o construí una tienda propia para que tu música llegue más lejos.",
    heroExplore: "Encontrar mi próximo beat",
    heroProducer: "Soy productor",
    exploreKicker: "01 / Explorar",
    exploreTitle: "Encontrá el beat que ya vivía en vos.",
    searchPlaceholder: "Buscá por género, mood, BPM o productor...",
    allSounds: "Todos",
    published: "publicados",
    addCart: "Agregar al carrito",
    favorite: "Agregar a favoritos",
    removeFavorite: "Quitar de favoritos",
    buy: "Comprar",
    viewStore: "Ver tienda",
    producerKicker: "02 / Para productores",
    producerTitle: "Tu música merece una casa.",
    producerDescription:
      "Subí tus beats, armá tu identidad y vendé licencias en un espacio que se sienta tan tuyo como tu sonido.",
    createStore: "Crear mi tienda gratis",
    featuresKicker: "03 / Hecho para moverse",
    featuresTitle: "Todo fluye cuando el sonido encuentra su lugar.",
    listen: "Escuchá sin fricción",
    sell: "Vendé con claridad",
    reach: "Llegá más lejos",
    pricingKicker: "04 / Empezá simple",
    pricingTitle: "Tu próximo capítulo empieza acá.",
    starter: "Starter",
    trial: "7 días de prueba",
    freeTrial: "por 7 días",
    startFree: "Empezar gratis",
    monthly: "Plan mensual",
    monthlyPrice: "$1 ARS",
    proPrice: "$1 ARS",
    unlimited: "Ilimitado",
    activate: "Activar plan",
    perMonth: "/ mes",
    beatsUnlimited: "Beats ilimitados",
    analytics: "Analytics de productor",
    subscriptionCheckout: "Checkout de suscripción",
    planProducer: "Plan de productor",
    uploadUnlimited: "Subí sin límites.",
    loadingPlan: "Cargando tu plan…",
    monthlyCharge: "Cobro mensual",
    planActive: "Tu plan está activo",
    close: "Cerrar",
    secureCheckout: "Checkout seguro",
    confirmationEmail: "Email de confirmación",
    receivedPayment: "Pago recibido",
    paymentApproved:
      "Pago aprobado. Ya podés subir beats ilimitados durante un mes.",
    backHome: "Inicio",
    catalog: "Catálogo",
    availableBeats: "Beats disponibles",
    preview: "Preview completo",
    licenses: "Licencias",
    seeLicenses: "Ver licencias",
    hide: "Ocultar",
  },
  en: {
    language: "Language",
    navExplore: "Explore beats",
    navProducers: "For producers",
    navPlans: "Plans",
    navRegister: "Sign up",
    navStore: "Create my store",
    heroKicker: "The sound you were missing",
    heroTitle: "Your sound. Your world.",
    heroDescription:
      "Discover beats that represent you or build your own store so your music can go further.",
    heroExplore: "Find my next beat",
    heroProducer: "I am a producer",
    exploreKicker: "01 / Explore",
    exploreTitle: "Find the beat that was already inside you.",
    searchPlaceholder: "Search by genre, mood, BPM or producer...",
    allSounds: "All",
    published: "published",
    addCart: "Add to cart",
    favorite: "Add to favorites",
    removeFavorite: "Remove from favorites",
    buy: "Buy",
    viewStore: "View store",
    producerKicker: "02 / For producers",
    producerTitle: "Your music deserves a home.",
    producerDescription:
      "Upload your beats, build your identity and sell licenses in a space that feels like you.",
    createStore: "Create my store",
    featuresKicker: "03 / Made to move",
    featuresTitle: "Everything flows when sound finds its place.",
    listen: "Listen without friction",
    sell: "Sell with clarity",
    reach: "Reach further",
    pricingKicker: "04 / Start simple",
    pricingTitle: "Your next chapter starts here.",
    starter: "Starter",
    trial: "7-day trial",
    freeTrial: "for 7 days",
    startFree: "Start free",
    monthly: "Monthly plan",
    monthlyPrice: "ARS 1",
    proPrice: "ARS 1",
    unlimited: "Unlimited",
    activate: "Activate plan",
    perMonth: "/ month",
    beatsUnlimited: "Unlimited beats",
    analytics: "Producer analytics",
    subscriptionCheckout: "Subscription checkout",
    planProducer: "Producer plan",
    uploadUnlimited: "Upload without limits.",
    loadingPlan: "Loading your plan…",
    monthlyCharge: "Monthly charge",
    planActive: "Your plan is active",
    close: "Close",
    secureCheckout: "Secure checkout",
    confirmationEmail: "Confirmation email",
    receivedPayment: "Payment received",
    paymentApproved:
      "Payment approved. You can upload unlimited beats for one month.",
    backHome: "Home",
    catalog: "Catalog",
    availableBeats: "Available beats",
    preview: "Full preview",
    licenses: "Licenses",
    seeLicenses: "View licenses",
    hide: "Hide",
  },
  pt: {
    language: "Idioma",
    navExplore: "Explorar beats",
    navProducers: "Para produtores",
    navPlans: "Planos",
    navRegister: "Cadastrar",
    navStore: "Criar minha loja",
    heroKicker: "O som que estava faltando",
    heroTitle: "Seu som. Seu mundo.",
    heroDescription:
      "Descubra beats que representam você ou crie uma loja para levar sua música mais longe.",
    heroExplore: "Encontrar meu próximo beat",
    heroProducer: "Sou produtor",
    exploreKicker: "01 / Explorar",
    exploreTitle: "Encontre o beat que já vivia em você.",
    searchPlaceholder: "Busque por gênero, mood, BPM ou produtor...",
    allSounds: "Todos",
    published: "publicados",
    addCart: "Adicionar ao carrinho",
    favorite: "Adicionar aos favoritos",
    removeFavorite: "Remover dos favoritos",
    buy: "Comprar",
    viewStore: "Ver loja",
    producerKicker: "02 / Para produtores",
    producerTitle: "Sua música merece uma casa.",
    producerDescription:
      "Envie seus beats, crie sua identidade e venda licenças em um espaço com a sua cara.",
    createStore: "Criar minha loja",
    featuresKicker: "03 / Feito para avançar",
    featuresTitle: "Tudo flui quando o som encontra seu lugar.",
    listen: "Ouça sem atrito",
    sell: "Venda com clareza",
    reach: "Chegue mais longe",
    pricingKicker: "04 / Comece simples",
    pricingTitle: "Seu próximo capítulo começa aqui.",
    starter: "Starter",
    trial: "7 dias de teste",
    freeTrial: "por 7 dias",
    startFree: "Começar grátis",
    monthly: "Plano mensal",
    monthlyPrice: "ARS 1",
    proPrice: "ARS 1",
    unlimited: "Ilimitado",
    activate: "Ativar plano",
    perMonth: "/ mês",
    beatsUnlimited: "Beats ilimitados",
    analytics: "Analytics de produtor",
    subscriptionCheckout: "Checkout da assinatura",
    planProducer: "Plano de produtor",
    uploadUnlimited: "Envie sem limites.",
    loadingPlan: "Carregando seu plano…",
    monthlyCharge: "Cobrança mensal",
    planActive: "Seu plano está ativo",
    close: "Fechar",
    secureCheckout: "Checkout seguro",
    confirmationEmail: "Email de confirmação",
    receivedPayment: "Pagamento recebido",
    paymentApproved:
      "Pagamento aprovado. Você pode enviar beats ilimitados por um mês.",
    backHome: "Início",
    catalog: "Catálogo",
    availableBeats: "Beats disponíveis",
    preview: "Preview completo",
    licenses: "Licenças",
    seeLicenses: "Ver licenças",
    hide: "Ocultar",
  },
  it: {
    language: "Lingua",
    navExplore: "Esplora beat",
    navProducers: "Per produttori",
    navPlans: "Piani",
    navRegister: "Registrati",
    navStore: "Crea il mio store",
    heroKicker: "Il suono che ti mancava",
    heroTitle: "Il tuo suono. Il tuo mondo.",
    heroDescription:
      "Scopri beat che ti rappresentano o crea uno store per portare la tua musica più lontano.",
    heroExplore: "Trova il mio prossimo beat",
    heroProducer: "Sono un produttore",
    exploreKicker: "01 / Esplora",
    exploreTitle: "Trova il beat che viveva già dentro di te.",
    searchPlaceholder: "Cerca per genere, mood, BPM o produttore...",
    allSounds: "Tutti",
    published: "pubblicati",
    addCart: "Aggiungi al carrello",
    favorite: "Aggiungi ai preferiti",
    removeFavorite: "Rimuovi dai preferiti",
    buy: "Acquista",
    viewStore: "Vedi store",
    producerKicker: "02 / Per produttori",
    producerTitle: "La tua musica merita una casa.",
    producerDescription:
      "Carica i tuoi beat, costruisci la tua identità e vendi licenze in uno spazio che ti rappresenta.",
    createStore: "Crea il mio store",
    featuresKicker: "03 / Fatto per muoversi",
    featuresTitle: "Tutto scorre quando il suono trova il suo posto.",
    listen: "Ascolta senza attriti",
    sell: "Vendi con chiarezza",
    reach: "Arriva più lontano",
    pricingKicker: "04 / Inizia semplice",
    pricingTitle: "Il tuo prossimo capitolo inizia qui.",
    starter: "Starter",
    trial: "7 giorni di prova",
    freeTrial: "per 7 giorni",
    startFree: "Inizia gratis",
    monthly: "Piano mensile",
    monthlyPrice: "1 ARS",
    proPrice: "1 ARS",
    unlimited: "Illimitato",
    activate: "Attiva piano",
    perMonth: "/ mese",
    beatsUnlimited: "Beat illimitati",
    analytics: "Analytics del produttore",
    subscriptionCheckout: "Checkout abbonamento",
    planProducer: "Piano produttore",
    uploadUnlimited: "Carica senza limiti.",
    loadingPlan: "Caricamento del piano…",
    monthlyCharge: "Addebito mensile",
    planActive: "Il tuo piano è attivo",
    close: "Chiudi",
    secureCheckout: "Checkout sicuro",
    confirmationEmail: "Email di conferma",
    receivedPayment: "Pagamento ricevuto",
    paymentApproved:
      "Pagamento approvato. Puoi caricare beat illimitati per un mese.",
    backHome: "Home",
    catalog: "Catalogo",
    availableBeats: "Beat disponibili",
    preview: "Preview completo",
    licenses: "Licenze",
    seeLicenses: "Vedi licenze",
    hide: "Nascondi",
  },
  de: {
    language: "Sprache",
    navExplore: "Beats entdecken",
    navProducers: "Für Produzenten",
    navPlans: "Pläne",
    navRegister: "Registrieren",
    navStore: "Meinen Store erstellen",
    heroKicker: "Der Sound, der dir gefehlt hat",
    heroTitle: "Dein Sound. Deine Welt.",
    heroDescription:
      "Entdecke Beats, die dich repräsentieren, oder erstelle einen eigenen Store für deine Musik.",
    heroExplore: "Meinen nächsten Beat finden",
    heroProducer: "Ich bin Produzent",
    exploreKicker: "01 / Entdecken",
    exploreTitle: "Finde den Beat, der schon in dir war.",
    searchPlaceholder: "Nach Genre, Mood, BPM oder Produzent suchen...",
    allSounds: "Alle",
    published: "veröffentlicht",
    addCart: "In den Warenkorb",
    favorite: "Zu Favoriten hinzufügen",
    removeFavorite: "Aus Favoriten entfernen",
    buy: "Kaufen",
    viewStore: "Store ansehen",
    producerKicker: "02 / Für Produzenten",
    producerTitle: "Deine Musik verdient ein Zuhause.",
    producerDescription:
      "Lade deine Beats hoch, baue deine Identität auf und verkaufe Lizenzen in einem Raum, der zu dir passt.",
    createStore: "Meinen Store erstellen",
    featuresKicker: "03 / Für Bewegung gemacht",
    featuresTitle: "Alles fließt, wenn Sound seinen Platz findet.",
    listen: "Ohne Reibung hören",
    sell: "Klar verkaufen",
    reach: "Weiter kommen",
    pricingKicker: "04 / Einfach starten",
    pricingTitle: "Dein nächstes Kapitel beginnt hier.",
    starter: "Starter",
    trial: "7 Tage testen",
    freeTrial: "für 7 Tage",
    startFree: "Kostenlos starten",
    monthly: "Monatsplan",
    monthlyPrice: "1 ARS",
    proPrice: "1 ARS",
    unlimited: "Unbegrenzt",
    activate: "Plan aktivieren",
    perMonth: "/ Monat",
    beatsUnlimited: "Unbegrenzte Beats",
    analytics: "Produzenten-Analytics",
    subscriptionCheckout: "Abo-Checkout",
    planProducer: "Produzentenplan",
    uploadUnlimited: "Ohne Limits hochladen.",
    loadingPlan: "Plan wird geladen…",
    monthlyCharge: "Monatliche Zahlung",
    planActive: "Dein Plan ist aktiv",
    close: "Schließen",
    secureCheckout: "Sicherer Checkout",
    confirmationEmail: "Bestätigungs-E-Mail",
    receivedPayment: "Zahlung erhalten",
    paymentApproved:
      "Zahlung genehmigt. Du kannst einen Monat lang unbegrenzt Beats hochladen.",
    backHome: "Startseite",
    catalog: "Katalog",
    availableBeats: "Verfügbare Beats",
    preview: "Vollständige Vorschau",
    licenses: "Lizenzen",
    seeLicenses: "Lizenzen ansehen",
    hide: "Ausblenden",
  },
  fr: {
    language: "Langue",
    navExplore: "Explorer les beats",
    navProducers: "Pour les producteurs",
    navPlans: "Offres",
    navRegister: "S'inscrire",
    navStore: "Créer ma boutique",
    heroKicker: "Le son qui vous manquait",
    heroTitle: "Votre son. Votre monde.",
    heroDescription:
      "Découvrez des beats qui vous ressemblent ou créez une boutique pour faire grandir votre musique.",
    heroExplore: "Trouver mon prochain beat",
    heroProducer: "Je suis producteur",
    exploreKicker: "01 / Explorer",
    exploreTitle: "Trouvez le beat qui était déjà en vous.",
    searchPlaceholder: "Rechercher par genre, mood, BPM ou producteur...",
    allSounds: "Tous",
    published: "publiés",
    addCart: "Ajouter au panier",
    favorite: "Ajouter aux favoris",
    removeFavorite: "Retirer des favoris",
    buy: "Acheter",
    viewStore: "Voir la boutique",
    producerKicker: "02 / Pour les producteurs",
    producerTitle: "Votre musique mérite une maison.",
    producerDescription:
      "Téléchargez vos beats, construisez votre identité et vendez des licences dans un espace qui vous ressemble.",
    createStore: "Créer ma boutique",
    featuresKicker: "03 / Fait pour avancer",
    featuresTitle: "Tout coule quand le son trouve sa place.",
    listen: "Écouter sans friction",
    sell: "Vendre clairement",
    reach: "Aller plus loin",
    pricingKicker: "04 / Commencer simplement",
    pricingTitle: "Votre prochain chapitre commence ici.",
    starter: "Starter",
    trial: "7 jours d’essai",
    freeTrial: "pendant 7 jours",
    startFree: "Commencer gratuitement",
    monthly: "Offre mensuelle",
    monthlyPrice: "1 ARS",
    proPrice: "1 ARS",
    unlimited: "Illimité",
    activate: "Activer l’offre",
    perMonth: "/ mois",
    beatsUnlimited: "Beats illimités",
    analytics: "Analytics producteur",
    subscriptionCheckout: "Paiement de l’abonnement",
    planProducer: "Offre producteur",
    uploadUnlimited: "Téléchargez sans limites.",
    loadingPlan: "Chargement de votre offre…",
    monthlyCharge: "Paiement mensuel",
    planActive: "Votre offre est active",
    close: "Fermer",
    secureCheckout: "Paiement sécurisé",
    confirmationEmail: "E-mail de confirmation",
    receivedPayment: "Paiement reçu",
    paymentApproved:
      "Paiement accepté. Vous pouvez télécharger des beats sans limite pendant un mois.",
    backHome: "Accueil",
    catalog: "Catalogue",
    availableBeats: "Beats disponibles",
    preview: "Aperçu complet",
    licenses: "Licences",
    seeLicenses: "Voir les licences",
    hide: "Masquer",
  },
};

Object.assign(translations.es, { audioUnsupported: "Tu navegador no soporta reproducción de audio.", genre: "Género", mood: "Mood", musicalKey: "Tonalidad", startingAt: "Desde", sounds: "sonidos", delivery: "Entrega", revisions: "Revisiones", includes: "Incluye" });
Object.assign(translations.en, { audioUnsupported: "Your browser does not support audio playback.", genre: "Genre", mood: "Mood", musicalKey: "Key", startingAt: "Starting at", sounds: "sounds", delivery: "Delivery", revisions: "Revisions", includes: "Includes" });
Object.assign(translations.pt, { audioUnsupported: "Seu navegador não suporta reprodução de áudio.", genre: "Gênero", mood: "Mood", musicalKey: "Tonalidade", startingAt: "A partir de", sounds: "sons", delivery: "Entrega", revisions: "Revisões", includes: "Inclui" });
Object.assign(translations.it, { audioUnsupported: "Il tuo browser non supporta la riproduzione audio.", genre: "Genere", mood: "Mood", musicalKey: "Tonalità", startingAt: "A partire da", sounds: "suoni", delivery: "Consegna", revisions: "Revisioni", includes: "Include" });
Object.assign(translations.de, { audioUnsupported: "Dein Browser unterstützt keine Audiowiedergabe.", genre: "Genre", mood: "Mood", musicalKey: "Tonart", startingAt: "Ab", sounds: "Sounds", delivery: "Lieferung", revisions: "Revisionen", includes: "Enthalten" });
Object.assign(translations.fr, { audioUnsupported: "Votre navigateur ne prend pas en charge la lecture audio.", genre: "Genre", mood: "Mood", musicalKey: "Tonalité", startingAt: "À partir de", sounds: "sons", delivery: "Livraison", revisions: "Révisions", includes: "Inclus" });

const warnedMissingTranslations = new Set<string>();

function resolveTranslation(language: Language, key: string, fallback?: string): string {
  const translated = translations[language][key];
  if (translated) return translated;

  const spanish = translations.es[key];
  if (spanish) {
    if (language !== "es" && process.env.NODE_ENV !== "production") {
      const warningKey = `${language}:${key}`;
      if (!warnedMissingTranslations.has(warningKey)) {
        warnedMissingTranslations.add(warningKey);
        console.warn(`[i18n] Falta traducción ${warningKey}; se usa español como fallback.`);
      }
    }
    return spanish;
  }

  return fallback ?? key;
}

Object.assign(translations.es, {
  accountCreated: "Cuenta creada",
  welcome: "Bienvenido, {name}.",
  registeredAs: "Tu cuenta quedó registrada como {role}.",
  producer: "productor",
  buyer: "usuario comprador",
  goToBackoffice: "Ir a mi backoffice",
  guestPurchaseHint:
    "También podés comprar como invitado sin crear una cuenta.",
  joinListening: "Sumate a la escucha",
  soundStartsHere: "Tu sonido empieza acá.",
  chooseExperience:
    "Elegí cómo querés vivir Mundo Sonoro. Podés descubrir beats o abrir tu propia tienda.",
  createAccount: "Crear cuenta",
  howUsePlatform: "¿Cómo vas a usar la plataforma?",
  accountTypeHint: "Esto define el tipo de cuenta que vamos a crear.",
  buyerAccount: "Usuario",
  buyerAccountHint: "Descubrir, guardar favoritos y comprar beats.",
  producerAccount: "Productor",
  producerAccountHint: "Subir beats, crear tu tienda y vender licencias.",
  name: "Nombre",
  displayNamePlaceholder: "Tu nombre o nombre artístico",
  password: "Contraseña",
  passwordHint: "Mínimo 8 caracteres",
  registrationTicketTitle: "Código de acceso para productores (opcional)",
  registrationTicketHint: "Ingresá el código de 9 dígitos que te compartieron para activar un mes sin pagar.",
  registrationTicketPlaceholder: "Código de 9 dígitos",
  creatingAccount: "Creando cuenta…",
  createAccountAs: "Crear cuenta de",
  guestCheckoutHint:
    "¿Solo querés comprar un beat? No necesitás registrarte: podés continuar como invitado desde el checkout.",
  accountCreateError: "No se pudo crear la cuenta.",
  accountCreatedToast: "Cuenta creada correctamente",
  redirectingToCheckout: "Tu cuenta ya está lista.",
  redirectingToCheckoutHint:
    "Ahora te llevamos al checkout para activar tu plan de productor.",
  checkoutClose: "Cerrar",
  planDescription:
    "Probá Mundo Sonoro durante 7 días con hasta 10 beats. Activá el plan mensual por $1 ARS para subir beats ilimitados.",
  activeUntil: "Vigente hasta {date}.",
  beatsUsed: "beats usados",
  loginProducer: "Iniciá sesión como productor para continuar.",
  serverTimeout: "El servidor tardó demasiado en responder. Volvé a intentar.",
  loadPlanError: "No pudimos cargar tu plan.",
  checkoutInitError: "No se pudo inicializar el checkout de Mercado Pago.",
  missingPublicKey: "Falta configurar la clave pública de Mercado Pago.",
  paymentError: "No pudimos procesar el pago.",
  paymentApprovedToast:
    "Pago aprobado. Ya podés subir beats ilimitados durante un mes.",
  paymentPending:
    "El pago quedó en estado: {status}. Te avisaremos cuando se confirme.",
  orPayWith: "o pagar con",
  payWithMercadoPago: "Pagar con Mercado Pago",
  freeTicketTitle: "Código free o ticket free",
  freeTicketHint: "Ingresá un código de 9 dígitos para activar un mes sin pagar.",
  freeTicketPlaceholder: "Código de 9 dígitos",
  redeemFreeTicket: "Activar con código",
  redeemingFreeTicket: "Validando código…",
  freeTicketFormatError: "El código debe tener exactamente 9 dígitos.",
  freeTicketActivated: "Código válido. Tu plan quedó activo por un mes.",
  freeTicketRedeemError: "No pudimos activar el código gratuito.",
  redirectingToMercadoPago: "Abriendo Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Serás redirigido al checkout oficial para pagar con tu cuenta o saldo de Mercado Pago.",
});
Object.assign(translations.en, {
  accountCreated: "Account created",
  welcome: "Welcome, {name}.",
  registeredAs: "Your account was registered as a {role}.",
  producer: "producer",
  buyer: "buyer",
  goToBackoffice: "Go to my back office",
  guestPurchaseHint: "You can also buy as a guest without creating an account.",
  joinListening: "Join the listening",
  soundStartsHere: "Your sound starts here.",
  chooseExperience:
    "Choose how you want to experience Mundo Sonoro. Discover beats or open your own store.",
  createAccount: "Create account",
  howUsePlatform: "How will you use the platform?",
  accountTypeHint: "This determines the type of account we create.",
  buyerAccount: "User",
  buyerAccountHint: "Discover, save favorites, and buy beats.",
  producerAccount: "Producer",
  producerAccountHint: "Upload beats, create your store, and sell licenses.",
  name: "Name",
  displayNamePlaceholder: "Your name or artist name",
  password: "Password",
  passwordHint: "At least 8 characters",
  registrationTicketTitle: "Producer access code (optional)",
  registrationTicketHint: "Enter the 9-digit code you received to activate one month without paying.",
  registrationTicketPlaceholder: "9-digit code",
  creatingAccount: "Creating account…",
  createAccountAs: "Create",
  guestCheckoutHint:
    "Only want to buy a beat? You do not need to register: continue as a guest at checkout.",
  accountCreateError: "Could not create the account.",
  accountCreatedToast: "Account created successfully",
  redirectingToCheckout: "Your account is ready.",
  redirectingToCheckoutHint:
    "We are taking you to checkout to activate your producer plan.",
  checkoutClose: "Close",
  planDescription:
    "Try Mundo Sonoro for 7 days with up to 10 beats. Activate the ARS 1 monthly plan for unlimited uploads.",
  activeUntil: "Active until {date}.",
  beatsUsed: "beats used",
  loginProducer: "Log in as a producer to continue.",
  serverTimeout: "The server took too long to respond. Try again.",
  loadPlanError: "We could not load your plan.",
  checkoutInitError: "Could not initialize Mercado Pago checkout.",
  missingPublicKey: "The Mercado Pago public key is not configured.",
  paymentError: "We could not process the payment.",
  paymentApprovedToast:
    "Payment approved. You can upload unlimited beats for one month.",
  paymentPending:
    "Payment status: {status}. We will notify you when it is confirmed.",
  orPayWith: "or pay with",
  payWithMercadoPago: "Pay with Mercado Pago",
  freeTicketTitle: "Free code or free ticket",
  freeTicketHint: "Enter a 9-digit code to activate one month without paying.",
  freeTicketPlaceholder: "9-digit code",
  redeemFreeTicket: "Activate with code",
  redeemingFreeTicket: "Validating code…",
  freeTicketFormatError: "The code must contain exactly 9 digits.",
  freeTicketActivated: "Valid code. Your plan is active for one month.",
  freeTicketRedeemError: "We could not activate the free code.",
  redirectingToMercadoPago: "Opening Mercado Pago…",
  mercadoPagoCheckoutHint:
    "You will be redirected to the official checkout to pay with your Mercado Pago account or balance.",
});
Object.assign(translations.pt, {
  accountCreated: "Conta criada",
  registrationTicketTitle: "Código de acesso do produtor (opcional)",
  registrationTicketHint: "Digite o código de 9 dígitos recebido para ativar um mês sem pagar.",
  registrationTicketPlaceholder: "Código de 9 dígitos",
  welcome: "Bem-vindo, {name}.",
  registeredAs: "Sua conta foi registrada como {role}.",
  producer: "produtor",
  buyer: "usuário comprador",
  goToBackoffice: "Ir para meu backoffice",
  guestPurchaseHint:
    "Você também pode comprar como convidado sem criar uma conta.",
  joinListening: "Entre na escuta",
  soundStartsHere: "Seu som começa aqui.",
  chooseExperience:
    "Escolha como viver o Mundo Sonoro. Descubra beats ou abra sua própria loja.",
  createAccount: "Criar conta",
  howUsePlatform: "Como você usará a plataforma?",
  accountTypeHint: "Isso define o tipo de conta que criaremos.",
  buyerAccount: "Usuário",
  buyerAccountHint: "Descubra, salve favoritos e compre beats.",
  producerAccount: "Produtor",
  producerAccountHint: "Envie beats, crie sua loja e venda licenças.",
  name: "Nome",
  displayNamePlaceholder: "Seu nome ou nome artístico",
  password: "Senha",
  passwordHint: "Mínimo de 8 caracteres",
  creatingAccount: "Criando conta…",
  createAccountAs: "Criar conta de",
  guestCheckoutHint:
    "Quer apenas comprar um beat? Não precisa se cadastrar: continue como convidado no checkout.",
  accountCreateError: "Não foi possível criar a conta.",
  accountCreatedToast: "Conta criada com sucesso",
  redirectingToCheckout: "Sua conta está pronta.",
  redirectingToCheckoutHint:
    "Agora vamos levar você ao checkout para ativar seu plano de produtor.",
  checkoutClose: "Fechar",
  planDescription:
    "Teste o Mundo Sonoro por 7 dias com até 10 beats. Ative o plano mensal de ARS 1 para uploads ilimitados.",
  activeUntil: "Válido até {date}.",
  beatsUsed: "beats usados",
  loginProducer: "Entre como produtor para continuar.",
  serverTimeout: "O servidor demorou para responder. Tente novamente.",
  loadPlanError: "Não foi possível carregar seu plano.",
  checkoutInitError: "Não foi possível iniciar o checkout do Mercado Pago.",
  missingPublicKey: "A chave pública do Mercado Pago não está configurada.",
  paymentError: "Não foi possível processar o pagamento.",
  paymentApprovedToast:
    "Pagamento aprovado. Você pode enviar beats ilimitados por um mês.",
  paymentPending:
    "Status do pagamento: {status}. Avisaremos quando for confirmado.",
  orPayWith: "ou pagar com",
  payWithMercadoPago: "Pagar com Mercado Pago",
  freeTicketTitle: "Código free ou ticket free",
  freeTicketHint: "Digite um código de 9 dígitos para ativar um mês sem pagar.",
  freeTicketPlaceholder: "Código de 9 dígitos",
  redeemFreeTicket: "Ativar com código",
  redeemingFreeTicket: "Validando código…",
  freeTicketFormatError: "O código deve ter exatamente 9 dígitos.",
  freeTicketActivated: "Código válido. Seu plano ficou ativo por um mês.",
  freeTicketRedeemError: "Não foi possível ativar o código gratuito.",
  redirectingToMercadoPago: "Abrindo o Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Você será redirecionado ao checkout oficial para pagar com sua conta ou saldo do Mercado Pago.",
});
Object.assign(translations.it, {
  accountCreated: "Account creata",
  registrationTicketTitle: "Codice di accesso produttore (facoltativo)",
  registrationTicketHint: "Inserisci il codice di 9 cifre ricevuto per attivare un mese senza pagare.",
  registrationTicketPlaceholder: "Codice di 9 cifre",
  welcome: "Benvenuto, {name}.",
  registeredAs: "Il tuo account è stato registrato come {role}.",
  producer: "produttore",
  buyer: "utente acquirente",
  goToBackoffice: "Vai al backoffice",
  guestPurchaseHint:
    "Puoi acquistare anche come ospite senza creare un account.",
  joinListening: "Unisciti all’ascolto",
  soundStartsHere: "Il tuo suono inizia qui.",
  chooseExperience:
    "Scegli come vivere Mundo Sonoro. Scopri beat o apri il tuo store.",
  createAccount: "Crea account",
  howUsePlatform: "Come userai la piattaforma?",
  accountTypeHint: "Questo definisce il tipo di account che creeremo.",
  buyerAccount: "Utente",
  buyerAccountHint: "Scopri, salva preferiti e acquista beat.",
  producerAccount: "Produttore",
  producerAccountHint: "Carica beat, crea il tuo store e vendi licenze.",
  name: "Nome",
  displayNamePlaceholder: "Nome o nome d’arte",
  password: "Password",
  passwordHint: "Almeno 8 caratteri",
  creatingAccount: "Creazione account…",
  createAccountAs: "Crea account di",
  guestCheckoutHint:
    "Vuoi solo acquistare un beat? Non serve registrarsi: continua come ospite al checkout.",
  accountCreateError: "Impossibile creare l’account.",
  accountCreatedToast: "Account creato correttamente",
  redirectingToCheckout: "Il tuo account è pronto.",
  redirectingToCheckoutHint:
    "Ora ti portiamo al checkout per attivare il tuo piano produttore.",
  checkoutClose: "Chiudi",
  planDescription:
    "Prova Mundo Sonoro per 7 giorni con fino a 10 beat. Attiva il piano mensile da 1 ARS per upload illimitati.",
  activeUntil: "Valido fino al {date}.",
  beatsUsed: "beat usati",
  loginProducer: "Accedi come produttore per continuare.",
  serverTimeout: "Il server ha impiegato troppo tempo. Riprova.",
  loadPlanError: "Impossibile caricare il piano.",
  checkoutInitError: "Impossibile inizializzare il checkout Mercado Pago.",
  missingPublicKey: "La chiave pubblica Mercado Pago non è configurata.",
  paymentError: "Impossibile elaborare il pagamento.",
  paymentApprovedToast:
    "Pagamento approvato. Puoi caricare beat illimitati per un mese.",
  paymentPending:
    "Stato pagamento: {status}. Ti avviseremo quando sarà confermato.",
  orPayWith: "oppure paga con",
  payWithMercadoPago: "Paga con Mercado Pago",
  freeTicketTitle: "Codice free o ticket free",
  freeTicketHint: "Inserisci un codice di 9 cifre per attivare un mese senza pagare.",
  freeTicketPlaceholder: "Codice di 9 cifre",
  redeemFreeTicket: "Attiva con codice",
  redeemingFreeTicket: "Codice in verifica…",
  freeTicketFormatError: "Il codice deve contenere esattamente 9 cifre.",
  freeTicketActivated: "Codice valido. Il tuo piano è attivo per un mese.",
  freeTicketRedeemError: "Non è stato possibile attivare il codice gratuito.",
  redirectingToMercadoPago: "Apertura di Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Sarai reindirizzato al checkout ufficiale per pagare con il tuo account o saldo Mercado Pago.",
});
Object.assign(translations.de, {
  accountCreated: "Konto erstellt",
  registrationTicketTitle: "Produzenten-Zugangscode (optional)",
  registrationTicketHint: "Gib den erhaltenen 9-stelligen Code ein, um einen Monat ohne Zahlung zu aktivieren.",
  registrationTicketPlaceholder: "9-stelliger Code",
  welcome: "Willkommen, {name}.",
  registeredAs: "Dein Konto wurde als {role} registriert.",
  producer: "Produzent",
  buyer: "Käufer",
  goToBackoffice: "Zum Backoffice",
  guestPurchaseHint: "Du kannst auch als Gast ohne Konto kaufen.",
  joinListening: "Komm zum Hören",
  soundStartsHere: "Dein Sound beginnt hier.",
  chooseExperience:
    "Wähle dein Mundo-Sonoro-Erlebnis. Entdecke Beats oder eröffne deinen Store.",
  createAccount: "Konto erstellen",
  howUsePlatform: "Wie wirst du die Plattform nutzen?",
  accountTypeHint: "Das bestimmt den Typ deines Kontos.",
  buyerAccount: "Nutzer",
  buyerAccountHint: "Entdecken, Favoriten speichern und Beats kaufen.",
  producerAccount: "Produzent",
  producerAccountHint:
    "Beats hochladen, Store erstellen und Lizenzen verkaufen.",
  name: "Name",
  displayNamePlaceholder: "Dein Name oder Künstlername",
  password: "Passwort",
  passwordHint: "Mindestens 8 Zeichen",
  creatingAccount: "Konto wird erstellt…",
  createAccountAs: "Konto erstellen als",
  guestCheckoutHint:
    "Du möchtest nur einen Beat kaufen? Registrierung ist nicht nötig: als Gast fortfahren.",
  accountCreateError: "Konto konnte nicht erstellt werden.",
  accountCreatedToast: "Konto erfolgreich erstellt",
  redirectingToCheckout: "Dein Konto ist bereit.",
  redirectingToCheckoutHint:
    "Du wirst jetzt zum Checkout weitergeleitet, um deinen Produzentenplan zu aktivieren.",
  checkoutClose: "Schließen",
  planDescription:
    "Teste Mundo Sonoro 7 Tage mit bis zu 10 Beats. Aktiviere den Monatsplan für 1 ARS für unbegrenzte Uploads.",
  activeUntil: "Gültig bis {date}.",
  beatsUsed: "Beats verwendet",
  loginProducer: "Melde dich als Produzent an, um fortzufahren.",
  serverTimeout: "Der Server hat zu lange gebraucht. Versuche es erneut.",
  loadPlanError: "Plan konnte nicht geladen werden.",
  checkoutInitError: "Mercado-Pago-Checkout konnte nicht gestartet werden.",
  missingPublicKey:
    "Der öffentliche Mercado-Pago-Schlüssel ist nicht konfiguriert.",
  paymentError: "Zahlung konnte nicht verarbeitet werden.",
  paymentApprovedToast:
    "Zahlung genehmigt. Du kannst einen Monat lang unbegrenzt Beats hochladen.",
  paymentPending:
    "Zahlungsstatus: {status}. Wir informieren dich nach der Bestätigung.",
  orPayWith: "oder bezahlen mit",
  payWithMercadoPago: "Mit Mercado Pago bezahlen",
  freeTicketTitle: "Free-Code oder Free-Ticket",
  freeTicketHint: "Gib einen 9-stelligen Code ein, um einen Monat ohne Zahlung zu aktivieren.",
  freeTicketPlaceholder: "9-stelliger Code",
  redeemFreeTicket: "Mit Code aktivieren",
  redeemingFreeTicket: "Code wird geprüft…",
  freeTicketFormatError: "Der Code muss genau 9 Ziffern enthalten.",
  freeTicketActivated: "Gültiger Code. Dein Plan ist einen Monat aktiv.",
  freeTicketRedeemError: "Der kostenlose Code konnte nicht aktiviert werden.",
  redirectingToMercadoPago: "Mercado Pago wird geöffnet…",
  mercadoPagoCheckoutHint:
    "Du wirst zum offiziellen Checkout weitergeleitet, um mit deinem Mercado-Pago-Konto oder Guthaben zu bezahlen.",
});
Object.assign(translations.fr, {
  accountCreated: "Compte créé",
  welcome: "Bienvenue, {name}.",
  registeredAs: "Votre compte a été créé comme {role}.",
  producer: "producteur",
  buyer: "acheteur",
  goToBackoffice: "Accéder au backoffice",
  guestPurchaseHint:
    "Vous pouvez aussi acheter en tant qu’invité sans créer de compte.",
  joinListening: "Rejoignez l’écoute",
  soundStartsHere: "Votre son commence ici.",
  chooseExperience:
    "Choisissez votre expérience Mundo Sonoro. Découvrez des beats ou créez votre boutique.",
  createAccount: "Créer un compte",
  howUsePlatform: "Comment utiliserez-vous la plateforme ?",
  accountTypeHint: "Cela détermine le type de compte créé.",
  buyerAccount: "Utilisateur",
  buyerAccountHint: "Découvrir, enregistrer des favoris et acheter des beats.",
  producerAccount: "Producteur",
  producerAccountHint:
    "Importer des beats, créer votre boutique et vendre des licences.",
  name: "Nom",
  displayNamePlaceholder: "Votre nom ou nom d’artiste",
  password: "Mot de passe",
  passwordHint: "8 caractères minimum",
  creatingAccount: "Création du compte…",
  createAccountAs: "Créer un compte de",
  guestCheckoutHint:
    "Vous voulez seulement acheter un beat ? Inscription inutile : continuez en invité au paiement.",
  accountCreateError: "Impossible de créer le compte.",
  accountCreatedToast: "Compte créé avec succès",
  redirectingToCheckout: "Votre compte est prêt.",
  redirectingToCheckoutHint:
    "Nous vous redirigeons vers le paiement pour activer votre offre producteur.",
  checkoutClose: "Fermer",
  planDescription:
    "Essayez Mundo Sonoro pendant 7 jours avec jusqu’à 10 beats. Activez l’offre mensuelle à 1 ARS pour des imports illimités.",
  activeUntil: "Valide jusqu’au {date}.",
  beatsUsed: "beats utilisés",
  loginProducer: "Connectez-vous comme producteur pour continuer.",
  serverTimeout: "Le serveur a mis trop de temps à répondre. Réessayez.",
  loadPlanError: "Impossible de charger votre offre.",
  registrationTicketTitle: "Code d’accès producteur (facultatif)",
  registrationTicketHint: "Saisissez le code à 9 chiffres reçu pour activer un mois sans paiement.",
  registrationTicketPlaceholder: "Code à 9 chiffres",
  checkoutInitError: "Impossible d’initialiser le paiement Mercado Pago.",
  missingPublicKey: "La clé publique Mercado Pago n’est pas configurée.",
  paymentError: "Impossible de traiter le paiement.",
  paymentApprovedToast:
    "Paiement accepté. Vous pouvez importer des beats sans limite pendant un mois.",
  paymentPending:
    "Statut du paiement : {status}. Nous vous informerons après confirmation.",
  orPayWith: "ou payer avec",
  payWithMercadoPago: "Payer avec Mercado Pago",
  freeTicketTitle: "Code free ou ticket free",
  freeTicketHint: "Saisissez un code à 9 chiffres pour activer un mois sans payer.",
  freeTicketPlaceholder: "Code à 9 chiffres",
  redeemFreeTicket: "Activer avec un code",
  redeemingFreeTicket: "Vérification du code…",
  freeTicketFormatError: "Le code doit contenir exactement 9 chiffres.",
  freeTicketActivated: "Code valide. Votre forfait est actif pendant un mois.",
  freeTicketRedeemError: "Impossible d’activer le code gratuit.",
  redirectingToMercadoPago: "Ouverture de Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Vous serez redirigé vers le paiement officiel pour payer avec votre compte ou solde Mercado Pago.",
});

Object.assign(translations.es, {
  producerProfile: "Perfil de productor",
  contact: "Contactar",
  fullPreview: "Preview completo",
  producerBundle: "Paquete del productor",
  fixedPrice: "precio fijo",
  buyBundle: "Comprar paquete",
  exclusive: "Exclusiva",
  streams: "Streams",
  copies: "Copias",
  commercialUse: "Uso comercial",
  nonCommercialUse: "Uso no comercial",
  freeCommercialLicense: "Licencia comercial gratuita",
  freePracticeDownload: "Descarga para escuchar y practicar",
  freeCommercialDownloadHint:
    "Completá tus datos para recibir el beat con una licencia no exclusiva y gratuita.",
  freePracticeDownloadHint:
    "Completá tus datos para recibir el beat. Esta descarga es solo para escuchar o practicar.",
  rightsIncluded: "Derechos incluidos",
  personalUse: "Uso personal",
  personalUseFullHint:
    "No permite distribuir, monetizar, subir a plataformas, usar en shows pagos ni hacer un lanzamiento comercial.",
  download: "Descargar beat",
  prepare: "Preparando…",
  beatDownloadAria: "Descarga gratuita de",
  apply: "Aplicar",
  couponPlaceholder: "Cupón del productor",
  discountApplied: "Descuento aplicado: −{amount}",
  paymentStatus:
    "Estado: {status}. Guardamos tu orden con el número {orderId}.",
  orderNumber: "Pago recibido. Guardamos tu orden con el número {orderId}.",
  coordinatePurchase: "Coordiná la compra por email",
  noPaymentMethodsHint:
    "Este productor todavía no tiene medios de pago conectados. Escribile para acordar la compra de esta licencia.",
  paypalAvailable: "PayPal disponible",
  paypalHint: "Podés coordinar este pago con la cuenta PayPal del productor.",
  processingPayment: "Procesando pago…",
  invalidCoupon: "El cupón no es válido.",
  emailRequired: "Ingresá tu email para recibir la confirmación.",
  paymentSetup:
    "Mercado Pago está conectado, pero falta configurar la clave pública.",
});
Object.assign(translations.en, {
  producerProfile: "Producer profile",
  contact: "Contact",
  fullPreview: "Full preview",
  producerBundle: "Producer bundle",
  fixedPrice: "fixed price",
  buyBundle: "Buy bundle",
  exclusive: "Exclusive",
  streams: "Streams",
  copies: "Copies",
  commercialUse: "Commercial use",
  nonCommercialUse: "Non-commercial use",
  freeCommercialLicense: "Free commercial license",
  freePracticeDownload: "Download to listen and practice",
  freeCommercialDownloadHint:
    "Enter your details to receive the beat with a free non-exclusive license.",
  freePracticeDownloadHint:
    "Enter your details to receive the beat. This download is for listening or practice only.",
  rightsIncluded: "Included rights",
  personalUse: "Personal use",
  personalUseFullHint:
    "Distribution, monetization, platform uploads, paid shows, and commercial releases are not allowed.",
  download: "Download beat",
  prepare: "Preparing…",
  beatDownloadAria: "Free download of",
  apply: "Apply",
  couponPlaceholder: "Producer coupon",
  discountApplied: "Discount applied: −{amount}",
  paymentStatus: "Status: {status}. Your order number is {orderId}.",
  orderNumber: "Payment received. Your order number is {orderId}.",
  coordinatePurchase: "Arrange purchase by email",
  noPaymentMethodsHint:
    "This producer has no connected payment methods yet. Contact them to arrange this license purchase.",
  paypalAvailable: "PayPal available",
  paypalHint:
    "You can arrange this payment with the producer’s PayPal account.",
  processingPayment: "Processing payment…",
  invalidCoupon: "The coupon is not valid.",
  emailRequired: "Enter your email to receive confirmation.",
  paymentSetup:
    "Mercado Pago is connected, but the public key is not configured.",
});
Object.assign(translations.pt, {
  producerProfile: "Perfil do produtor",
  contact: "Contato",
  fullPreview: "Preview completo",
  producerBundle: "Pacote do produtor",
  fixedPrice: "preço fixo",
  buyBundle: "Comprar pacote",
  exclusive: "Exclusiva",
  streams: "Streams",
  copies: "Cópias",
  commercialUse: "Uso comercial",
  nonCommercialUse: "Uso não comercial",
  freeCommercialLicense: "Licença comercial gratuita",
  freePracticeDownload: "Download para ouvir e praticar",
  freeCommercialDownloadHint:
    "Informe seus dados para receber o beat com uma licença não exclusiva gratuita.",
  freePracticeDownloadHint:
    "Informe seus dados para receber o beat. Este download é apenas para ouvir ou praticar.",
  rightsIncluded: "Direitos incluídos",
  personalUse: "Uso pessoal",
  personalUseFullHint:
    "Não permite distribuir, monetizar, enviar para plataformas ou usar em shows pagos.",
  download: "Baixar beat",
  prepare: "Preparando…",
  beatDownloadAria: "Download gratuito de",
  apply: "Aplicar",
  couponPlaceholder: "Cupom do produtor",
  discountApplied: "Desconto aplicado: −{amount}",
  paymentStatus: "Status: {status}. Número do pedido: {orderId}.",
  orderNumber: "Pagamento recebido. Número do pedido: {orderId}.",
  coordinatePurchase: "Combine a compra por email",
  noPaymentMethodsHint:
    "Este produtor ainda não conectou meios de pagamento. Fale com ele para combinar a compra.",
  paypalAvailable: "PayPal disponível",
  paypalHint:
    "Você pode combinar este pagamento com a conta PayPal do produtor.",
  processingPayment: "Processando pagamento…",
  invalidCoupon: "O cupom não é válido.",
  emailRequired: "Informe seu email para receber a confirmação.",
  paymentSetup:
    "O Mercado Pago está conectado, mas falta configurar a chave pública.",
});
Object.assign(translations.it, {
  producerProfile: "Profilo produttore",
  contact: "Contatti",
  fullPreview: "Anteprima completa",
  producerBundle: "Pacchetto del produttore",
  fixedPrice: "prezzo fisso",
  buyBundle: "Acquista pacchetto",
  exclusive: "Esclusiva",
  streams: "Stream",
  copies: "Copie",
  commercialUse: "Uso commerciale",
  nonCommercialUse: "Uso non commerciale",
  freeCommercialLicense: "Licenza commerciale gratuita",
  freePracticeDownload: "Download per ascoltare e praticare",
  freeCommercialDownloadHint:
    "Inserisci i dati per ricevere il beat con una licenza non esclusiva gratuita.",
  freePracticeDownloadHint:
    "Inserisci i dati per ricevere il beat. Il download è solo per ascolto o pratica.",
  rightsIncluded: "Diritti inclusi",
  personalUse: "Uso personale",
  personalUseFullHint:
    "Non consente distribuzione, monetizzazione, upload su piattaforme o show a pagamento.",
  download: "Scarica beat",
  prepare: "Preparazione…",
  beatDownloadAria: "Download gratuito di",
  apply: "Applica",
  couponPlaceholder: "Coupon del produttore",
  discountApplied: "Sconto applicato: −{amount}",
  paymentStatus: "Stato: {status}. Numero ordine: {orderId}.",
  orderNumber: "Pagamento ricevuto. Numero ordine: {orderId}.",
  coordinatePurchase: "Concorda l’acquisto via email",
  noPaymentMethodsHint:
    "Questo produttore non ha ancora collegato metodi di pagamento. Contattalo per concordare l’acquisto.",
  paypalAvailable: "PayPal disponibile",
  paypalHint:
    "Puoi concordare il pagamento con il conto PayPal del produttore.",
  processingPayment: "Pagamento in corso…",
  invalidCoupon: "Il coupon non è valido.",
  emailRequired: "Inserisci l’email per ricevere la conferma.",
  paymentSetup: "Mercado Pago è collegato, ma manca la chiave pubblica.",
});
Object.assign(translations.de, {
  producerProfile: "Produzentenprofil",
  contact: "Kontakt",
  fullPreview: "Vollständige Vorschau",
  producerBundle: "Producer-Bundle",
  fixedPrice: "Festpreis",
  buyBundle: "Bundle kaufen",
  exclusive: "Exklusiv",
  streams: "Streams",
  copies: "Kopien",
  commercialUse: "Kommerzielle Nutzung",
  nonCommercialUse: "Nicht-kommerzielle Nutzung",
  freeCommercialLicense: "Kostenlose kommerzielle Lizenz",
  freePracticeDownload: "Download zum Anhören und Üben",
  freeCommercialDownloadHint:
    "Gib deine Daten ein, um den Beat mit einer kostenlosen nicht-exklusiven Lizenz zu erhalten.",
  freePracticeDownloadHint:
    "Gib deine Daten ein, um den Beat zu erhalten. Dieser Download ist nur zum Anhören oder Üben.",
  rightsIncluded: "Enthaltene Rechte",
  personalUse: "Persönliche Nutzung",
  personalUseFullHint:
    "Vertrieb, Monetarisierung, Plattform-Uploads, bezahlte Auftritte und kommerzielle Veröffentlichungen sind nicht erlaubt.",
  download: "Beat herunterladen",
  prepare: "Wird vorbereitet…",
  beatDownloadAria: "Kostenloser Download von",
  apply: "Anwenden",
  couponPlaceholder: "Producer-Gutschein",
  discountApplied: "Rabatt angewendet: −{amount}",
  paymentStatus: "Status: {status}. Bestellnummer: {orderId}.",
  orderNumber: "Zahlung erhalten. Bestellnummer: {orderId}.",
  coordinatePurchase: "Kauf per E-Mail vereinbaren",
  noPaymentMethodsHint:
    "Dieser Produzent hat noch keine Zahlungsmethode verbunden. Kontaktiere ihn, um den Kauf zu vereinbaren.",
  paypalAvailable: "PayPal verfügbar",
  paypalHint:
    "Du kannst die Zahlung mit dem PayPal-Konto des Produzenten vereinbaren.",
  processingPayment: "Zahlung wird verarbeitet…",
  invalidCoupon: "Der Gutschein ist nicht gültig.",
  emailRequired: "Gib deine E-Mail für die Bestätigung ein.",
  paymentSetup:
    "Mercado Pago ist verbunden, aber der öffentliche Schlüssel fehlt.",
});

Object.assign(translations.es, {
  beats: "beats",
  withLicense: "con licencia",
  total: "Total",
  likeError: "No se pudo actualizar el like.",
  beatShared: "Beat compartido.",
  linkCopied: "Enlace copiado.",
  downloadError: "No se pudo preparar la descarga.",
});
Object.assign(translations.en, {
  beats: "beats",
  withLicense: "with license",
  total: "Total",
  likeError: "Could not update the like.",
  beatShared: "Beat shared.",
  linkCopied: "Link copied.",
  downloadError: "Could not prepare the download.",
});
Object.assign(translations.pt, {
  beats: "beats",
  withLicense: "com licença",
  total: "Total",
  likeError: "Não foi possível atualizar o like.",
  beatShared: "Beat compartilhado.",
  linkCopied: "Link copiado.",
  downloadError: "Não foi possível preparar o download.",
});
Object.assign(translations.it, {
  beats: "beat",
  withLicense: "con licenza",
  total: "Totale",
  likeError: "Impossibile aggiornare il like.",
  beatShared: "Beat condiviso.",
  linkCopied: "Link copiato.",
  downloadError: "Impossibile preparare il download.",
});
Object.assign(translations.de, {
  beats: "Beats",
  withLicense: "mit Lizenz",
  total: "Gesamt",
  likeError: "Like konnte nicht aktualisiert werden.",
  beatShared: "Beat geteilt.",
  linkCopied: "Link kopiert.",
  downloadError: "Download konnte nicht vorbereitet werden.",
});
Object.assign(translations.fr, {
  beats: "beats",
  withLicense: "avec licence",
  total: "Total",
  likeError: "Impossible de mettre à jour le like.",
  beatShared: "Beat partagé.",
  linkCopied: "Lien copié.",
  downloadError: "Impossible de préparer le téléchargement.",
});
Object.assign(translations.es, {
  publishedBeat: "beat publicado",
  publishedBeats: "beats publicados",
  nonExclusiveUse: "uso no exclusivo",
  videos: "Videos",
});
Object.assign(translations.en, {
  publishedBeat: "published beat",
  publishedBeats: "published beats",
  nonExclusiveUse: "non-exclusive use",
  videos: "Videos",
});
Object.assign(translations.pt, {
  publishedBeat: "beat publicado",
  publishedBeats: "beats publicados",
  nonExclusiveUse: "uso não exclusivo",
  videos: "Vídeos",
});
Object.assign(translations.it, {
  publishedBeat: "beat pubblicato",
  publishedBeats: "beat pubblicati",
  nonExclusiveUse: "uso non esclusivo",
  videos: "Video",
});
Object.assign(translations.de, {
  publishedBeat: "veröffentlichter Beat",
  publishedBeats: "veröffentlichte Beats",
  nonExclusiveUse: "nicht-exklusive Nutzung",
  videos: "Videos",
});
Object.assign(translations.fr, {
  publishedBeat: "beat publié",
  publishedBeats: "beats publiés",
  nonExclusiveUse: "usage non exclusif",
  videos: "Vidéos",
});

Object.assign(translations.es, {
  artistSpace: "Un espacio para artistas, productores y nuevas ideas.",
  soundSelection: "Una selección de sonidos para perderse.",
  play: "Reproducir",
  goFurther: "Soná más lejos",
  withYourStore: "con tu propia tienda",
  beatsThatSpeak: "BEATS QUE TIENEN ALGO QUE DECIR",
  storesForSound: "TIENDAS PARA TU SONIDO",
  clearLicenses: "LICENCIAS SIN VUELTAS",
  searchBeats: "Buscar beats",
});
Object.assign(translations.en, {
  artistSpace: "A space for artists, producers, and new ideas.",
  soundSelection: "A selection of sounds to get lost in.",
  play: "Play",
  goFurther: "Go further",
  withYourStore: "with your own store",
  beatsThatSpeak: "BEATS THAT HAVE SOMETHING TO SAY",
  storesForSound: "STORES FOR YOUR SOUND",
  clearLicenses: "CLEAR LICENSES",
  searchBeats: "Search beats",
});
Object.assign(translations.pt, {
  artistSpace: "Um espaço para artistas, produtores e novas ideias.",
  soundSelection: "Uma seleção de sons para se perder.",
  play: "Reproduzir",
  goFurther: "Vá mais longe",
  withYourStore: "com sua própria loja",
  beatsThatSpeak: "BEATS QUE TÊM ALGO A DIZER",
  storesForSound: "LOJAS PARA O SEU SOM",
  clearLicenses: "LICENÇAS SEM COMPLICAÇÃO",
  searchBeats: "Buscar beats",
});
Object.assign(translations.it, {
  artistSpace: "Uno spazio per artisti, produttori e nuove idee.",
  soundSelection: "Una selezione di suoni in cui perdersi.",
  play: "Riproduci",
  goFurther: "Vai più lontano",
  withYourStore: "con il tuo store",
  beatsThatSpeak: "BEAT CHE HANNO QUALCOSA DA DIRE",
  storesForSound: "STORE PER IL TUO SUONO",
  clearLicenses: "LICENZE SEMPLICI",
  searchBeats: "Cerca beat",
});
Object.assign(translations.de, {
  artistSpace: "Ein Raum für Künstler, Produzenten und neue Ideen.",
  soundSelection: "Eine Auswahl an Sounds zum Verlieren.",
  play: "Abspielen",
  goFurther: "Weiter gehen",
  withYourStore: "mit deinem eigenen Store",
  beatsThatSpeak: "BEATS MIT ETWAS ZU SAGEN",
  storesForSound: "STORES FÜR DEINEN SOUND",
  clearLicenses: "KLARE LIZENZEN",
  searchBeats: "Beats suchen",
});
Object.assign(translations.fr, {
  artistSpace: "Un espace pour les artistes, producteurs et nouvelles idées.",
  soundSelection: "Une sélection de sons dans lesquels se perdre.",
  play: "Lire",
  goFurther: "Aller plus loin",
  withYourStore: "avec votre boutique",
  beatsThatSpeak: "DES BEATS QUI ONT QUELQUE CHOSE À DIRE",
  storesForSound: "DES BOUTIQUES POUR VOTRE SON",
  clearLicenses: "DES LICENCES CLAIRES",
  searchBeats: "Rechercher des beats",
});

Object.assign(translations.es, { selectedTotal: "Total seleccionado" });
Object.assign(translations.en, { selectedTotal: "Selected total" });
Object.assign(translations.pt, { selectedTotal: "Total selecionado" });
Object.assign(translations.it, { selectedTotal: "Totale selezionato" });
Object.assign(translations.de, { selectedTotal: "Ausgewählte Summe" });
Object.assign(translations.fr, { selectedTotal: "Total sélectionné" });
Object.assign(translations.es, {
  viewFavorites: "Ver favoritos",
  viewCart: "Ver carrito",
  listenMusic: "Escuchar música",
  closePanel: "Cerrar panel",
});
Object.assign(translations.en, {
  viewFavorites: "View favorites",
  viewCart: "View cart",
  listenMusic: "Listen to music",
  closePanel: "Close panel",
});
Object.assign(translations.pt, {
  viewFavorites: "Ver favoritos",
  viewCart: "Ver carrinho",
  listenMusic: "Ouvir música",
  closePanel: "Fechar painel",
});
Object.assign(translations.it, {
  viewFavorites: "Vedi preferiti",
  viewCart: "Vedi carrello",
  listenMusic: "Ascolta musica",
  closePanel: "Chiudi pannello",
});
Object.assign(translations.de, {
  viewFavorites: "Favoriten ansehen",
  viewCart: "Warenkorb ansehen",
  listenMusic: "Musik hören",
  closePanel: "Panel schließen",
});
Object.assign(translations.fr, {
  viewFavorites: "Voir les favoris",
  viewCart: "Voir le panier",
  listenMusic: "Écouter la musique",
  closePanel: "Fermer le panneau",
});

Object.assign(translations.es, {
  searchStoreBeats: "Buscá por nombre, género, mood o tag...",
  filters: "Filtros",
  genre: "Género",
  mood: "Mood",
  musicalKey: "Tonalidad",
  allGenres: "Todos los géneros",
  allMoods: "Todos los moods",
  allKeys: "Todas las tonalidades",
  minBpm: "BPM mínimo",
  maxBpm: "BPM máximo",
  maxPrice: "Precio máximo",
  sortBy: "Ordenar por",
  newest: "Más recientes",
  oldest: "Más antiguos",
  mostLiked: "Más likeados",
  lowestPrice: "Precio más bajo",
  highestPrice: "Precio más alto",
  results: "resultados",
  clearFilters: "Limpiar filtros",
  noFilteredBeats: "No encontramos beats con esos filtros.",
});
Object.assign(translations.en, {
  searchStoreBeats: "Search by name, genre, mood, or tag...",
  filters: "Filters",
  genre: "Genre",
  mood: "Mood",
  musicalKey: "Key",
  allGenres: "All genres",
  allMoods: "All moods",
  allKeys: "All keys",
  minBpm: "Min BPM",
  maxBpm: "Max BPM",
  maxPrice: "Max price",
  sortBy: "Sort by",
  newest: "Newest",
  oldest: "Oldest",
  mostLiked: "Most liked",
  lowestPrice: "Lowest price",
  highestPrice: "Highest price",
  results: "results",
  clearFilters: "Clear filters",
  noFilteredBeats: "No beats match these filters.",
});
Object.assign(translations.pt, {
  searchStoreBeats: "Busque por nome, gênero, mood ou tag...",
  filters: "Filtros",
  genre: "Gênero",
  mood: "Mood",
  musicalKey: "Tonalidade",
  allGenres: "Todos os gêneros",
  allMoods: "Todos os moods",
  allKeys: "Todas as tonalidades",
  minBpm: "BPM mínimo",
  maxBpm: "BPM máximo",
  maxPrice: "Preço máximo",
  sortBy: "Ordenar por",
  newest: "Mais recentes",
  oldest: "Mais antigos",
  mostLiked: "Mais curtidos",
  lowestPrice: "Menor preço",
  highestPrice: "Maior preço",
  results: "resultados",
  clearFilters: "Limpar filtros",
  noFilteredBeats: "Nenhum beat corresponde a esses filtros.",
});
Object.assign(translations.it, {
  searchStoreBeats: "Cerca per nome, genere, mood o tag...",
  filters: "Filtri",
  genre: "Genere",
  mood: "Mood",
  musicalKey: "Tonalità",
  allGenres: "Tutti i generi",
  allMoods: "Tutti i mood",
  allKeys: "Tutte le tonalità",
  minBpm: "BPM minimo",
  maxBpm: "BPM massimo",
  maxPrice: "Prezzo massimo",
  sortBy: "Ordina per",
  newest: "Più recenti",
  oldest: "Meno recenti",
  mostLiked: "Più apprezzati",
  lowestPrice: "Prezzo più basso",
  highestPrice: "Prezzo più alto",
  results: "risultati",
  clearFilters: "Cancella filtri",
  noFilteredBeats: "Nessun beat corrisponde a questi filtri.",
});
Object.assign(translations.de, {
  searchStoreBeats: "Nach Name, Genre, Mood oder Tag suchen...",
  filters: "Filter",
  genre: "Genre",
  mood: "Mood",
  musicalKey: "Tonart",
  allGenres: "Alle Genres",
  allMoods: "Alle Moods",
  allKeys: "Alle Tonarten",
  minBpm: "Min. BPM",
  maxBpm: "Max. BPM",
  maxPrice: "Max. Preis",
  sortBy: "Sortieren nach",
  newest: "Neueste",
  oldest: "Älteste",
  mostLiked: "Beliebteste",
  lowestPrice: "Niedrigster Preis",
  highestPrice: "Höchster Preis",
  results: "Ergebnisse",
  clearFilters: "Filter löschen",
  noFilteredBeats: "Keine Beats entsprechen diesen Filtern.",
});
Object.assign(translations.fr, {
  searchStoreBeats: "Rechercher par nom, genre, mood ou tag...",
  filters: "Filtres",
  genre: "Genre",
  mood: "Mood",
  musicalKey: "Tonalité",
  allGenres: "Tous les genres",
  allMoods: "Tous les moods",
  allKeys: "Toutes les tonalités",
  minBpm: "BPM minimum",
  maxBpm: "BPM maximum",
  maxPrice: "Prix maximum",
  sortBy: "Trier par",
  newest: "Plus récents",
  oldest: "Plus anciens",
  mostLiked: "Les plus aimés",
  lowestPrice: "Prix le plus bas",
  highestPrice: "Prix le plus élevé",
  results: "résultats",
  clearFilters: "Effacer les filtres",
  noFilteredBeats: "Aucun beat ne correspond à ces filtres.",
});

Object.assign(translations.fr, {
  producerProfile: "Profil du producteur",
  contact: "Contacter",
  fullPreview: "Aperçu complet",
  producerBundle: "Pack du producteur",
  fixedPrice: "prix fixe",
  buyBundle: "Acheter le pack",
  exclusive: "Exclusive",
  streams: "Streams",
  copies: "Copies",
  commercialUse: "Usage commercial",
  nonCommercialUse: "Usage non commercial",
  beatDownloadAria: "Téléchargement gratuit de",
  freeCommercialLicense: "Licence commerciale gratuite",
  freePracticeDownload: "Télécharger pour écouter et pratiquer",
  freeCommercialDownloadHint:
    "Renseignez vos coordonnées pour recevoir le beat avec une licence gratuite et non exclusive.",
  freePracticeDownloadHint:
    "Renseignez vos coordonnées pour recevoir le beat. Ce téléchargement sert uniquement à l’écoute ou à la pratique.",
  rightsIncluded: "Droits inclus",
  personalUse: "Usage personnel",
  personalUseFullHint:
    "La distribution, la monétisation, la mise en ligne sur des plateformes, les concerts payants et les sorties commerciales ne sont pas autorisées.",
  prepare: "Préparation…",
  download: "Télécharger le beat",
  invalidCoupon: "Le coupon n’est pas valide.",
  discountApplied: "Remise appliquée : −{amount}",
  emailRequired: "Saisissez votre e-mail pour recevoir la confirmation.",
  orderNumber: "Paiement reçu. Votre commande porte le numéro {orderId}.",
  paymentSetup:
    "Mercado Pago est connecté, mais la clé publique n’est pas configurée.",
  paymentStatus: "Statut : {status}. Numéro de commande : {orderId}.",
  couponPlaceholder: "Coupon du producteur",
  apply: "Appliquer",
  coordinatePurchase: "Organiser l’achat par e-mail",
  noPaymentMethodsHint:
    "Ce producteur n’a pas encore connecté de moyen de paiement. Contactez-le pour organiser l’achat de cette licence.",
  paypalAvailable: "PayPal disponible",
  paypalHint:
    "Vous pouvez organiser ce paiement avec le compte PayPal du producteur.",
  processingPayment: "Paiement en cours…",
});

Object.assign(translations.es, {
  returnToWorld: "Volvé a tu mundo",
  signIn: "Iniciar sesión",
  alreadyHaveAccount: "¿Ya tenés una cuenta?",
  accessYourMusic: "Accedé a tus playlists, recomendaciones y compras.",
  signingIn: "Ingresando…",
  email: "Email",
  passwordLabel: "Contraseña",
  passwordPlaceholder: "Tu contraseña",
  noAccountYet: "¿Todavía no tenés cuenta?",
  register: "Registrate",
  openingBackoffice: "Abriendo tu backoffice…",
  accountActiveRedirect: "Tu cuenta ya está activa. Te llevamos al panel correspondiente.",
  returningLanding: "Volviendo a la landing…",
  chooseGenres: "¿Qué querés escuchar?",
  chooseGenresHint: "Elegí todos los estilos que te representan para personalizar tus playlists.",
  surpriseMe: "Sorprendeme",
});
Object.assign(translations.en, {
  returnToWorld: "Return to your world",
  signIn: "Sign in",
  alreadyHaveAccount: "Already have an account?",
  accessYourMusic: "Access your playlists, recommendations, and purchases.",
  signingIn: "Signing in…",
  email: "Email",
  passwordLabel: "Password",
  passwordPlaceholder: "Your password",
  noAccountYet: "Don’t have an account yet?",
  register: "Sign up",
  openingBackoffice: "Opening your back office…",
  accountActiveRedirect: "Your account is active. We are taking you to the right panel.",
  returningLanding: "Returning to the landing page…",
  chooseGenres: "What do you want to listen to?",
  chooseGenresHint: "Choose every style that represents you to personalize your playlists.",
  surpriseMe: "Surprise me",
});
Object.assign(translations.pt, {
  returnToWorld: "Volte ao seu mundo",
  signIn: "Entrar",
  alreadyHaveAccount: "Já tem uma conta?",
  accessYourMusic: "Acesse suas playlists, recomendações e compras.",
  signingIn: "Entrando…",
  email: "Email",
  passwordLabel: "Senha",
  passwordPlaceholder: "Sua senha",
  noAccountYet: "Ainda não tem uma conta?",
  register: "Cadastre-se",
  openingBackoffice: "Abrindo seu backoffice…",
  accountActiveRedirect: "Sua conta está ativa. Vamos levar você ao painel correspondente.",
  returningLanding: "Voltando à página inicial…",
  chooseGenres: "O que você quer ouvir?",
  chooseGenresHint: "Escolha todos os estilos que representam você para personalizar suas playlists.",
  surpriseMe: "Surpreenda-me",
});
Object.assign(translations.it, {
  returnToWorld: "Torna al tuo mondo",
  signIn: "Accedi",
  alreadyHaveAccount: "Hai già un account?",
  accessYourMusic: "Accedi alle tue playlist, ai consigli e agli acquisti.",
  signingIn: "Accesso…",
  email: "Email",
  passwordLabel: "Password",
  passwordPlaceholder: "La tua password",
  noAccountYet: "Non hai ancora un account?",
  register: "Registrati",
  openingBackoffice: "Apertura del backoffice…",
  accountActiveRedirect: "Il tuo account è attivo. Ti portiamo al pannello corretto.",
  returningLanding: "Ritorno alla pagina iniziale…",
  chooseGenres: "Cosa vuoi ascoltare?",
  chooseGenresHint: "Scegli tutti gli stili che ti rappresentano per personalizzare le tue playlist.",
  surpriseMe: "Sorprendimi",
});
Object.assign(translations.de, {
  returnToWorld: "Kehre in deine Welt zurück",
  signIn: "Anmelden",
  alreadyHaveAccount: "Hast du bereits ein Konto?",
  accessYourMusic: "Greife auf deine Playlists, Empfehlungen und Käufe zu.",
  signingIn: "Anmeldung…",
  email: "E-Mail",
  passwordLabel: "Passwort",
  passwordPlaceholder: "Dein Passwort",
  noAccountYet: "Noch kein Konto?",
  register: "Registrieren",
  openingBackoffice: "Backoffice wird geöffnet…",
  accountActiveRedirect: "Dein Konto ist aktiv. Du wirst zum passenden Bereich weitergeleitet.",
  returningLanding: "Zurück zur Startseite…",
  chooseGenres: "Was möchtest du hören?",
  chooseGenresHint: "Wähle alle Stile, die dich repräsentieren, um deine Playlists zu personalisieren.",
  surpriseMe: "Überrasche mich",
});
Object.assign(translations.fr, {
  returnToWorld: "Retournez dans votre monde",
  signIn: "Se connecter",
  alreadyHaveAccount: "Vous avez déjà un compte ?",
  accessYourMusic: "Accédez à vos playlists, recommandations et achats.",
  signingIn: "Connexion…",
  email: "E-mail",
  passwordLabel: "Mot de passe",
  passwordPlaceholder: "Votre mot de passe",
  noAccountYet: "Vous n’avez pas encore de compte ?",
  register: "Inscrivez-vous",
  openingBackoffice: "Ouverture de votre backoffice…",
  accountActiveRedirect: "Votre compte est actif. Nous vous redirigeons vers le bon espace.",
  returningLanding: "Retour à la page d’accueil…",
  chooseGenres: "Qu’avez-vous envie d’écouter ?",
  chooseGenresHint: "Choisissez les styles qui vous représentent pour personnaliser vos playlists.",
  surpriseMe: "Surprenez-moi",
  invalidCredentials: "E-mail ou mot de passe invalide.",
  loginError: "Impossible de se connecter.",
  sessionStarted: "Connexion réussie",
});
Object.assign(translations.es, {
  invalidCredentials: "Email o contraseña inválidos.",
  loginError: "No se pudo iniciar sesión.",
  sessionStarted: "Sesión iniciada",
});
Object.assign(translations.en, {
  invalidCredentials: "Invalid email or password.",
  loginError: "Could not sign in.",
  sessionStarted: "Signed in",
});
Object.assign(translations.pt, {
  invalidCredentials: "Email ou senha inválidos.",
  loginError: "Não foi possível entrar.",
  sessionStarted: "Login realizado",
});
Object.assign(translations.it, {
  invalidCredentials: "Email o password non validi.",
  loginError: "Impossibile accedere.",
  sessionStarted: "Accesso effettuato",
});
Object.assign(translations.de, {
  invalidCredentials: "Ungültige E-Mail oder ungültiges Passwort.",
  loginError: "Anmeldung nicht möglich.",
  sessionStarted: "Erfolgreich angemeldet",
});
Object.assign(translations.es, {
  verifiedProducer: "Productor verificado", releaseCount: "lanzamientos", listeners: "oyentes", enableAlerts: "Activar alertas", disableAlerts: "Desactivar alertas", subscribe: "Suscribirme", subscribed: "Suscripto", follow: "Seguir", following: "Siguiendo", today: "hoy", newVibe: "Nueva vibra", soundRadar: "Tu radar sonoro", discoveryTitle: "Descubrí algo que te siga el ritmo.", discoveryDescription: "Seguí productores, recibí lanzamientos y encontrá sonidos con una búsqueda que entiende la intención, no solo las palabras exactas.", followingCount: "siguiendo", savedSearchesCount: "búsquedas guardadas", forYou: "Para vos", history: "Historial", saved: "Guardadas", aiActive: "AI activa", searchWithAI: "Buscar con AI", saveSearch: "Guardar búsqueda", filters: "Filtros", duration: "Duración", shortDuration: "Menos de 2:30", mediumDuration: "2:30 a 4:00", longDuration: "Más de 4:00", licenseType: "Tipo de licencia", license: "Licencia", priceRange: "Rango de precio", free: "Gratis", upTo10k: "Hasta $10k", upTo25k: "Hasta $25k", over25k: "Más de $25k", includedFiles: "Archivos incluidos", verified: "Verificados", sortResults: "Ordenar resultados", relevance: "Más relevantes", conversion: "Mayor conversión", semanticHint: "La búsqueda semántica está priorizando mood, género y tags relacionados con tu intención.", releaseFeed: "Feed de lanzamientos", releaseFeedDescription: "Novedades de productores que podrían encajar con vos.", realTime: "en tiempo real", noReleases: "Todavía no hay lanzamientos para mostrar.", explainableRecommendation: "Recomendación explicable", recommendationReason: "Te lo recomendamos porque coincide con", yourSearch: "tu búsqueda", listen: "Escuchar", startListeningRecommendations: "Comenzá a escuchar para recibir recomendaciones.", producersToFollow: "Productores para seguir", buildYourFeed: "Armá tu feed con las voces que más te interesan.", recommended: "recomendados", yourNetwork: "Tu red", active: "activos", noFollowing: "Todavía no seguís a nadie.", followToFeed: "Activá “Seguir” en un productor para convertir su catálogo en tu feed.", latestReleases: "Últimos lanzamientos", keepListening: "Seguir escuchando", recentHistory: "Tu historial reciente", plays: "reproducciones", historyEmpty: "Tu historial está vacío.", historyEmptyHint: "Reproducí un beat y lo vas a encontrar acá para seguir desde donde lo dejaste.", savedSearchesTitle: "Búsquedas guardadas", returnToFindings: "Volvé a tus mejores hallazgos.", savedCount: "guardadas", use: "Usar", saveCurrentSearchHint: "Guardá tu búsqueda actual para recibir novedades sobre ese sonido.", alertsSummary: "Alertas y resumen", yourWeek: "Tu semana en sonido.", weeklySummary: "Recibí un resumen semanal con lanzamientos, kits y oportunidades que no querés perderte.", newSoundKits: "Nuevos sound kits", discountsOffers: "Descuentos y ofertas", nextSummary: "Próximo resumen: lunes", removeSavedSearch: "Borrar"
});
Object.assign(translations.en, {
  verifiedProducer: "Verified producer", releaseCount: "releases", listeners: "listeners", enableAlerts: "Enable alerts", disableAlerts: "Disable alerts", subscribe: "Subscribe", subscribed: "Subscribed", follow: "Follow", following: "Following", today: "today", newVibe: "New vibe", soundRadar: "Your sound radar", discoveryTitle: "Discover something that matches your rhythm.", discoveryDescription: "Follow producers, get releases, and find sounds with a search that understands intent, not just exact words.", followingCount: "following", savedSearchesCount: "saved searches", forYou: "For you", history: "History", saved: "Saved", aiActive: "AI on", searchWithAI: "Search with AI", saveSearch: "Save search", filters: "Filters", duration: "Duration", shortDuration: "Under 2:30", mediumDuration: "2:30 to 4:00", longDuration: "Over 4:00", licenseType: "License type", license: "License", priceRange: "Price range", free: "Free", upTo10k: "Up to $10k", upTo25k: "Up to $25k", over25k: "Over $25k", includedFiles: "Included files", verified: "Verified", sortResults: "Sort results", relevance: "Most relevant", conversion: "Highest conversion", semanticHint: "Semantic search is prioritizing mood, genre, and tags related to your intent.", releaseFeed: "Release feed", releaseFeedDescription: "New releases from producers who may be a good fit for you.", realTime: "real time", noReleases: "There are no releases to show yet.", explainableRecommendation: "Explainable recommendation", recommendationReason: "We recommend it because it matches", yourSearch: "your search", listen: "Listen", startListeningRecommendations: "Start listening to receive recommendations.", producersToFollow: "Producers to follow", buildYourFeed: "Build your feed with the voices that interest you most.", recommended: "recommended", yourNetwork: "Your network", active: "active", noFollowing: "You are not following anyone yet.", followToFeed: "Select “Follow” on a producer to turn their catalog into your feed.", latestReleases: "Latest releases", keepListening: "Keep listening", recentHistory: "Your recent history", plays: "plays", historyEmpty: "Your history is empty.", historyEmptyHint: "Play a beat and you will find it here to continue where you left off.", savedSearchesTitle: "Saved searches", returnToFindings: "Return to your best finds.", savedCount: "saved", use: "Use", saveCurrentSearchHint: "Save your current search to get updates about that sound.", alertsSummary: "Alerts and summary", yourWeek: "Your week in sound.", weeklySummary: "Get a weekly summary with releases, kits, and opportunities you do not want to miss.", newSoundKits: "New sound kits", discountsOffers: "Discounts and offers", nextSummary: "Next summary: Monday", removeSavedSearch: "Delete"
});
Object.assign(translations.pt, {
  verifiedProducer: "Produtor verificado", releaseCount: "lançamentos", listeners: "ouvintes", enableAlerts: "Ativar alertas", disableAlerts: "Desativar alertas", subscribe: "Inscrever-se", subscribed: "Inscrito", follow: "Seguir", following: "Seguindo", today: "hoje", newVibe: "Nova vibe", soundRadar: "Seu radar sonoro", discoveryTitle: "Descubra algo que acompanha seu ritmo.", discoveryDescription: "Siga produtores, receba lançamentos e encontre sons com uma busca que entende a intenção, não apenas palavras exatas.", followingCount: "seguindo", savedSearchesCount: "buscas salvas", forYou: "Para você", history: "Histórico", saved: "Salvas", aiActive: "IA ativa", searchWithAI: "Buscar com IA", saveSearch: "Salvar busca", filters: "Filtros", duration: "Duração", shortDuration: "Menos de 2:30", mediumDuration: "2:30 a 4:00", longDuration: "Mais de 4:00", licenseType: "Tipo de licença", license: "Licença", priceRange: "Faixa de preço", free: "Grátis", upTo10k: "Até $10k", upTo25k: "Até $25k", over25k: "Mais de $25k", includedFiles: "Arquivos incluídos", verified: "Verificados", sortResults: "Ordenar resultados", relevance: "Mais relevantes", conversion: "Maior conversão", semanticHint: "A busca semântica prioriza mood, gênero e tags relacionados à sua intenção.", releaseFeed: "Feed de lançamentos", releaseFeedDescription: "Novidades de produtores que podem combinar com você.", realTime: "em tempo real", noReleases: "Ainda não há lançamentos para mostrar.", explainableRecommendation: "Recomendação explicável", recommendationReason: "Recomendamos porque combina com", yourSearch: "sua busca", listen: "Ouvir", startListeningRecommendations: "Comece a ouvir para receber recomendações.", producersToFollow: "Produtores para seguir", buildYourFeed: "Monte seu feed com as vozes que mais interessam a você.", recommended: "recomendados", yourNetwork: "Sua rede", active: "ativos", noFollowing: "Você ainda não segue ninguém.", followToFeed: "Ative “Seguir” em um produtor para transformar o catálogo dele no seu feed.", latestReleases: "Últimos lançamentos", keepListening: "Continue ouvindo", recentHistory: "Seu histórico recente", plays: "reproduções", historyEmpty: "Seu histórico está vazio.", historyEmptyHint: "Reproduza um beat e ele aparecerá aqui para continuar de onde parou.", savedSearchesTitle: "Buscas salvas", returnToFindings: "Volte às suas melhores descobertas.", savedCount: "salvas", use: "Usar", saveCurrentSearchHint: "Salve sua busca atual para receber novidades sobre esse som.", alertsSummary: "Alertas e resumo", yourWeek: "Sua semana em som.", weeklySummary: "Receba um resumo semanal com lançamentos, kits e oportunidades que você não quer perder.", newSoundKits: "Novos sound kits", discountsOffers: "Descontos e ofertas", nextSummary: "Próximo resumo: segunda-feira", removeSavedSearch: "Excluir"
});
Object.assign(translations.it, {
  verifiedProducer: "Produttore verificato", releaseCount: "uscite", listeners: "ascoltatori", enableAlerts: "Attiva avvisi", disableAlerts: "Disattiva avvisi", subscribe: "Iscriviti", subscribed: "Iscritto", follow: "Segui", following: "Segui già", today: "oggi", newVibe: "Nuova vibe", soundRadar: "Il tuo radar sonoro", discoveryTitle: "Scopri qualcosa che segue il tuo ritmo.", discoveryDescription: "Segui i produttori, ricevi le nuove uscite e trova suoni con una ricerca che capisce l’intento, non solo le parole esatte.", followingCount: "seguiti", savedSearchesCount: "ricerche salvate", forYou: "Per te", history: "Cronologia", saved: "Salvate", aiActive: "IA attiva", searchWithAI: "Cerca con IA", saveSearch: "Salva ricerca", filters: "Filtri", duration: "Durata", shortDuration: "Meno di 2:30", mediumDuration: "2:30–4:00", longDuration: "Oltre 4:00", licenseType: "Tipo di licenza", license: "Licenza", priceRange: "Fascia di prezzo", free: "Gratis", upTo10k: "Fino a $10k", upTo25k: "Fino a $25k", over25k: "Oltre $25k", includedFiles: "File inclusi", verified: "Verificati", sortResults: "Ordina risultati", relevance: "Più rilevanti", conversion: "Conversione maggiore", semanticHint: "La ricerca semantica dà priorità a mood, genere e tag legati al tuo intento.", releaseFeed: "Feed delle uscite", releaseFeedDescription: "Novità di produttori che potrebbero piacerti.", realTime: "in tempo reale", noReleases: "Non ci sono ancora uscite da mostrare.", explainableRecommendation: "Raccomandazione spiegata", recommendationReason: "Te lo consigliamo perché corrisponde a", yourSearch: "la tua ricerca", listen: "Ascolta", startListeningRecommendations: "Inizia ad ascoltare per ricevere consigli.", producersToFollow: "Produttori da seguire", buildYourFeed: "Crea il tuo feed con le voci che ti interessano di più.", recommended: "consigliati", yourNetwork: "La tua rete", active: "attivi", noFollowing: "Non segui ancora nessuno.", followToFeed: "Attiva “Segui” su un produttore per trasformare il suo catalogo nel tuo feed.", latestReleases: "Ultime uscite", keepListening: "Continua ad ascoltare", recentHistory: "La tua cronologia recente", plays: "riproduzioni", historyEmpty: "La cronologia è vuota.", historyEmptyHint: "Riproduci un beat e lo troverai qui per riprendere da dove avevi lasciato.", savedSearchesTitle: "Ricerche salvate", returnToFindings: "Torna alle tue migliori scoperte.", savedCount: "salvate", use: "Usa", saveCurrentSearchHint: "Salva la ricerca attuale per ricevere novità su quel suono.", alertsSummary: "Avvisi e riepilogo", yourWeek: "La tua settimana nel suono.", weeklySummary: "Ricevi un riepilogo settimanale con uscite, kit e opportunità da non perdere.", newSoundKits: "Nuovi sound kit", discountsOffers: "Sconti e offerte", nextSummary: "Prossimo riepilogo: lunedì", removeSavedSearch: "Elimina"
});
Object.assign(translations.de, {
  verifiedProducer: "Verifizierter Produzent", releaseCount: "Veröffentlichungen", listeners: "Hörer", enableAlerts: "Benachrichtigungen aktivieren", disableAlerts: "Benachrichtigungen deaktivieren", subscribe: "Abonnieren", subscribed: "Abonniert", follow: "Folgen", following: "Du folgst", today: "heute", newVibe: "Neue Vibe", soundRadar: "Dein Sound-Radar", discoveryTitle: "Entdecke etwas für deinen Rhythmus.", discoveryDescription: "Folge Produzenten, erhalte neue Releases und finde Sounds mit einer Suche, die Absichten statt nur exakter Wörter versteht.", followingCount: "folgend", savedSearchesCount: "gespeicherte Suchen", forYou: "Für dich", history: "Verlauf", saved: "Gespeichert", aiActive: "KI aktiv", searchWithAI: "Mit KI suchen", saveSearch: "Suche speichern", filters: "Filter", duration: "Dauer", shortDuration: "Unter 2:30", mediumDuration: "2:30 bis 4:00", longDuration: "Über 4:00", licenseType: "Lizenztyp", license: "Lizenz", priceRange: "Preisspanne", free: "Kostenlos", upTo10k: "Bis $10k", upTo25k: "Bis $25k", over25k: "Über $25k", includedFiles: "Enthaltene Dateien", verified: "Verifiziert", sortResults: "Ergebnisse sortieren", relevance: "Relevanteste", conversion: "Höchste Conversion", semanticHint: "Die semantische Suche priorisiert Mood, Genre und Tags passend zu deiner Absicht.", releaseFeed: "Release-Feed", releaseFeedDescription: "Neue Releases von Produzenten, die zu dir passen könnten.", realTime: "in Echtzeit", noReleases: "Noch keine Releases vorhanden.", explainableRecommendation: "Erklärbare Empfehlung", recommendationReason: "Wir empfehlen ihn, weil er zu", yourSearch: "deiner Suche", listen: "Anhören", startListeningRecommendations: "Höre etwas, um Empfehlungen zu erhalten.", producersToFollow: "Produzenten zum Folgen", buildYourFeed: "Stelle deinen Feed mit den Stimmen zusammen, die dich interessieren.", recommended: "empfohlen", yourNetwork: "Dein Netzwerk", active: "aktiv", noFollowing: "Du folgst noch niemandem.", followToFeed: "Wähle bei einem Produzenten „Folgen“, um seinen Katalog in deinen Feed zu übernehmen.", latestReleases: "Neueste Releases", keepListening: "Weiterhören", recentHistory: "Dein letzter Verlauf", plays: "Wiedergaben", historyEmpty: "Dein Verlauf ist leer.", historyEmptyHint: "Spiele einen Beat ab, dann findest du ihn hier wieder.", savedSearchesTitle: "Gespeicherte Suchen", returnToFindings: "Kehre zu deinen besten Funden zurück.", savedCount: "gespeichert", use: "Verwenden", saveCurrentSearchHint: "Speichere deine aktuelle Suche, um Neuigkeiten zu diesem Sound zu erhalten.", alertsSummary: "Benachrichtigungen und Zusammenfassung", yourWeek: "Deine Woche im Sound.", weeklySummary: "Erhalte eine wöchentliche Zusammenfassung mit Releases, Kits und Chancen, die du nicht verpassen möchtest.", newSoundKits: "Neue Sound-Kits", discountsOffers: "Rabatte und Angebote", nextSummary: "Nächste Zusammenfassung: Montag", removeSavedSearch: "Löschen"
});
Object.assign(translations.fr, {
  verifiedProducer: "Producteur vérifié", releaseCount: "sorties", listeners: "auditeurs", enableAlerts: "Activer les alertes", disableAlerts: "Désactiver les alertes", subscribe: "S’abonner", subscribed: "Abonné", follow: "Suivre", following: "Suivi", today: "aujourd’hui", newVibe: "Nouvelle vibe", soundRadar: "Votre radar sonore", discoveryTitle: "Découvrez un son qui suit votre rythme.", discoveryDescription: "Suivez des producteurs, recevez leurs sorties et trouvez des sons avec une recherche qui comprend l’intention, pas seulement les mots exacts.", followingCount: "suivis", savedSearchesCount: "recherches enregistrées", forYou: "Pour vous", history: "Historique", saved: "Enregistrées", aiActive: "IA active", searchWithAI: "Rechercher avec l’IA", saveSearch: "Enregistrer la recherche", filters: "Filtres", duration: "Durée", shortDuration: "Moins de 2 min 30", mediumDuration: "De 2 min 30 à 4 min", longDuration: "Plus de 4 min", licenseType: "Type de licence", license: "Licence", priceRange: "Fourchette de prix", free: "Gratuit", upTo10k: "Jusqu’à 10k $", upTo25k: "Jusqu’à 25k $", over25k: "Plus de 25k $", includedFiles: "Fichiers inclus", verified: "Vérifiés", sortResults: "Trier les résultats", relevance: "Plus pertinents", conversion: "Meilleure conversion", semanticHint: "La recherche sémantique privilégie les moods, genres et tags liés à votre intention.", releaseFeed: "Fil des sorties", releaseFeedDescription: "Les nouveautés de producteurs qui pourraient vous correspondre.", realTime: "en temps réel", noReleases: "Aucune sortie à afficher pour le moment.", explainableRecommendation: "Recommandation expliquée", recommendationReason: "Nous vous le recommandons car il correspond à", yourSearch: "votre recherche", listen: "Écouter", startListeningRecommendations: "Commencez à écouter pour recevoir des recommandations.", producersToFollow: "Producteurs à suivre", buildYourFeed: "Construisez votre fil avec les artistes qui vous intéressent le plus.", recommended: "recommandés", yourNetwork: "Votre réseau", active: "actifs", noFollowing: "Vous ne suivez encore personne.", followToFeed: "Activez « Suivre » sur un producteur pour intégrer son catalogue à votre fil.", latestReleases: "Dernières sorties", keepListening: "Continuer l’écoute", recentHistory: "Votre historique récent", plays: "lectures", historyEmpty: "Votre historique est vide.", historyEmptyHint: "Écoutez un beat pour le retrouver ici et reprendre là où vous vous êtes arrêté.", savedSearchesTitle: "Recherches enregistrées", returnToFindings: "Retournez à vos meilleures trouvailles.", savedCount: "enregistrées", use: "Utiliser", saveCurrentSearchHint: "Enregistrez votre recherche actuelle pour recevoir des nouveautés sur ce son.", alertsSummary: "Alertes et résumé", yourWeek: "Votre semaine en musique.", weeklySummary: "Recevez un résumé hebdomadaire avec les sorties, kits et opportunités à ne pas manquer.", newSoundKits: "Nouveaux sound kits", discountsOffers: "Réductions et offres", nextSummary: "Prochain résumé : lundi", removeSavedSearch: "Supprimer"
});

Object.assign(translations.es, { navKits: "Kits y servicios", openMenu: "Abrir menú", share: "Compartir", pause: "Pausar", consult: "Consultar", noLicense: "sin licencia", likes: "likes", addToPlaylist: "Agregar a una playlist", noFilteredTitle: "Todavía no encontramos beats con ese filtro.", noFilteredHint: "Probá otra búsqueda o volvé pronto: los productores están subiendo material.", moreForCreating: "02 / Más para crear", readySounds: "Sonidos listos.", advancingServices: "Servicios que avanzan.", kitsDescription: "Explorá sound kits y encontrá productores para llevar una idea desde el primer loop hasta la entrega final.", soundKits: "Sound kits", soundKitsHint: "Loops, samples, MIDI y presets.", publishedCount: "publicados", byProducer: "por", viewStore: "Ver tienda", kitsComing: "Los primeros sound kits están por llegar.", kitsComingHint: "Los productores podrán vender paquetes de samples y sonidos con descarga inmediata.", services: "Servicios", servicesHint: "Producción, mezcla y mastering.", days: "días", requestService: "Solicitar servicio", servicesComing: "Próximamente: servicios personalizados de productores.", producerSectionKicker: "02 / Para productores", producerSectionTitle: "Tu música merece una casa.", producerSectionDescription: "Subí tus beats, armá tu identidad y vendé licencias en un espacio que se sienta tan tuyo como tu sonido.", createStoreFree: "Crear mi tienda gratis", uploadPublish: "Subí y publicá", atYourPace: "a tu ritmo.", filesLicensesSales: "Tus archivos, tus licencias, tu forma de vender.", yourStore: "Tu tienda,", yourIdentity: "tu identidad.", customizeStore: "Personalizá colores, portada, bio y dominio.", yourDashboard: "Tu tablero", everythingMatters: "Todo lo que importa,", onePlace: "en un solo lugar.", thisMonth: "este mes", madeToMove: "03 / Hecho para moverse", flowTitle: "Todo fluye cuando el sonido encuentra su lugar.", flowDescription: "Desde el primer play hasta la primera venta, diseñamos cada paso para que artistas y productores se concentren en lo que mejor saben hacer.", listenWithoutFriction: "Escuchá sin fricción", listenHint: "Previews, waveforms y filtros pensados para encontrar esa vibra en segundos.", sellClearly: "Vendé con claridad", sellHint: "Licencias simples, checkout seguro y todo lo que necesitás para cobrar.", goFurtherHint: "Una tienda que se adapta a vos, desde un link hasta tu propio dominio.", pricingHint: "Sin vueltas. Sin letra chica rara. Subí tu sonido y empezá a construir algo propio.", faq: "Preguntas frecuentes", importantWithoutNoise: "Lo importante,", withoutNoise: "sin ruido.", drawerSelection: "Tu selección", cart: "Carrito", playlists: "Playlists", favorites: "Favoritos", emptyCart: "Tu carrito está vacío.", addLicenseHint: "Agregá una licencia desde el catálogo para verla acá.", remove: "Quitar", buyInStore: "Comprar en su tienda", purchaseInStoreHint: "La compra se completa en la tienda del productor, donde vas a elegir la licencia y el medio de pago disponible.", newPlaylist: "Nueva playlist", playlistName: "Nombre de la playlist", optionalDescription: "Descripción opcional", save: "Guardar", createPlaylist: "Crear playlist", saving: "Guardando…", emptyPlaylists: "Todavía no tenés playlists.", saveBeatsHint: "Guardá una selección de beats para volver a escucharla cuando quieras.", choosePlaylistHint: "Elegí una playlist o creá una nueva.", sharePlaylist: "Compartir", addToThisPlaylist: "Agregar a esta playlist", emptyPlaylist: "Esta playlist todavía está vacía.", moveUp: "Subir beat", moveDown: "Bajar beat", removeBeat: "Quitar", emptyFavorites: "Todavía no guardaste favoritos.", favoritesHint: "Usá el corazón de cada beat para armar tu lista.", openFaq: "Abrir pregunta" });
Object.assign(translations.en, { navKits: "Kits and services", openMenu: "Open menu", share: "Share", pause: "Pause", consult: "Ask for price", noLicense: "no license", likes: "likes", addToPlaylist: "Add to a playlist", noFilteredTitle: "We could not find beats with that filter yet.", noFilteredHint: "Try another search or come back soon: producers are uploading new material.", moreForCreating: "02 / More to create", readySounds: "Sounds ready.", advancingServices: "Services that move you forward.", kitsDescription: "Explore sound kits and find producers to take an idea from the first loop to final delivery.", soundKits: "Sound kits", soundKitsHint: "Loops, samples, MIDI, and presets.", publishedCount: "published", byProducer: "by", viewStore: "View store", kitsComing: "The first sound kits are on their way.", kitsComingHint: "Producers will be able to sell sample and sound packs with instant delivery.", services: "Services", servicesHint: "Production, mixing, and mastering.", days: "days", requestService: "Request service", servicesComing: "Coming soon: custom producer services.", producerSectionKicker: "02 / For producers", producerSectionTitle: "Your music deserves a home.", producerSectionDescription: "Upload your beats, build your identity, and sell licenses in a space that feels like you.", createStoreFree: "Create my store for free", uploadPublish: "Upload and publish", atYourPace: "at your pace.", filesLicensesSales: "Your files, your licenses, your way to sell.", yourStore: "Your store,", yourIdentity: "your identity.", customizeStore: "Customize colors, cover, bio, and domain.", yourDashboard: "Your dashboard", everythingMatters: "Everything that matters,", onePlace: "in one place.", thisMonth: "this month", madeToMove: "03 / Made to move", flowTitle: "Everything flows when sound finds its place.", flowDescription: "From the first play to the first sale, every step is designed so artists and producers can focus on what they do best.", listenWithoutFriction: "Listen without friction", listenHint: "Previews, waveforms, and filters designed to find that vibe in seconds.", sellClearly: "Sell with clarity", sellHint: "Simple licenses, secure checkout, and everything you need to get paid.", goFurtherHint: "A store that adapts to you, from one link to your own domain.", pricingHint: "No runaround. No strange fine print. Upload your sound and start building something of your own.", faq: "Frequently asked questions", importantWithoutNoise: "What matters,", withoutNoise: "without noise.", drawerSelection: "Your selection", cart: "Cart", playlists: "Playlists", favorites: "Favorites", emptyCart: "Your cart is empty.", addLicenseHint: "Add a license from the catalog to see it here.", remove: "Remove", buyInStore: "Buy in their store", purchaseInStoreHint: "Purchase is completed in the producer’s store, where you choose the license and available payment method.", newPlaylist: "New playlist", playlistName: "Playlist name", optionalDescription: "Optional description", save: "Save", createPlaylist: "Create playlist", saving: "Saving…", emptyPlaylists: "You do not have playlists yet.", saveBeatsHint: "Save a selection of beats to listen again whenever you want.", choosePlaylistHint: "Choose a playlist or create a new one.", sharePlaylist: "Share", addToThisPlaylist: "Add to this playlist", emptyPlaylist: "This playlist is still empty.", moveUp: "Move beat up", moveDown: "Move beat down", removeBeat: "Remove", emptyFavorites: "You have not saved favorites yet.", favoritesHint: "Use the heart on each beat to build your list.", openFaq: "Open question" });
Object.assign(translations.pt, { navKits: "Kits e serviços", openMenu: "Abrir menu", share: "Compartilhar", pause: "Pausar", consult: "Consultar", noLicense: "sem licença", likes: "curtidas", addToPlaylist: "Adicionar a uma playlist", noFilteredTitle: "Ainda não encontramos beats com esse filtro.", noFilteredHint: "Tente outra busca ou volte em breve: os produtores estão enviando material.", moreForCreating: "02 / Mais para criar", readySounds: "Sons prontos.", advancingServices: "Serviços que fazem avançar.", kitsDescription: "Explore sound kits e encontre produtores para levar uma ideia do primeiro loop à entrega final.", soundKits: "Sound kits", soundKitsHint: "Loops, samples, MIDI e presets.", publishedCount: "publicados", byProducer: "por", viewStore: "Ver loja", kitsComing: "Os primeiros sound kits estão chegando.", kitsComingHint: "Produtores poderão vender pacotes de samples e sons com download imediato.", services: "Serviços", servicesHint: "Produção, mixagem e masterização.", days: "dias", requestService: "Solicitar serviço", servicesComing: "Em breve: serviços personalizados de produtores.", producerSectionKicker: "02 / Para produtores", producerSectionTitle: "Sua música merece uma casa.", producerSectionDescription: "Envie seus beats, crie sua identidade e venda licenças em um espaço com a sua cara.", createStoreFree: "Criar minha loja grátis", uploadPublish: "Envie e publique", atYourPace: "no seu ritmo.", filesLicensesSales: "Seus arquivos, suas licenças, sua forma de vender.", yourStore: "Sua loja,", yourIdentity: "sua identidade.", customizeStore: "Personalize cores, capa, bio e domínio.", yourDashboard: "Seu painel", everythingMatters: "Tudo o que importa,", onePlace: "em um só lugar.", thisMonth: "este mês", madeToMove: "03 / Feito para avançar", flowTitle: "Tudo flui quando o som encontra seu lugar.", flowDescription: "Do primeiro play à primeira venda, cada passo foi pensado para artistas e produtores se concentrarem no que fazem melhor.", listenWithoutFriction: "Ouça sem atrito", listenHint: "Previews, waveforms e filtros pensados para encontrar essa vibe em segundos.", sellClearly: "Venda com clareza", sellHint: "Licenças simples, checkout seguro e tudo o que você precisa para receber.", goFurtherHint: "Uma loja que se adapta a você, de um link ao seu próprio domínio.", pricingHint: "Sem complicação. Sem letras miúdas estranhas. Envie seu som e comece a construir algo próprio.", faq: "Perguntas frequentes", importantWithoutNoise: "O que importa,", withoutNoise: "sem ruído.", drawerSelection: "Sua seleção", cart: "Carrinho", playlists: "Playlists", favorites: "Favoritos", emptyCart: "Seu carrinho está vazio.", addLicenseHint: "Adicione uma licença do catálogo para vê-la aqui.", remove: "Remover", buyInStore: "Comprar na loja", purchaseInStoreHint: "A compra é concluída na loja do produtor, onde você escolhe a licença e o meio de pagamento disponível.", newPlaylist: "Nova playlist", playlistName: "Nome da playlist", optionalDescription: "Descrição opcional", save: "Salvar", createPlaylist: "Criar playlist", saving: "Salvando…", emptyPlaylists: "Você ainda não tem playlists.", saveBeatsHint: "Salve uma seleção de beats para ouvir novamente quando quiser.", choosePlaylistHint: "Escolha uma playlist ou crie uma nova.", sharePlaylist: "Compartilhar", addToThisPlaylist: "Adicionar a esta playlist", emptyPlaylist: "Esta playlist ainda está vazia.", moveUp: "Subir beat", moveDown: "Descer beat", removeBeat: "Remover", emptyFavorites: "Você ainda não salvou favoritos.", favoritesHint: "Use o coração de cada beat para criar sua lista.", openFaq: "Abrir pergunta" });
Object.assign(translations.it, { navKits: "Kit e servizi", openMenu: "Apri menu", share: "Condividi", pause: "Pausa", consult: "Richiedi prezzo", noLicense: "senza licenza", likes: "like", addToPlaylist: "Aggiungi a una playlist", noFilteredTitle: "Non abbiamo ancora trovato beat con questo filtro.", noFilteredHint: "Prova un’altra ricerca o torna presto: i produttori stanno caricando nuovo materiale.", moreForCreating: "02 / Altro per creare", readySounds: "Suoni pronti.", advancingServices: "Servizi per andare avanti.", kitsDescription: "Esplora sound kit e trova produttori per portare un’idea dal primo loop alla consegna finale.", soundKits: "Sound kit", soundKitsHint: "Loop, sample, MIDI e preset.", publishedCount: "pubblicati", byProducer: "di", viewStore: "Vedi store", kitsComing: "I primi sound kit stanno arrivando.", kitsComingHint: "I produttori potranno vendere pacchetti di sample e suoni con download immediato.", services: "Servizi", servicesHint: "Produzione, mix e mastering.", days: "giorni", requestService: "Richiedi servizio", servicesComing: "Presto: servizi personalizzati dei produttori.", producerSectionKicker: "02 / Per produttori", producerSectionTitle: "La tua musica merita una casa.", producerSectionDescription: "Carica i tuoi beat, costruisci la tua identità e vendi licenze in uno spazio che ti rappresenta.", createStoreFree: "Crea il mio store gratis", uploadPublish: "Carica e pubblica", atYourPace: "al tuo ritmo.", filesLicensesSales: "I tuoi file, le tue licenze, il tuo modo di vendere.", yourStore: "Il tuo store,", yourIdentity: "la tua identità.", customizeStore: "Personalizza colori, copertina, bio e dominio.", yourDashboard: "La tua dashboard", everythingMatters: "Tutto ciò che conta,", onePlace: "in un unico posto.", thisMonth: "questo mese", madeToMove: "03 / Fatto per muoversi", flowTitle: "Tutto scorre quando il suono trova il suo posto.", flowDescription: "Dal primo play alla prima vendita, ogni passo è pensato per permettere ad artisti e produttori di concentrarsi su ciò che sanno fare meglio.", listenWithoutFriction: "Ascolta senza attriti", listenHint: "Preview, waveform e filtri pensati per trovare quella vibe in pochi secondi.", sellClearly: "Vendi con chiarezza", sellHint: "Licenze semplici, checkout sicuro e tutto ciò che serve per incassare.", goFurtherHint: "Uno store che si adatta a te, da un link al tuo dominio.", pricingHint: "Niente giri di parole. Nessuna clausola strana. Carica il tuo suono e costruisci qualcosa di tuo.", faq: "Domande frequenti", importantWithoutNoise: "Ciò che conta,", withoutNoise: "senza rumore.", drawerSelection: "La tua selezione", cart: "Carrello", playlists: "Playlist", favorites: "Preferiti", emptyCart: "Il carrello è vuoto.", addLicenseHint: "Aggiungi una licenza dal catalogo per vederla qui.", remove: "Rimuovi", buyInStore: "Acquista nello store", purchaseInStoreHint: "L’acquisto si completa nello store del produttore, dove scegli licenza e metodo di pagamento disponibile.", newPlaylist: "Nuova playlist", playlistName: "Nome playlist", optionalDescription: "Descrizione opzionale", save: "Salva", createPlaylist: "Crea playlist", saving: "Salvataggio…", emptyPlaylists: "Non hai ancora playlist.", saveBeatsHint: "Salva una selezione di beat per riascoltarla quando vuoi.", choosePlaylistHint: "Scegli una playlist o creane una nuova.", sharePlaylist: "Condividi", addToThisPlaylist: "Aggiungi a questa playlist", emptyPlaylist: "Questa playlist è ancora vuota.", moveUp: "Sposta beat su", moveDown: "Sposta beat giù", removeBeat: "Rimuovi", emptyFavorites: "Non hai ancora salvato preferiti.", favoritesHint: "Usa il cuore di ogni beat per creare la tua lista.", openFaq: "Apri domanda" });
Object.assign(translations.de, { navKits: "Kits und Services", openMenu: "Menü öffnen", share: "Teilen", pause: "Pausieren", consult: "Preis erfragen", noLicense: "keine Lizenz", likes: "Likes", addToPlaylist: "Zu einer Playlist hinzufügen", noFilteredTitle: "Für diesen Filter wurden noch keine Beats gefunden.", noFilteredHint: "Versuche eine andere Suche oder komm bald wieder: Produzenten laden neues Material hoch.", moreForCreating: "02 / Mehr zum Erstellen", readySounds: "Sounds bereit.", advancingServices: "Services, die dich weiterbringen.", kitsDescription: "Entdecke Sound-Kits und finde Produzenten, die eine Idee vom ersten Loop bis zur finalen Lieferung begleiten.", soundKits: "Sound-Kits", soundKitsHint: "Loops, Samples, MIDI und Presets.", publishedCount: "veröffentlicht", byProducer: "von", viewStore: "Store ansehen", kitsComing: "Die ersten Sound-Kits kommen bald.", kitsComingHint: "Produzenten können Sample- und Sound-Pakete mit sofortigem Download verkaufen.", services: "Services", servicesHint: "Produktion, Mixing und Mastering.", days: "Tage", requestService: "Service anfragen", servicesComing: "Demnächst: individuelle Services von Produzenten.", producerSectionKicker: "02 / Für Produzenten", producerSectionTitle: "Deine Musik verdient ein Zuhause.", producerSectionDescription: "Lade deine Beats hoch, baue deine Identität auf und verkaufe Lizenzen in einem Raum, der zu dir passt.", createStoreFree: "Meinen Store kostenlos erstellen", uploadPublish: "Hochladen und veröffentlichen", atYourPace: "in deinem Tempo.", filesLicensesSales: "Deine Dateien, deine Lizenzen, deine Art zu verkaufen.", yourStore: "Dein Store,", yourIdentity: "deine Identität.", customizeStore: "Passe Farben, Cover, Bio und Domain an.", yourDashboard: "Dein Dashboard", everythingMatters: "Alles, was zählt,", onePlace: "an einem Ort.", thisMonth: "diesen Monat", madeToMove: "03 / Für Bewegung gemacht", flowTitle: "Alles fließt, wenn Sound seinen Platz findet.", flowDescription: "Vom ersten Play bis zum ersten Verkauf ist jeder Schritt darauf ausgelegt, dass Künstler und Produzenten sich auf ihre Stärken konzentrieren können.", listenWithoutFriction: "Ohne Reibung hören", listenHint: "Previews, Waveforms und Filter, mit denen du diese Vibe in Sekunden findest.", sellClearly: "Klar verkaufen", sellHint: "Einfache Lizenzen, sicherer Checkout und alles für deine Einnahmen.", goFurtherHint: "Ein Store, der sich an dich anpasst – von einem Link bis zu deiner eigenen Domain.", pricingHint: "Keine Umwege. Kein seltsames Kleingedrucktes. Lade deinen Sound hoch und baue etwas Eigenes auf.", faq: "Häufige Fragen", importantWithoutNoise: "Das Wichtigste,", withoutNoise: "ohne Rauschen.", drawerSelection: "Deine Auswahl", cart: "Warenkorb", playlists: "Playlists", favorites: "Favoriten", emptyCart: "Dein Warenkorb ist leer.", addLicenseHint: "Füge eine Lizenz aus dem Katalog hinzu, um sie hier zu sehen.", remove: "Entfernen", buyInStore: "Im Store kaufen", purchaseInStoreHint: "Der Kauf wird im Store des Produzenten abgeschlossen, wo du Lizenz und verfügbare Zahlungsart auswählst.", newPlaylist: "Neue Playlist", playlistName: "Playlistname", optionalDescription: "Optionale Beschreibung", save: "Speichern", createPlaylist: "Playlist erstellen", saving: "Wird gespeichert…", emptyPlaylists: "Du hast noch keine Playlists.", saveBeatsHint: "Speichere Beats, um sie jederzeit wieder anzuhören.", choosePlaylistHint: "Wähle eine Playlist oder erstelle eine neue.", sharePlaylist: "Teilen", addToThisPlaylist: "Zu dieser Playlist hinzufügen", emptyPlaylist: "Diese Playlist ist noch leer.", moveUp: "Beat nach oben", moveDown: "Beat nach unten", removeBeat: "Entfernen", emptyFavorites: "Du hast noch keine Favoriten gespeichert.", favoritesHint: "Nutze das Herz bei jedem Beat, um deine Liste zu erstellen.", openFaq: "Frage öffnen" });
Object.assign(translations.fr, { navKits: "Kits et services", openMenu: "Ouvrir le menu", share: "Partager", pause: "Mettre en pause", consult: "Demander le prix", noLicense: "sans licence", likes: "likes", addToPlaylist: "Ajouter à une playlist", noFilteredTitle: "Aucun beat ne correspond encore à ce filtre.", noFilteredHint: "Essayez une autre recherche ou revenez bientôt : les producteurs ajoutent du contenu.", moreForCreating: "02 / Plus pour créer", readySounds: "Des sons prêts.", advancingServices: "Des services pour avancer.", kitsDescription: "Explorez les sound kits et trouvez des producteurs pour faire avancer une idée du premier loop à la livraison finale.", soundKits: "Sound kits", soundKitsHint: "Loops, samples, MIDI et presets.", publishedCount: "publiés", byProducer: "par", viewStore: "Voir la boutique", kitsComing: "Les premiers sound kits arrivent bientôt.", kitsComingHint: "Les producteurs pourront vendre des packs de samples et de sons avec téléchargement immédiat.", services: "Services", servicesHint: "Production, mixage et mastering.", days: "jours", requestService: "Demander le service", servicesComing: "Bientôt : services personnalisés de producteurs.", producerSectionKicker: "02 / Pour les producteurs", producerSectionTitle: "Votre musique mérite une maison.", producerSectionDescription: "Importez vos beats, construisez votre identité et vendez des licences dans un espace qui vous ressemble.", createStoreFree: "Créer ma boutique gratuitement", uploadPublish: "Importer et publier", atYourPace: "à votre rythme.", filesLicensesSales: "Vos fichiers, vos licences, votre façon de vendre.", yourStore: "Votre boutique,", yourIdentity: "votre identité.", customizeStore: "Personnalisez les couleurs, la couverture, la bio et le domaine.", yourDashboard: "Votre tableau de bord", everythingMatters: "Tout ce qui compte,", onePlace: "au même endroit.", thisMonth: "ce mois-ci", madeToMove: "03 / Fait pour avancer", flowTitle: "Tout coule quand le son trouve sa place.", flowDescription: "Du premier play à la première vente, chaque étape aide les artistes et producteurs à se concentrer sur ce qu’ils font le mieux.", listenWithoutFriction: "Écouter sans friction", listenHint: "Previews, waveforms et filtres pour trouver cette vibe en quelques secondes.", sellClearly: "Vendre clairement", sellHint: "Des licences simples, un paiement sécurisé et tout pour être payé.", goFurtherHint: "Une boutique qui s’adapte à vous, d’un lien à votre propre domaine.", pricingHint: "Sans détour ni petites lignes étranges. Importez votre son et construisez quelque chose à vous.", faq: "Questions fréquentes", importantWithoutNoise: "L’essentiel,", withoutNoise: "sans bruit.", drawerSelection: "Votre sélection", cart: "Panier", playlists: "Playlists", favorites: "Favoris", emptyCart: "Votre panier est vide.", addLicenseHint: "Ajoutez une licence du catalogue pour la voir ici.", remove: "Retirer", buyInStore: "Acheter dans sa boutique", purchaseInStoreHint: "L’achat se termine dans la boutique du producteur, où vous choisirez la licence et le moyen de paiement disponible.", newPlaylist: "Nouvelle playlist", playlistName: "Nom de la playlist", optionalDescription: "Description facultative", save: "Enregistrer", createPlaylist: "Créer la playlist", saving: "Enregistrement…", emptyPlaylists: "Vous n’avez pas encore de playlists.", saveBeatsHint: "Enregistrez une sélection de beats pour la réécouter quand vous voulez.", choosePlaylistHint: "Choisissez une playlist ou créez-en une nouvelle.", sharePlaylist: "Partager", addToThisPlaylist: "Ajouter à cette playlist", emptyPlaylist: "Cette playlist est encore vide.", moveUp: "Monter le beat", moveDown: "Descendre le beat", removeBeat: "Retirer", emptyFavorites: "Vous n’avez pas encore enregistré de favoris.", favoritesHint: "Utilisez le cœur de chaque beat pour créer votre liste.", openFaq: "Ouvrir la question" });
Object.assign(translations.es, { closeMenu: "Cerrar menú", goodCommunityResponse: "y tiene buena respuesta de la comunidad." });
Object.assign(translations.en, { closeMenu: "Close menu", goodCommunityResponse: "and has a strong response from the community." });
Object.assign(translations.pt, { closeMenu: "Fechar menu", goodCommunityResponse: "e tem boa resposta da comunidade." });
Object.assign(translations.it, { closeMenu: "Chiudi menu", goodCommunityResponse: "e riceve una buona risposta dalla community." });
Object.assign(translations.de, { closeMenu: "Menü schließen", goodCommunityResponse: "und kommt bei der Community gut an." });
Object.assign(translations.fr, { closeMenu: "Fermer le menu", goodCommunityResponse: "et reçoit un bon accueil de la communauté." });
Object.assign(translations.es, { producerFavorite: "Productor favorito", saveProducer: "Guardar productor", producerSoundPacks: "Paquetes de sonidos de", workTogether: "Trabajemos una idea juntos.", terms: "Ver condiciones", subtotal: "Subtotal" });
Object.assign(translations.en, { producerFavorite: "Favorite producer", saveProducer: "Save producer", producerSoundPacks: "Sound packs by", workTogether: "Let’s work on an idea together.", terms: "View terms", subtotal: "Subtotal" });
Object.assign(translations.pt, { producerFavorite: "Produtor favorito", saveProducer: "Salvar produtor", producerSoundPacks: "Pacotes de sons de", workTogether: "Vamos trabalhar juntos em uma ideia.", terms: "Ver condições", subtotal: "Subtotal" });
Object.assign(translations.it, { producerFavorite: "Produttore preferito", saveProducer: "Salva produttore", producerSoundPacks: "Pacchetti di suoni di", workTogether: "Lavoriamo insieme a un’idea.", terms: "Vedi condizioni", subtotal: "Subtotale" });
Object.assign(translations.de, { producerFavorite: "Lieblingsproduzent", saveProducer: "Produzent speichern", producerSoundPacks: "Sound-Pakete von", workTogether: "Lass uns gemeinsam an einer Idee arbeiten.", terms: "Bedingungen ansehen", subtotal: "Zwischensumme" });
Object.assign(translations.fr, { producerFavorite: "Producteur favori", saveProducer: "Enregistrer le producteur", producerSoundPacks: "Packs de sons de", workTogether: "Travaillons ensemble sur une idée.", terms: "Voir les conditions", subtotal: "Sous-total" });
Object.assign(translations.es, { producerSaved: "Productor guardado en favoritos.", producerRemoved: "Productor quitado de favoritos.", loginToSaveProducer: "Iniciá sesión para guardar productores favoritos.", addedToCart: "agregado al carrito." });
Object.assign(translations.en, { producerSaved: "Producer saved to favorites.", producerRemoved: "Producer removed from favorites.", loginToSaveProducer: "Sign in to save favorite producers.", addedToCart: "added to cart." });
Object.assign(translations.pt, { producerSaved: "Produtor salvo nos favoritos.", producerRemoved: "Produtor removido dos favoritos.", loginToSaveProducer: "Entre para salvar produtores favoritos.", addedToCart: "adicionado ao carrinho." });
Object.assign(translations.it, { producerSaved: "Produttore salvato nei preferiti.", producerRemoved: "Produttore rimosso dai preferiti.", loginToSaveProducer: "Accedi per salvare i produttori preferiti.", addedToCart: "aggiunto al carrello." });
Object.assign(translations.de, { producerSaved: "Produzent zu Favoriten hinzugefügt.", producerRemoved: "Produzent aus Favoriten entfernt.", loginToSaveProducer: "Melde dich an, um Lieblingsproduzenten zu speichern.", addedToCart: "zum Warenkorb hinzugefügt." });
Object.assign(translations.fr, { producerSaved: "Producteur ajouté aux favoris.", producerRemoved: "Producteur retiré des favoris.", loginToSaveProducer: "Connectez-vous pour enregistrer vos producteurs favoris.", addedToCart: "ajouté au panier." });
Object.assign(translations.es, { viewCatalog: "Ver catálogo" });
Object.assign(translations.en, { viewCatalog: "View catalog" });
Object.assign(translations.pt, { viewCatalog: "Ver catálogo" });
Object.assign(translations.it, { viewCatalog: "Vedi catalogo" });
Object.assign(translations.de, { viewCatalog: "Katalog ansehen" });
Object.assign(translations.fr, { viewCatalog: "Voir le catalogue" });
Object.assign(translations.es, { membershipKicker: "Membresías", membershipTitle: "Entrá a la comunidad.", membershipDescription: "Planes recurrentes para acompañar el proceso creativo de este productor y acceder a contenido privado.", membershipLevel: "Nivel", membershipDefaultDescription: "Beneficios exclusivos para quienes quieren estar más cerca del sonido.", monthlyDownloads: "descargas mensuales", membershipInquirySubject: "Consulta por membresía", joinMembership: "Quiero sumarme", membershipContactHint: "Contactá al productor para activar este nivel.", exclusiveLibrary: "Biblioteca privada", exclusiveContentHint: "Contenido exclusivo para miembros de este nivel.", membersOnly: "Solo para miembros" });
Object.assign(translations.en, { membershipKicker: "Memberships", membershipTitle: "Join the community.", membershipDescription: "Recurring plans to support this producer’s creative process and access private content.", membershipLevel: "Level", membershipDefaultDescription: "Exclusive benefits for people who want to get closer to the sound.", monthlyDownloads: "monthly downloads", membershipInquirySubject: "Membership inquiry", joinMembership: "Join membership", membershipContactHint: "Contact the producer to activate this level.", exclusiveLibrary: "Private library", exclusiveContentHint: "Exclusive content for members of this level.", membersOnly: "Members only" });
Object.assign(translations.pt, { membershipKicker: "Membros", membershipTitle: "Entre para a comunidade.", membershipDescription: "Planos recorrentes para apoiar o processo criativo deste produtor e acessar conteúdo privado.", membershipLevel: "Nível", membershipDefaultDescription: "Benefícios exclusivos para quem quer ficar mais perto do som.", monthlyDownloads: "downloads mensais", membershipInquirySubject: "Consulta sobre assinatura", joinMembership: "Quero participar", membershipContactHint: "Fale com o produtor para ativar este nível.", exclusiveLibrary: "Biblioteca privada", exclusiveContentHint: "Conteúdo exclusivo para membros deste nível.", membersOnly: "Apenas para membros" });
Object.assign(translations.it, { membershipKicker: "Abbonamenti", membershipTitle: "Entra nella community.", membershipDescription: "Piani ricorrenti per sostenere il processo creativo del produttore e accedere a contenuti privati.", membershipLevel: "Livello", membershipDefaultDescription: "Vantaggi esclusivi per chi vuole avvicinarsi al suono.", monthlyDownloads: "download mensili", membershipInquirySubject: "Richiesta abbonamento", joinMembership: "Voglio partecipare", membershipContactHint: "Contatta il produttore per attivare questo livello.", exclusiveLibrary: "Biblioteca privata", exclusiveContentHint: "Contenuti esclusivi per i membri di questo livello.", membersOnly: "Solo per membri" });
Object.assign(translations.de, { membershipKicker: "Mitgliedschaften", membershipTitle: "Werde Teil der Community.", membershipDescription: "Wiederkehrende Pläne, die den kreativen Prozess dieses Produzenten unterstützen und private Inhalte freischalten.", membershipLevel: "Stufe", membershipDefaultDescription: "Exklusive Vorteile für alle, die dem Sound näherkommen möchten.", monthlyDownloads: "Downloads pro Monat", membershipInquirySubject: "Anfrage zur Mitgliedschaft", joinMembership: "Mitglied werden", membershipContactHint: "Kontaktiere den Produzenten, um diese Stufe zu aktivieren.", exclusiveLibrary: "Private Bibliothek", exclusiveContentHint: "Exklusive Inhalte für Mitglieder dieser Stufe.", membersOnly: "Nur für Mitglieder" });
Object.assign(translations.fr, { membershipKicker: "Abonnements", membershipTitle: "Rejoignez la communauté.", membershipDescription: "Des formules récurrentes pour soutenir le processus créatif du producteur et accéder à du contenu privé.", membershipLevel: "Niveau", membershipDefaultDescription: "Des avantages exclusifs pour rester au plus près du son.", monthlyDownloads: "téléchargements mensuels", membershipInquirySubject: "Demande d’abonnement", joinMembership: "Rejoindre", membershipContactHint: "Contactez le producteur pour activer ce niveau.", exclusiveLibrary: "Bibliothèque privée", exclusiveContentHint: "Contenu exclusif pour les membres de ce niveau.", membersOnly: "Réservé aux membres" });

Object.assign(translations.es, {
  comments: "Comentarios",
  viewComments: "Ver comentarios",
  loadingComments: "Cargando comentarios…",
  noCommentsYet: "Todavía no hay comentarios. Sé la primera persona en dejar uno.",
  writeComment: "Dejá tu comentario",
  commentPlaceholder: "¿Qué te transmite este beat?",
  commentPublishAs: "Publicar como",
  anonymousUser: "Anónimo",
  communityMember: "Miembro de la comunidad",
  commentGuestHint: "Podés comentar sin iniciar sesión. Tu comentario aparecerá como anónimo.",
  commentAliasLabel: "Nombre visible (opcional)",
  commentAliasPlaceholder: "Si lo dejás vacío, aparecerá como Anónimo",
  sendingComment: "Publicando…",
  publishComment: "Publicar comentario",
  commentsLoadError: "No pudimos cargar los comentarios.",
  commentsSubmitError: "No pudimos publicar el comentario.",
});
Object.assign(translations.en, {
  comments: "Comments",
  viewComments: "View comments",
  loadingComments: "Loading comments…",
  noCommentsYet: "There are no comments yet. Be the first to leave one.",
  writeComment: "Leave a comment",
  commentPlaceholder: "What does this beat make you feel?",
  commentPublishAs: "Publish as",
  anonymousUser: "Anonymous",
  communityMember: "Community member",
  commentGuestHint: "You can comment without signing in. Your comment will appear as anonymous.",
  commentAliasLabel: "Visible name (optional)",
  commentAliasPlaceholder: "Leave blank to appear as Anonymous",
  sendingComment: "Publishing…",
  publishComment: "Publish comment",
  commentsLoadError: "We could not load the comments.",
  commentsSubmitError: "We could not publish the comment.",
});
Object.assign(translations.pt, {
  comments: "Comentários",
  viewComments: "Ver comentários",
  loadingComments: "Carregando comentários…",
  noCommentsYet: "Ainda não há comentários. Seja a primeira pessoa a deixar um.",
  writeComment: "Deixe seu comentário",
  commentPlaceholder: "O que este beat transmite para você?",
  commentPublishAs: "Publicar como",
  anonymousUser: "Anônimo",
  communityMember: "Membro da comunidade",
  commentGuestHint: "Você pode comentar sem entrar. Seu comentário aparecerá como anônimo.",
  commentAliasLabel: "Nome visível (opcional)",
  commentAliasPlaceholder: "Deixe em branco para aparecer como Anônimo",
  sendingComment: "Publicando…",
  publishComment: "Publicar comentário",
  commentsLoadError: "Não foi possível carregar os comentários.",
  commentsSubmitError: "Não foi possível publicar o comentário.",
});
Object.assign(translations.it, {
  comments: "Commenti",
  viewComments: "Vedi commenti",
  loadingComments: "Caricamento commenti…",
  noCommentsYet: "Non ci sono ancora commenti. Lascia il primo.",
  writeComment: "Lascia un commento",
  commentPlaceholder: "Cosa ti trasmette questo beat?",
  commentPublishAs: "Pubblica come",
  anonymousUser: "Anonimo",
  communityMember: "Membro della community",
  commentGuestHint: "Puoi commentare senza accedere. Il tuo commento apparirà come anonimo.",
  commentAliasLabel: "Nome visibile (facoltativo)",
  commentAliasPlaceholder: "Lascia vuoto per apparire come Anonimo",
  sendingComment: "Pubblicazione…",
  publishComment: "Pubblica commento",
  commentsLoadError: "Non è stato possibile caricare i commenti.",
  commentsSubmitError: "Non è stato possibile pubblicare il commento.",
});
Object.assign(translations.de, {
  comments: "Kommentare",
  viewComments: "Kommentare ansehen",
  loadingComments: "Kommentare werden geladen…",
  noCommentsYet: "Noch keine Kommentare. Hinterlasse den ersten.",
  writeComment: "Kommentar schreiben",
  commentPlaceholder: "Was vermittelt dir dieser Beat?",
  commentPublishAs: "Veröffentlichen als",
  anonymousUser: "Anonym",
  communityMember: "Community-Mitglied",
  commentGuestHint: "Du kannst ohne Anmeldung kommentieren. Dein Kommentar erscheint anonym.",
  commentAliasLabel: "Sichtbarer Name (optional)",
  commentAliasPlaceholder: "Leer lassen, um als Anonym zu erscheinen",
  sendingComment: "Wird veröffentlicht…",
  publishComment: "Kommentar veröffentlichen",
  commentsLoadError: "Kommentare konnten nicht geladen werden.",
  commentsSubmitError: "Kommentar konnte nicht veröffentlicht werden.",
});
Object.assign(translations.fr, {
  comments: "Commentaires",
  viewComments: "Voir les commentaires",
  loadingComments: "Chargement des commentaires…",
  noCommentsYet: "Il n’y a pas encore de commentaire. Soyez la première personne à en laisser un.",
  writeComment: "Laisser un commentaire",
  commentPlaceholder: "Que vous transmet ce beat ?",
  commentPublishAs: "Publier en tant que",
  anonymousUser: "Anonyme",
  communityMember: "Membre de la communauté",
  commentGuestHint: "Vous pouvez commenter sans vous connecter. Votre commentaire apparaîtra comme anonyme.",
  commentAliasLabel: "Nom visible (facultatif)",
  commentAliasPlaceholder: "Laissez vide pour apparaître comme Anonyme",
  sendingComment: "Publication…",
  publishComment: "Publier le commentaire",
  commentsLoadError: "Impossible de charger les commentaires.",
  commentsSubmitError: "Impossible de publier le commentaire.",
});

Object.assign(translations.es, {
  navTestimonials: "Historias",
  testimonialsKicker: "Voces de ejemplo",
  testimonialsTitle: "Dos formas de encontrar tu lugar en el sonido.",
  testimonialsDescription: "Comentarios ilustrativos de productores que venden beats y compradores que buscan su próximo sonido.",
  testimonialExampleLabel: "Ejemplo",
  testimonialProducerRole: "Perfil de ejemplo · productor/a",
  testimonialBuyerRole: "Perfil de ejemplo · comprador/a",
  testimonialProfile1: "Perfil demo 01",
  testimonialProfile2: "Perfil demo 02",
  testimonialProfile3: "Perfil demo 03",
  testimonialProfile4: "Perfil demo 04",
  testimonialProfile5: "Perfil demo 05",
  testimonialProfile6: "Perfil demo 06",
  testimonialProfile7: "Perfil demo 07",
  testimonialProfile8: "Perfil demo 08",
  testimonialQuote1: "Subí mi catálogo, ordené mis licencias y dejé de mandar links sueltos. Ahora mi tienda explica mi sonido por mí.",
  testimonialQuote2: "Me gusta que cada beat tiene su espacio y que puedo mostrar mi identidad sin armar una web desde cero.",
  testimonialQuote3: "Pasé de compartir previews por mensaje a tener un lugar claro para que otros escuchen y compren.",
  testimonialQuote4: "La tienda me ayuda a presentar mis beats con más confianza y a mantener todo mi catálogo en un solo lugar.",
  testimonialQuote5: "Puedo buscar por mood y BPM, escuchar previews y encontrar un beat que encaje con la idea que tengo.",
  testimonialQuote6: "La información de las licencias está mucho más clara; sé qué estoy comprando antes de decidir.",
  testimonialQuote7: "Guardar favoritos me sirve para volver a esos beats cuando aparece una nueva canción.",
  testimonialQuote8: "Encontré productores nuevos y pude comparar opciones sin perderme entre mil pestañas.",
  testimonialsDisclaimer: "Contenido ilustrativo: estos perfiles y comentarios son ejemplos de demostración y no reseñas verificadas de usuarios reales.",
});
Object.assign(translations.en, {
  navTestimonials: "Stories",
  testimonialsKicker: "Example voices",
  testimonialsTitle: "Two ways to find your place in sound.",
  testimonialsDescription: "Illustrative comments from producers who sell beats and buyers looking for their next sound.",
  testimonialExampleLabel: "Example",
  testimonialProducerRole: "Example profile · producer",
  testimonialBuyerRole: "Example profile · buyer",
  testimonialProfile1: "Demo profile 01",
  testimonialProfile2: "Demo profile 02",
  testimonialProfile3: "Demo profile 03",
  testimonialProfile4: "Demo profile 04",
  testimonialProfile5: "Demo profile 05",
  testimonialProfile6: "Demo profile 06",
  testimonialProfile7: "Demo profile 07",
  testimonialProfile8: "Demo profile 08",
  testimonialQuote1: "I uploaded my catalog, organized my licenses, and stopped sending scattered links. Now my store explains my sound for me.",
  testimonialQuote2: "I like that every beat has its own space and I can show my identity without building a website from scratch.",
  testimonialQuote3: "I went from sharing previews in messages to having a clear place where people can listen and buy.",
  testimonialQuote4: "The store helps me present my beats with more confidence and keep my whole catalog in one place.",
  testimonialQuote5: "I can search by mood and BPM, listen to previews, and find a beat that fits the idea I have.",
  testimonialQuote6: "The license information is much clearer; I know what I am buying before I decide.",
  testimonialQuote7: "Saving favorites helps me return to those beats when a new song starts taking shape.",
  testimonialQuote8: "I found new producers and compared options without getting lost across a dozen tabs.",
  testimonialsDisclaimer: "Illustrative content: these profiles and comments are demonstration examples, not verified reviews from real users.",
});
Object.assign(translations.pt, {
  navTestimonials: "Histórias",
  testimonialsKicker: "Vozes de exemplo",
  testimonialsTitle: "Duas formas de encontrar seu lugar no som.",
  testimonialsDescription: "Comentários ilustrativos de produtores que vendem beats e compradores que buscam seu próximo som.",
  testimonialExampleLabel: "Exemplo",
  testimonialProducerRole: "Perfil de exemplo · produtor/a",
  testimonialBuyerRole: "Perfil de exemplo · comprador/a",
  testimonialProfile1: "Perfil demo 01",
  testimonialProfile2: "Perfil demo 02",
  testimonialProfile3: "Perfil demo 03",
  testimonialProfile4: "Perfil demo 04",
  testimonialProfile5: "Perfil demo 05",
  testimonialProfile6: "Perfil demo 06",
  testimonialProfile7: "Perfil demo 07",
  testimonialProfile8: "Perfil demo 08",
  testimonialQuote1: "Enviei meu catálogo, organizei minhas licenças e parei de mandar links soltos. Agora minha loja explica meu som por mim.",
  testimonialQuote2: "Gosto que cada beat tem seu espaço e posso mostrar minha identidade sem criar um site do zero.",
  testimonialQuote3: "Passei de compartilhar previews por mensagem a ter um lugar claro para as pessoas ouvirem e comprarem.",
  testimonialQuote4: "A loja me ajuda a apresentar meus beats com mais confiança e manter todo o catálogo em um só lugar.",
  testimonialQuote5: "Posso buscar por mood e BPM, ouvir previews e encontrar um beat que combine com a ideia que tenho.",
  testimonialQuote6: "As informações das licenças estão muito mais claras; sei o que estou comprando antes de decidir.",
  testimonialQuote7: "Salvar favoritos me ajuda a voltar aos beats quando uma nova música começa a surgir.",
  testimonialQuote8: "Encontrei novos produtores e comparei opções sem me perder entre várias abas.",
  testimonialsDisclaimer: "Conteúdo ilustrativo: estes perfis e comentários são exemplos de demonstração, não avaliações verificadas de usuários reais.",
});
Object.assign(translations.it, {
  navTestimonials: "Storie",
  testimonialsKicker: "Voci di esempio",
  testimonialsTitle: "Due modi per trovare il tuo posto nel suono.",
  testimonialsDescription: "Commenti illustrativi di produttori che vendono beat e acquirenti alla ricerca del prossimo suono.",
  testimonialExampleLabel: "Esempio",
  testimonialProducerRole: "Profilo di esempio · produttore",
  testimonialBuyerRole: "Profilo di esempio · acquirente",
  testimonialProfile1: "Profilo demo 01",
  testimonialProfile2: "Profilo demo 02",
  testimonialProfile3: "Profilo demo 03",
  testimonialProfile4: "Profilo demo 04",
  testimonialProfile5: "Profilo demo 05",
  testimonialProfile6: "Profilo demo 06",
  testimonialProfile7: "Profilo demo 07",
  testimonialProfile8: "Profilo demo 08",
  testimonialQuote1: "Ho caricato il catalogo, organizzato le licenze e smesso di inviare link sparsi. Ora il mio store racconta il mio suono.",
  testimonialQuote2: "Mi piace che ogni beat abbia il suo spazio e che possa mostrare la mia identità senza costruire un sito da zero.",
  testimonialQuote3: "Sono passato dal condividere preview nei messaggi ad avere uno spazio chiaro dove ascoltare e acquistare.",
  testimonialQuote4: "Lo store mi aiuta a presentare i miei beat con più sicurezza e a tenere tutto il catalogo in un unico posto.",
  testimonialQuote5: "Posso cercare per mood e BPM, ascoltare le preview e trovare un beat adatto alla mia idea.",
  testimonialQuote6: "Le informazioni sulle licenze sono molto più chiare: so cosa sto acquistando prima di decidere.",
  testimonialQuote7: "Salvare i preferiti mi aiuta a tornare su quei beat quando nasce una nuova canzone.",
  testimonialQuote8: "Ho scoperto nuovi produttori e confrontato le opzioni senza perdermi tra mille schede.",
  testimonialsDisclaimer: "Contenuto illustrativo: questi profili e commenti sono esempi dimostrativi, non recensioni verificate di utenti reali.",
});
Object.assign(translations.de, {
  navTestimonials: "Geschichten",
  testimonialsKicker: "Beispielstimmen",
  testimonialsTitle: "Zwei Wege, deinen Platz im Sound zu finden.",
  testimonialsDescription: "Illustrative Kommentare von Produzenten, die Beats verkaufen, und Käufern auf der Suche nach ihrem nächsten Sound.",
  testimonialExampleLabel: "Beispiel",
  testimonialProducerRole: "Beispielprofil · Produzent",
  testimonialBuyerRole: "Beispielprofil · Käufer",
  testimonialProfile1: "Demo-Profil 01",
  testimonialProfile2: "Demo-Profil 02",
  testimonialProfile3: "Demo-Profil 03",
  testimonialProfile4: "Demo-Profil 04",
  testimonialProfile5: "Demo-Profil 05",
  testimonialProfile6: "Demo-Profil 06",
  testimonialProfile7: "Demo-Profil 07",
  testimonialProfile8: "Demo-Profil 08",
  testimonialQuote1: "Ich habe meinen Katalog hochgeladen, meine Lizenzen geordnet und höre auf, einzelne Links zu verschicken. Jetzt spricht mein Store für meinen Sound.",
  testimonialQuote2: "Ich mag, dass jeder Beat seinen eigenen Platz hat und ich meine Identität zeigen kann, ohne eine Website von Grund auf zu bauen.",
  testimonialQuote3: "Aus Previews in Nachrichten wurde ein klarer Ort, an dem andere zuhören und kaufen können.",
  testimonialQuote4: "Der Store hilft mir, meine Beats selbstbewusster zu präsentieren und meinen ganzen Katalog an einem Ort zu halten.",
  testimonialQuote5: "Ich kann nach Mood und BPM suchen, Previews hören und einen Beat finden, der zu meiner Idee passt.",
  testimonialQuote6: "Die Lizenzinformationen sind viel klarer; ich weiß vor der Entscheidung, was ich kaufe.",
  testimonialQuote7: "Mit Favoriten finde ich Beats wieder, wenn ein neuer Song entsteht.",
  testimonialQuote8: "Ich habe neue Produzenten entdeckt und Optionen verglichen, ohne mich in unzähligen Tabs zu verlieren.",
  testimonialsDisclaimer: "Illustrativer Inhalt: Diese Profile und Kommentare sind Demonstrationsbeispiele, keine verifizierten Bewertungen echter Nutzer.",
});
Object.assign(translations.fr, {
  navTestimonials: "Histoires",
  testimonialsKicker: "Voix d’exemple",
  testimonialsTitle: "Deux façons de trouver votre place dans le son.",
  testimonialsDescription: "Commentaires illustratifs de producteurs qui vendent des beats et d’acheteurs à la recherche de leur prochain son.",
  testimonialExampleLabel: "Exemple",
  testimonialProducerRole: "Profil d’exemple · producteur",
  testimonialBuyerRole: "Profil d’exemple · acheteur",
  testimonialProfile1: "Profil démo 01",
  testimonialProfile2: "Profil démo 02",
  testimonialProfile3: "Profil démo 03",
  testimonialProfile4: "Profil démo 04",
  testimonialProfile5: "Profil démo 05",
  testimonialProfile6: "Profil démo 06",
  testimonialProfile7: "Profil démo 07",
  testimonialProfile8: "Profil démo 08",
  testimonialQuote1: "J’ai mis mon catalogue en ligne, organisé mes licences et arrêté d’envoyer des liens dispersés. Ma boutique présente maintenant mon son.",
  testimonialQuote2: "J’aime que chaque beat ait son espace et pouvoir montrer mon identité sans créer un site de zéro.",
  testimonialQuote3: "Je suis passé des previews envoyées par message à un endroit clair où l’on peut écouter et acheter.",
  testimonialQuote4: "La boutique m’aide à présenter mes beats avec plus d’assurance et à garder tout mon catalogue au même endroit.",
  testimonialQuote5: "Je peux chercher par mood et BPM, écouter les previews et trouver un beat qui correspond à mon idée.",
  testimonialQuote6: "Les informations sur les licences sont bien plus claires : je sais ce que j’achète avant de décider.",
  testimonialQuote7: "Enregistrer mes favoris m’aide à retrouver ces beats quand une nouvelle chanson prend forme.",
  testimonialQuote8: "J’ai découvert de nouveaux producteurs et comparé les options sans me perdre dans une multitude d’onglets.",
  testimonialsDisclaimer: "Contenu illustratif : ces profils et commentaires sont des exemples de démonstration, pas des avis vérifiés d’utilisateurs réels.",
});

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, fallback?: string) => string;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLanguage(): Language {
  if (typeof document === "undefined") return "es";
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith("mundo-sonoro-language="))
    ?.split("=")[1];
  return languages.some((item) => item.code === cookie)
    ? (cookie as Language)
    : "es";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");
  useEffect(() => setLanguage(readStoredLanguage()), []);
  useEffect(() => {
    document.cookie = `mundo-sonoro-language=${language}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.documentElement.lang = language;
    window.localStorage.setItem("mundo-sonoro-language", language);
  }, [language]);
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key: string, fallback?: string) => resolveTranslation(language, key, fallback),
    }),
    [language],
  );
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage debe usarse dentro de LanguageProvider");
  return context;
}

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label
      className={`inline-flex items-center gap-2 text-xs font-semibold ${dark ? "text-white/55" : "text-slate-500"}`}
    >
      <span className="sr-only">{t("language", "Language")}</span>
      <select
        aria-label={t("language", "Language")}
        value={language}
        onChange={(event) => setLanguage(event.target.value as Language)}
        className={`rounded-lg border px-2 py-1.5 text-xs outline-none ${dark ? "border-white/15 bg-white/[0.06] text-white" : "border-slate-200 bg-white text-slate-700"}`}
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code}>
            {item.nativeLabel} · {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function mercadoPagoLocale(language: Language) {
  return (
    {
      es: "es-AR",
      en: "en-US",
      pt: "pt-BR",
      it: "en-US",
      de: "en-US",
      fr: "en-US",
    } as const
  )[language];
}
