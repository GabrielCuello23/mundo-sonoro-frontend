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
    "Probá Mundo Sonoro durante 7 días con hasta 10 beats. Activá el plan mensual por $15.000 ARS para subir beats ilimitados.",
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
    "Try Mundo Sonoro for 7 days with up to 10 beats. Activate the ARS 15,000 monthly plan for unlimited uploads.",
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
  redirectingToMercadoPago: "Opening Mercado Pago…",
  mercadoPagoCheckoutHint:
    "You will be redirected to the official checkout to pay with your Mercado Pago account or balance.",
});
Object.assign(translations.pt, {
  accountCreated: "Conta criada",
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
    "Teste o Mundo Sonoro por 7 dias com até 10 beats. Ative o plano mensal de ARS 15.000 para uploads ilimitados.",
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
  redirectingToMercadoPago: "Abrindo o Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Você será redirecionado ao checkout oficial para pagar com sua conta ou saldo do Mercado Pago.",
});
Object.assign(translations.it, {
  accountCreated: "Account creata",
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
    "Prova Mundo Sonoro per 7 giorni con fino a 10 beat. Attiva il piano mensile da ARS 15.000 per upload illimitati.",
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
  redirectingToMercadoPago: "Apertura di Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Sarai reindirizzato al checkout ufficiale per pagare con il tuo account o saldo Mercado Pago.",
});
Object.assign(translations.de, {
  accountCreated: "Konto erstellt",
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
    "Teste Mundo Sonoro 7 Tage mit bis zu 10 Beats. Aktiviere den Monatsplan für ARS 15.000 für unbegrenzte Uploads.",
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
    "Essayez Mundo Sonoro pendant 7 jours avec jusqu’à 10 beats. Activez l’offre mensuelle à 15 000 ARS pour des imports illimités.",
  activeUntil: "Valide jusqu’au {date}.",
  beatsUsed: "beats utilisés",
  loginProducer: "Connectez-vous comme producteur pour continuer.",
  serverTimeout: "Le serveur a mis trop de temps à répondre. Réessayez.",
  loadPlanError: "Impossible de charger votre offre.",
  checkoutInitError: "Impossible d’initialiser le paiement Mercado Pago.",
  missingPublicKey: "La clé publique Mercado Pago n’est pas configurée.",
  paymentError: "Impossible de traiter le paiement.",
  paymentApprovedToast:
    "Paiement accepté. Vous pouvez importer des beats sans limite pendant un mois.",
  paymentPending:
    "Statut du paiement : {status}. Nous vous informerons après confirmation.",
  orPayWith: "ou payer avec",
  payWithMercadoPago: "Payer avec Mercado Pago",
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
      t: (key: string, fallback?: string) =>
        translations[language][key] ?? fallback ?? key,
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
