"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SiteLanguage } from "@/lib/site-language";

export type Language = SiteLanguage;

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
    catalogLoadMore: "Cargar más",
    catalogLoading: "Cargando resultados…",
    catalogRetry: "Reintentar",
    catalogViewReplies: "Ver respuestas",
    purchaseRecoveryHint: "Para recuperar una compra invitada, iniciá sesión con un código enviado al mismo email usado en la compra.",
    loginUseCode: "Ingresar con un código por email",
    loginCodeExplanation: "Te enviaremos un código de acceso de seis dígitos.",
    loginCodeLabel: "Código de acceso",
    loginSendCode: "Enviar código",
    loginCodeSent: "Si el correo es válido, recibirás un código. Revisá también el correo no deseado.",
    loginCodeRequestError: "No pudimos enviar el código. Intentá nuevamente.",
    loginCodeInvalid: "El código es incorrecto o venció.",
    loginUsePassword: "Ingresar con contraseña",
    loginResendCode: "Solicitar otro código",
    loginDevelopmentCode: "Código de desarrollo",
    language: "Idioma",
    purchaseCenter: "Mi compra",
    purchaseLoading: "Cargando tu compra…",
    purchaseLoadError: "No pudimos encontrar esta compra o verificar tu acceso.",
    purchaseTitle: "Tu compra",
    purchaseAmount: "Total pagado",
    purchaseFiles: "Archivos disponibles",
    purchaseNoFiles: "Todavía no hay archivos disponibles. Si falta algo, respondé el email de recibo para que podamos ayudarte.",
    purchaseUnavailableFiles: "Algunos archivos todavía no están disponibles. Ya registramos el problema; respondé el email de recibo para recibir ayuda.",
    purchaseHistory: "Historial de descargas",
    purchaseNoHistory: "Todavía no hay descargas emitidas para esta compra.",
    purchaseReplacedVersion: "Versión comprada",
    purchasesTitle: "Mis compras",
    purchasesEmpty: "Todavía no tenés compras para mostrar.",
    purchasesSignIn: "Iniciá sesión para consultar tus compras.",
    purchasesOpen: "Abrir compra",
    purchaseContract: "Contrato de licencia",
    purchaseDownloadContract: "Descargar contrato PDF",
    purchaseNoContract: "El contrato todavía no está disponible.",
    purchaseBack: "Volver a la tienda",
    navExplore: "Explorar beats",
    navProducers: "Para productores",
    navPlans: "Planes",
    navRegister: "Registrarme",
    navStore: "Crear mi tienda",
    heroKicker: "El sonido que te estaba faltando",
    heroTitle: "Encontrá beats. Vendé tu sonido.",
    heroDescription:
      "Explorá beats con licencias claras o creá tu tienda para publicar y vender tu música.",
    heroExplore: "Explorar beats",
    heroProducer: "Crear mi tienda",
    exploreKicker: "01 / Explorar",
    exploreTitle: "Encontrá el beat que ya vivía en vos.",
    searchPlaceholder: "Buscá por género, mood, BPM o productor...",
    allSounds: "Todos",
    published: "publicados",
    viewAllBeats: "Ver todos los beats",
    completeCatalog: "Catálogo completo",
    allBeatsTitle: "Todos los beats",
    beatType: "Tipo de beat",
    allBeatTypes: "Todos los tipos",
    allMoods: "Todos los moods",
    minBpm: "BPM mín.",
    maxBpm: "BPM máx.",
    allLicenses: "Todas las licencias",
    catalogFilterHint: "Combiná los filtros para encontrar el sonido que buscás.",
    viewBeat: "Ver beat",
    titleSort: "Título",
    licenseCustom: "Personalizada",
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
    paymentApprovedTitle: "Pago aprobado",
    paymentPendingTitle: "Pago pendiente",
    paymentFailedTitle: "Pago no completado",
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
    catalogLoadMore: "Load more",
    catalogLoading: "Loading results…",
    catalogRetry: "Try again",
    catalogViewReplies: "View replies",
    purchaseRecoveryHint: "To recover a guest purchase, sign in using a code sent to the email used at checkout.",
    loginUseCode: "Sign in with an email code",
    loginCodeExplanation: "We will email you a six-digit sign-in code.",
    loginCodeLabel: "Sign-in code",
    loginSendCode: "Send code",
    loginCodeSent: "If the email is valid, you will receive a code. Check your spam folder too.",
    loginCodeRequestError: "We could not send the code. Try again.",
    loginCodeInvalid: "The code is invalid or expired.",
    loginUsePassword: "Sign in with a password",
    loginResendCode: "Request another code",
    loginDevelopmentCode: "Development code",
    language: "Language",
    purchaseCenter: "My purchase",
    purchaseLoading: "Loading your purchase…",
    purchaseLoadError: "We couldn't find this purchase or verify your access.",
    purchaseTitle: "Your purchase",
    purchaseAmount: "Total paid",
    purchaseFiles: "Available files",
    purchaseNoFiles: "No files are available yet. If something is missing, reply to the receipt email and we'll help.",
    purchaseUnavailableFiles: "Some files aren't available yet. We recorded the issue; reply to the receipt email and we'll help.",
    purchaseHistory: "Download history",
    purchaseNoHistory: "No download links have been issued for this purchase yet.",
    purchaseReplacedVersion: "Purchased version",
    purchasesTitle: "My purchases",
    purchasesEmpty: "You don't have purchases to show yet.",
    purchasesSignIn: "Sign in to view your purchases.",
    purchasesOpen: "Open purchase",
    purchaseContract: "License agreement",
    purchaseDownloadContract: "Download contract PDF",
    purchaseNoContract: "The contract isn't available yet.",
    purchaseBack: "Back to store",
    navExplore: "Explore beats",
    navProducers: "For producers",
    navPlans: "Plans",
    navRegister: "Sign up",
    navStore: "Create my store",
    heroKicker: "The sound you were missing",
    heroTitle: "Find beats. Sell your sound.",
    heroDescription:
      "Explore beats with clear licenses or create your store to publish and sell your music.",
    heroExplore: "Explore beats",
    heroProducer: "Create my store",
    exploreKicker: "01 / Explore",
    exploreTitle: "Find the beat that was already inside you.",
    searchPlaceholder: "Search by genre, mood, BPM or producer...",
    allSounds: "All",
    published: "published",
    viewAllBeats: "View all beats",
    completeCatalog: "Full catalog",
    allBeatsTitle: "All beats",
    beatType: "Beat type",
    allBeatTypes: "All types",
    allMoods: "All moods",
    minBpm: "Min BPM",
    maxBpm: "Max BPM",
    allLicenses: "All licenses",
    catalogFilterHint: "Combine filters to find the sound you want.",
    viewBeat: "View beat",
    titleSort: "Title",
    licenseCustom: "Custom",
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
    paymentApprovedTitle: "Payment approved",
    paymentPendingTitle: "Payment pending",
    paymentFailedTitle: "Payment not completed",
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
    catalogLoadMore: "Carregar mais",
    catalogLoading: "Carregando resultados…",
    catalogRetry: "Tentar novamente",
    catalogViewReplies: "Ver respostas",
    purchaseRecoveryHint: "Para recuperar uma compra como visitante, entre com um código enviado ao email usado na compra.",
    loginUseCode: "Entrar com código por email",
    loginCodeExplanation: "Enviaremos um código de acesso de seis dígitos.",
    loginCodeLabel: "Código de acesso",
    loginSendCode: "Enviar código",
    loginCodeSent: "Se o email for válido, você receberá um código. Confira também o spam.",
    loginCodeRequestError: "Não foi possível enviar o código. Tente novamente.",
    loginCodeInvalid: "O código é inválido ou expirou.",
    loginUsePassword: "Entrar com senha",
    loginResendCode: "Solicitar outro código",
    loginDevelopmentCode: "Código de desenvolvimento",
    language: "Idioma",
    purchaseCenter: "Minha compra",
    purchaseLoading: "Carregando sua compra…",
    purchaseLoadError: "Não foi possível encontrar a compra ou verificar seu acesso.",
    purchaseTitle: "Sua compra",
    purchaseAmount: "Total pago",
    purchaseFiles: "Arquivos disponíveis",
    purchaseNoFiles: "Ainda não há arquivos disponíveis. Se algo estiver faltando, responda ao e-mail do recibo para receber ajuda.",
    purchaseUnavailableFiles: "Alguns arquivos ainda não estão disponíveis. Registramos o problema; responda ao e-mail do recibo para receber ajuda.",
    purchaseHistory: "Histórico de downloads",
    purchaseNoHistory: "Ainda não há links de download emitidos para esta compra.",
    purchaseReplacedVersion: "Versão comprada",
    purchasesTitle: "Minhas compras",
    purchasesEmpty: "Você ainda não tem compras para mostrar.",
    purchasesSignIn: "Entre para consultar suas compras.",
    purchasesOpen: "Abrir compra",
    purchaseContract: "Contrato de licença",
    purchaseDownloadContract: "Baixar contrato em PDF",
    purchaseNoContract: "O contrato ainda não está disponível.",
    purchaseBack: "Voltar à loja",
    navExplore: "Explorar beats",
    navProducers: "Para produtores",
    navPlans: "Planos",
    navRegister: "Cadastrar",
    navStore: "Criar minha loja",
    heroKicker: "O som que estava faltando",
    heroTitle: "Encontre beats. Venda seu som.",
    heroDescription:
      "Explore beats com licenças claras ou crie sua loja para publicar e vender sua música.",
    heroExplore: "Explorar beats",
    heroProducer: "Criar minha loja",
    exploreKicker: "01 / Explorar",
    exploreTitle: "Encontre o beat que já vivia em você.",
    searchPlaceholder: "Busque por gênero, mood, BPM ou produtor...",
    allSounds: "Todos",
    published: "publicados",
    viewAllBeats: "Ver todos os beats",
    completeCatalog: "Catálogo completo",
    allBeatsTitle: "Todos os beats",
    beatType: "Tipo de beat",
    allBeatTypes: "Todos os tipos",
    allMoods: "Todos os moods",
    minBpm: "BPM mín.",
    maxBpm: "BPM máx.",
    allLicenses: "Todas as licenças",
    catalogFilterHint: "Combine os filtros para encontrar o som que você procura.",
    viewBeat: "Ver beat",
    titleSort: "Título",
    licenseCustom: "Personalizada",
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
    paymentApprovedTitle: "Pagamento aprovado",
    paymentPendingTitle: "Pagamento pendente",
    paymentFailedTitle: "Pagamento não concluído",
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
    catalogLoadMore: "Carica altri",
    catalogLoading: "Caricamento risultati…",
    catalogRetry: "Riprova",
    catalogViewReplies: "Mostra risposte",
    purchaseRecoveryHint: "Per recuperare un acquisto come ospite, accedi con un codice inviato all’email usata per l’acquisto.",
    loginUseCode: "Accedi con un codice via email",
    loginCodeExplanation: "Ti invieremo un codice di accesso di sei cifre.",
    loginCodeLabel: "Codice di accesso",
    loginSendCode: "Invia codice",
    loginCodeSent: "Se l’email è valida, riceverai un codice. Controlla anche lo spam.",
    loginCodeRequestError: "Non è stato possibile inviare il codice. Riprova.",
    loginCodeInvalid: "Il codice non è valido o è scaduto.",
    loginUsePassword: "Accedi con password",
    loginResendCode: "Richiedi un altro codice",
    loginDevelopmentCode: "Codice di sviluppo",
    language: "Lingua",
    purchaseCenter: "Il mio acquisto",
    purchaseLoading: "Caricamento dell'acquisto…",
    purchaseLoadError: "Non è stato possibile trovare l'acquisto o verificare l'accesso.",
    purchaseTitle: "Il tuo acquisto",
    purchaseAmount: "Totale pagato",
    purchaseFiles: "File disponibili",
    purchaseNoFiles: "Non ci sono ancora file disponibili. Se manca qualcosa, rispondi all'e-mail della ricevuta per ricevere assistenza.",
    purchaseUnavailableFiles: "Alcuni file non sono ancora disponibili. Abbiamo registrato il problema; rispondi all'e-mail della ricevuta per ricevere assistenza.",
    purchaseHistory: "Cronologia dei download",
    purchaseNoHistory: "Non sono ancora stati emessi link di download per questo acquisto.",
    purchaseReplacedVersion: "Versione acquistata",
    purchasesTitle: "I miei acquisti",
    purchasesEmpty: "Non ci sono ancora acquisti da mostrare.",
    purchasesSignIn: "Accedi per consultare i tuoi acquisti.",
    purchasesOpen: "Apri acquisto",
    purchaseContract: "Contratto di licenza",
    purchaseDownloadContract: "Scarica il contratto PDF",
    purchaseNoContract: "Il contratto non è ancora disponibile.",
    purchaseBack: "Torna al negozio",
    navExplore: "Esplora beat",
    navProducers: "Per produttori",
    navPlans: "Piani",
    navRegister: "Registrati",
    navStore: "Crea il mio store",
    heroKicker: "Il suono che ti mancava",
    heroTitle: "Trova beat. Vendi il tuo sound.",
    heroDescription:
      "Esplora beat con licenze chiare o crea il tuo negozio per pubblicare e vendere la tua musica.",
    heroExplore: "Esplora i beat",
    heroProducer: "Crea il mio negozio",
    exploreKicker: "01 / Esplora",
    exploreTitle: "Trova il beat che viveva già dentro di te.",
    searchPlaceholder: "Cerca per genere, mood, BPM o produttore...",
    allSounds: "Tutti",
    published: "pubblicati",
    viewAllBeats: "Vedi tutti i beat",
    completeCatalog: "Catalogo completo",
    allBeatsTitle: "Tutti i beat",
    beatType: "Tipo di beat",
    allBeatTypes: "Tutti i tipi",
    allMoods: "Tutti i mood",
    minBpm: "BPM min",
    maxBpm: "BPM max",
    allLicenses: "Tutte le licenze",
    catalogFilterHint: "Combina i filtri per trovare il suono che cerchi.",
    viewBeat: "Vedi beat",
    titleSort: "Titolo",
    licenseCustom: "Personalizzata",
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
    paymentApprovedTitle: "Pagamento approvato",
    paymentPendingTitle: "Pagamento in sospeso",
    paymentFailedTitle: "Pagamento non completato",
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
    catalogLoadMore: "Mehr laden",
    catalogLoading: "Ergebnisse werden geladen…",
    catalogRetry: "Erneut versuchen",
    catalogViewReplies: "Antworten anzeigen",
    purchaseRecoveryHint: "Um einen Gastkauf wiederherzustellen, melde dich mit einem Code an, der an die beim Kauf verwendete E-Mail-Adresse gesendet wird.",
    loginUseCode: "Mit einem E-Mail-Code anmelden",
    loginCodeExplanation: "Wir senden dir einen sechsstelligen Anmeldecode.",
    loginCodeLabel: "Anmeldecode",
    loginSendCode: "Code senden",
    loginCodeSent: "Wenn die E-Mail gültig ist, erhältst du einen Code. Prüfe auch den Spam-Ordner.",
    loginCodeRequestError: "Der Code konnte nicht gesendet werden. Versuche es erneut.",
    loginCodeInvalid: "Der Code ist ungültig oder abgelaufen.",
    loginUsePassword: "Mit Passwort anmelden",
    loginResendCode: "Neuen Code anfordern",
    loginDevelopmentCode: "Entwicklungscode",
    language: "Sprache",
    purchaseCenter: "Mein Kauf",
    purchaseLoading: "Dein Kauf wird geladen…",
    purchaseLoadError: "Der Kauf wurde nicht gefunden oder dein Zugriff konnte nicht bestätigt werden.",
    purchaseTitle: "Dein Kauf",
    purchaseAmount: "Gezahlter Gesamtbetrag",
    purchaseFiles: "Verfügbare Dateien",
    purchaseNoFiles: "Es sind noch keine Dateien verfügbar. Wenn etwas fehlt, antworte auf die Beleg-E-Mail, damit wir dir helfen können.",
    purchaseUnavailableFiles: "Einige Dateien sind noch nicht verfügbar. Wir haben das Problem erfasst; antworte auf die Beleg-E-Mail, damit wir dir helfen können.",
    purchaseHistory: "Downloadverlauf",
    purchaseNoHistory: "Für diesen Einkauf wurden noch keine Downloadlinks erstellt.",
    purchaseReplacedVersion: "Gekaufte Version",
    purchasesTitle: "Meine Einkäufe",
    purchasesEmpty: "Es gibt noch keine Einkäufe.",
    purchasesSignIn: "Melde dich an, um deine Einkäufe aufzurufen.",
    purchasesOpen: "Einkauf öffnen",
    purchaseContract: "Lizenzvertrag",
    purchaseDownloadContract: "Vertrag als PDF herunterladen",
    purchaseNoContract: "Der Vertrag ist noch nicht verfügbar.",
    purchaseBack: "Zurück zum Store",
    navExplore: "Beats entdecken",
    navProducers: "Für Produzenten",
    navPlans: "Pläne",
    navRegister: "Registrieren",
    navStore: "Meinen Store erstellen",
    heroKicker: "Der Sound, der dir gefehlt hat",
    heroTitle: "Finde Beats. Verkaufe deinen Sound.",
    heroDescription:
      "Entdecke Beats mit klaren Lizenzen oder erstelle deinen Shop, um deine Musik zu veröffentlichen und zu verkaufen.",
    heroExplore: "Beats entdecken",
    heroProducer: "Shop erstellen",
    exploreKicker: "01 / Entdecken",
    exploreTitle: "Finde den Beat, der schon in dir war.",
    searchPlaceholder: "Nach Genre, Mood, BPM oder Produzent suchen...",
    allSounds: "Alle",
    published: "veröffentlicht",
    viewAllBeats: "Alle Beats ansehen",
    completeCatalog: "Vollständiger Katalog",
    allBeatsTitle: "Alle Beats",
    beatType: "Beat-Typ",
    allBeatTypes: "Alle Typen",
    allMoods: "Alle Stimmungen",
    minBpm: "Min. BPM",
    maxBpm: "Max. BPM",
    allLicenses: "Alle Lizenzen",
    catalogFilterHint: "Kombiniere Filter, um den passenden Sound zu finden.",
    viewBeat: "Beat ansehen",
    titleSort: "Titel",
    licenseCustom: "Individuell",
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
    paymentApprovedTitle: "Zahlung genehmigt",
    paymentPendingTitle: "Zahlung ausstehend",
    paymentFailedTitle: "Zahlung nicht abgeschlossen",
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
    catalogLoadMore: "Afficher plus",
    catalogLoading: "Chargement des résultats…",
    catalogRetry: "Réessayer",
    catalogViewReplies: "Voir les réponses",
    purchaseRecoveryHint: "Pour retrouver un achat invité, connectez-vous avec un code envoyé à l’adresse email utilisée lors de l’achat.",
    loginUseCode: "Se connecter avec un code par email",
    loginCodeExplanation: "Nous vous enverrons un code de connexion à six chiffres.",
    loginCodeLabel: "Code de connexion",
    loginSendCode: "Envoyer le code",
    loginCodeSent: "Si l’email est valide, vous recevrez un code. Vérifiez aussi les courriers indésirables.",
    loginCodeRequestError: "Impossible d’envoyer le code. Réessayez.",
    loginCodeInvalid: "Le code est invalide ou expiré.",
    loginUsePassword: "Se connecter avec un mot de passe",
    loginResendCode: "Demander un autre code",
    loginDevelopmentCode: "Code de développement",
    language: "Langue",
    purchaseCenter: "Mon achat",
    purchaseLoading: "Chargement de votre achat…",
    purchaseLoadError: "Achat introuvable ou accès impossible à vérifier.",
    purchaseTitle: "Votre achat",
    purchaseAmount: "Total payé",
    purchaseFiles: "Fichiers disponibles",
    purchaseNoFiles: "Aucun fichier n'est encore disponible. S'il manque quelque chose, répondez à l'e-mail du reçu pour que nous puissions vous aider.",
    purchaseUnavailableFiles: "Certains fichiers ne sont pas encore disponibles. Nous avons enregistré le problème ; répondez à l'e-mail du reçu pour obtenir de l'aide.",
    purchaseHistory: "Historique des téléchargements",
    purchaseNoHistory: "Aucun lien de téléchargement n'a encore été émis pour cet achat.",
    purchaseReplacedVersion: "Version achetée",
    purchasesTitle: "Mes achats",
    purchasesEmpty: "Vous n'avez pas encore d'achats à afficher.",
    purchasesSignIn: "Connectez-vous pour consulter vos achats.",
    purchasesOpen: "Ouvrir l'achat",
    purchaseContract: "Contrat de licence",
    purchaseDownloadContract: "Télécharger le contrat PDF",
    purchaseNoContract: "Le contrat n'est pas encore disponible.",
    purchaseBack: "Retour à la boutique",
    navExplore: "Explorer les beats",
    navProducers: "Pour les producteurs",
    navPlans: "Offres",
    navRegister: "S'inscrire",
    navStore: "Créer ma boutique",
    heroKicker: "Le son qui vous manquait",
    heroTitle: "Trouvez des beats. Vendez votre son.",
    heroDescription:
      "Explorez des beats avec des licences claires ou créez votre boutique pour publier et vendre votre musique.",
    heroExplore: "Explorer les beats",
    heroProducer: "Créer ma boutique",
    exploreKicker: "01 / Explorer",
    exploreTitle: "Trouvez le beat qui était déjà en vous.",
    searchPlaceholder: "Rechercher par genre, mood, BPM ou producteur...",
    allSounds: "Tous",
    published: "publiés",
    viewAllBeats: "Voir tous les beats",
    completeCatalog: "Catalogue complet",
    allBeatsTitle: "Tous les beats",
    beatType: "Type de beat",
    allBeatTypes: "Tous les types",
    allMoods: "Toutes les ambiances",
    minBpm: "BPM min",
    maxBpm: "BPM max",
    allLicenses: "Toutes les licences",
    catalogFilterHint: "Combinez les filtres pour trouver le son recherché.",
    viewBeat: "Voir le beat",
    titleSort: "Titre",
    licenseCustom: "Personnalisée",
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
    paymentApprovedTitle: "Paiement accepté",
    paymentPendingTitle: "Paiement en attente",
    paymentFailedTitle: "Paiement non finalisé",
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
  goToBackoffice: "Ir al backoffice",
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
  registrationTicketHint: "Ingresá el código de acceso de 9 dígitos que te compartieron para activar el período correspondiente.",
  sixMonthPromoLimitReached: "La promoción de 6 meses alcanzó el límite de 200 productores.",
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
  planMonthlyName: "Plan mensual",
  planProName: "Plan Pro",
  planProBadge: "Plan 3",
  perMonth: "por mes",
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
  freeTicketTitle: "Usar un código gratuito",
  freeTicketHint: "Elegí el plan y usá un código de 9 dígitos para activarlo gratis durante los meses asignados.",
  freeTicketPlaceholder: "Código de 9 dígitos",
  redeemFreeTicket: "Activar con código",
  redeemingFreeTicket: "Validando código…",
  freeTicketFormatError: "El código debe tener exactamente 9 dígitos.",
  freeTicketActivatedOneMonth: "Código válido. Tu plan quedó activo por un mes.",
  freeTicketActivatedMultipleMonths: "Código válido. Tu plan quedó activo por {months} meses.",
  freeTicketRedeemError: "No pudimos activar el código gratuito.",
  ticketPlanMismatch: "Este código corresponde a otro plan. Elegí el plan asignado al código.",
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
  registrationTicketHint: "Enter the 9-digit access code you received to activate the corresponding access period.",
  sixMonthPromoLimitReached: "The 6-month promotion has reached its limit of 200 producers.",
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
  planMonthlyName: "Monthly plan",
  planProName: "Pro plan",
  planProBadge: "Plan 3",
  perMonth: "per month",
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
  freeTicketTitle: "Use a free code",
  freeTicketHint: "Choose a plan and enter a 9-digit code to activate it for the assigned number of free months.",
  freeTicketPlaceholder: "9-digit code",
  redeemFreeTicket: "Activate with code",
  redeemingFreeTicket: "Validating code…",
  freeTicketFormatError: "The code must contain exactly 9 digits.",
  freeTicketActivatedOneMonth: "Valid code. Your plan is active for one month.",
  freeTicketActivatedMultipleMonths: "Valid code. Your plan is active for {months} months.",
  freeTicketRedeemError: "We could not activate the free code.",
  ticketPlanMismatch: "This code is for a different plan. Select the plan assigned to the code.",
  redirectingToMercadoPago: "Opening Mercado Pago…",
  mercadoPagoCheckoutHint:
    "You will be redirected to the official checkout to pay with your Mercado Pago account or balance.",
});
Object.assign(translations.pt, {
  accountCreated: "Conta criada",
  registrationTicketTitle: "Código de acesso do produtor (opcional)",
  registrationTicketHint: "Digite o código de acesso de 9 dígitos recebido para ativar o período correspondente.",
  sixMonthPromoLimitReached: "A promoção de 6 meses atingiu o limite de 200 produtores.",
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
  planMonthlyName: "Plano mensal",
  planProName: "Plano Pro",
  planProBadge: "Plano 3",
  perMonth: "por mês",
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
  freeTicketTitle: "Usar um código gratuito",
  freeTicketHint: "Escolha um plano e informe um código de 9 dígitos para ativá-lo gratuitamente pelos meses definidos.",
  freeTicketPlaceholder: "Código de 9 dígitos",
  redeemFreeTicket: "Ativar com código",
  redeemingFreeTicket: "Validando código…",
  freeTicketFormatError: "O código deve ter exatamente 9 dígitos.",
  freeTicketActivatedOneMonth: "Código válido. Seu plano ficou ativo por um mês.",
  freeTicketActivatedMultipleMonths: "Código válido. Seu plano ficou ativo por {months} meses.",
  freeTicketRedeemError: "Não foi possível ativar o código gratuito.",
  ticketPlanMismatch: "Este código corresponde a outro plano. Escolha o plano vinculado ao código.",
  redirectingToMercadoPago: "Abrindo o Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Você será redirecionado ao checkout oficial para pagar com sua conta ou saldo do Mercado Pago.",
});
Object.assign(translations.it, {
  accountCreated: "Account creata",
  registrationTicketTitle: "Codice di accesso produttore (facoltativo)",
  registrationTicketHint: "Inserisci il codice di accesso di 9 cifre ricevuto per attivare il periodo corrispondente.",
  sixMonthPromoLimitReached: "La promozione di 6 mesi ha raggiunto il limite di 200 produttori.",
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
  planMonthlyName: "Piano mensile",
  planProName: "Piano Pro",
  planProBadge: "Piano 3",
  perMonth: "al mese",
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
  freeTicketTitle: "Usa un codice gratuito",
  freeTicketHint: "Scegli un piano e inserisci un codice di 9 cifre per attivarlo gratis per i mesi assegnati.",
  freeTicketPlaceholder: "Codice di 9 cifre",
  redeemFreeTicket: "Attiva con codice",
  redeemingFreeTicket: "Codice in verifica…",
  freeTicketFormatError: "Il codice deve contenere esattamente 9 cifre.",
  freeTicketActivatedOneMonth: "Codice valido. Il tuo piano è attivo per un mese.",
  freeTicketActivatedMultipleMonths: "Codice valido. Il tuo piano è attivo per {months} mesi.",
  freeTicketRedeemError: "Non è stato possibile attivare il codice gratuito.",
  ticketPlanMismatch: "Questo codice è associato a un altro piano. Seleziona il piano del codice.",
  redirectingToMercadoPago: "Apertura di Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Sarai reindirizzato al checkout ufficiale per pagare con il tuo account o saldo Mercado Pago.",
});
Object.assign(translations.de, {
  accountCreated: "Konto erstellt",
  registrationTicketTitle: "Produzenten-Zugangscode (optional)",
  registrationTicketHint: "Gib den erhaltenen 9-stelligen Zugangscode ein, um den entsprechenden Zeitraum zu aktivieren.",
  sixMonthPromoLimitReached: "Das 6-Monats-Angebot hat die Grenze von 200 Produzenten erreicht.",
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
  planMonthlyName: "Monatsplan",
  planProName: "Pro-Plan",
  planProBadge: "Plan 3",
  perMonth: "pro Monat",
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
  freeTicketTitle: "Kostenlosen Code verwenden",
  freeTicketHint: "Wähle einen Tarif und gib einen 9-stelligen Code ein, um ihn für die festgelegten Monate kostenlos zu aktivieren.",
  freeTicketPlaceholder: "9-stelliger Code",
  redeemFreeTicket: "Mit Code aktivieren",
  redeemingFreeTicket: "Code wird geprüft…",
  freeTicketFormatError: "Der Code muss genau 9 Ziffern enthalten.",
  freeTicketActivatedOneMonth: "Gültiger Code. Dein Plan ist einen Monat aktiv.",
  freeTicketActivatedMultipleMonths: "Gültiger Code. Dein Plan ist {months} Monate aktiv.",
  freeTicketRedeemError: "Der kostenlose Code konnte nicht aktiviert werden.",
  ticketPlanMismatch: "Dieser Code gilt für einen anderen Tarif. Wähle den Tarif des Codes aus.",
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
  planMonthlyName: "Offre mensuelle",
  planProName: "Offre Pro",
  planProBadge: "Offre 3",
  perMonth: "par mois",
  activeUntil: "Valide jusqu’au {date}.",
  beatsUsed: "beats utilisés",
  loginProducer: "Connectez-vous comme producteur pour continuer.",
  serverTimeout: "Le serveur a mis trop de temps à répondre. Réessayez.",
  loadPlanError: "Impossible de charger votre offre.",
  registrationTicketTitle: "Code d’accès producteur (facultatif)",
  registrationTicketHint: "Saisissez le code d’accès à 9 chiffres reçu pour activer la période correspondante.",
  sixMonthPromoLimitReached: "L’offre de 6 mois a atteint sa limite de 200 producteurs.",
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
  freeTicketTitle: "Utiliser un code gratuit",
  freeTicketHint: "Choisissez une offre et saisissez un code à 9 chiffres pour l’activer gratuitement pendant les mois prévus.",
  freeTicketPlaceholder: "Code à 9 chiffres",
  redeemFreeTicket: "Activer avec un code",
  redeemingFreeTicket: "Vérification du code…",
  freeTicketFormatError: "Le code doit contenir exactement 9 chiffres.",
  freeTicketActivatedOneMonth: "Code valide. Votre forfait est actif pendant un mois.",
  freeTicketActivatedMultipleMonths: "Code valide. Votre forfait est actif pendant {months} mois.",
  freeTicketRedeemError: "Impossible d’activer le code gratuit.",
  ticketPlanMismatch: "Ce code correspond à une autre offre. Choisissez l’offre associée au code.",
  redirectingToMercadoPago: "Ouverture de Mercado Pago…",
  mercadoPagoCheckoutHint:
    "Vous serez redirigé vers le paiement officiel pour payer avec votre compte ou solde Mercado Pago.",
});
Object.assign(translations.es, { legalSignupConsent: "Acepto los", and: "y", legalWithdrawalAction: "Solicitar arrepentimiento" });
Object.assign(translations.en, { legalSignupConsent: "I accept the", and: "and", legalWithdrawalAction: "Request withdrawal" });
Object.assign(translations.pt, { legalSignupConsent: "Aceito os", and: "e", legalWithdrawalAction: "Solicitar arrependimento" });
Object.assign(translations.it, { legalSignupConsent: "Accetto i", and: "e", legalWithdrawalAction: "Richiedi recesso" });
Object.assign(translations.de, { legalSignupConsent: "Ich akzeptiere die", and: "und", legalWithdrawalAction: "Widerruf beantragen" });
Object.assign(translations.fr, { legalSignupConsent: "J'accepte les", and: "et", legalWithdrawalAction: "Demander une rétractation" });
Object.assign(translations.es, { legalCheckoutConsent: "Acepto los", acceptLicenseBeforePaying: "Aceptá el resumen de derechos antes de continuar.", acceptLegalBeforePaying: "Aceptá los Términos de uso y la Política de privacidad antes de continuar." });
Object.assign(translations.en, { legalCheckoutConsent: "I accept the", acceptLicenseBeforePaying: "Accept the rights summary before continuing.", acceptLegalBeforePaying: "Accept the Terms of use and Privacy policy before continuing." });
Object.assign(translations.pt, { legalCheckoutConsent: "Aceito os", acceptLicenseBeforePaying: "Aceite o resumo de direitos antes de continuar.", acceptLegalBeforePaying: "Aceite os Termos de uso e a Política de privacidade antes de continuar." });
Object.assign(translations.it, { legalCheckoutConsent: "Accetto i", acceptLicenseBeforePaying: "Accetta il riepilogo dei diritti prima di continuare.", acceptLegalBeforePaying: "Accetta i Termini d'uso e l'Informativa sulla privacy prima di continuare." });
Object.assign(translations.de, { legalCheckoutConsent: "Ich akzeptiere die", acceptLicenseBeforePaying: "Akzeptiere die Rechteübersicht, bevor du fortfährst.", acceptLegalBeforePaying: "Akzeptiere die Nutzungsbedingungen und Datenschutzerklärung, bevor du fortfährst." });
Object.assign(translations.fr, { legalCheckoutConsent: "J'accepte les", acceptLicenseBeforePaying: "Acceptez le résumé des droits avant de continuer.", acceptLegalBeforePaying: "Acceptez les Conditions d'utilisation et la Politique de confidentialité avant de continuer." });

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
  kits: "kits",
  withLicense: "con licencia",
  total: "Total",
  likeError: "No se pudo actualizar el like.",
  beatShared: "Beat compartido.",
  linkCopied: "Enlace copiado.",
  downloadError: "No se pudo preparar la descarga.",
});
Object.assign(translations.en, {
  beats: "beats",
  kits: "kits",
  withLicense: "with license",
  total: "Total",
  likeError: "Could not update the like.",
  beatShared: "Beat shared.",
  linkCopied: "Link copied.",
  downloadError: "Could not prepare the download.",
});
Object.assign(translations.pt, {
  beats: "instrumentais",
  kits: "kits",
  withLicense: "com licença",
  total: "Total",
  likeError: "Não foi possível atualizar o like.",
  beatShared: "Beat compartilhado.",
  linkCopied: "Link copiado.",
  downloadError: "Não foi possível preparar o download.",
});
Object.assign(translations.it, {
  beats: "basi",
  kits: "kit",
  withLicense: "con licenza",
  total: "Totale",
  likeError: "Impossibile aggiornare il like.",
  beatShared: "Beat condiviso.",
  linkCopied: "Link copiato.",
  downloadError: "Impossibile preparare il download.",
});
Object.assign(translations.de, {
  beats: "Beats",
  kits: "Kits",
  withLicense: "mit Lizenz",
  total: "Gesamt",
  likeError: "Like konnte nicht aktualisiert werden.",
  beatShared: "Beat geteilt.",
  linkCopied: "Link kopiert.",
  downloadError: "Download konnte nicht vorbereitet werden.",
});
Object.assign(translations.fr, {
  beats: "instrus",
  kits: "kits",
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
  socialLinkedin: "LinkedIn de Mundo Sonoro",
  socialX: "Mundo Sonoro en X (Twitter)",
  socialInstagram: "Instagram de Mundo Sonoro",
  socialFacebook: "Facebook de Mundo Sonoro",
  socialTikTok: "TikTok de Mundo Sonoro",
  socialYouTube: "YouTube de Mundo Sonoro",
  paymentsUnavailableUntilLaunch: "Las compras y la configuración de pagos estarán disponibles cuando lancemos oficialmente la plataforma.",
  closePanel: "Cerrar panel",
});
Object.assign(translations.en, {
  viewFavorites: "View favorites",
  viewCart: "View cart",
  listenMusic: "Listen to music",
  socialLinkedin: "Mundo Sonoro on LinkedIn",
  socialX: "Mundo Sonoro on X (Twitter)",
  socialInstagram: "Mundo Sonoro on Instagram",
  socialFacebook: "Mundo Sonoro on Facebook",
  socialTikTok: "Mundo Sonoro on TikTok",
  socialYouTube: "Mundo Sonoro on YouTube",
  paymentsUnavailableUntilLaunch: "Purchases and payment setup will be available after the official platform launch.",
  closePanel: "Close panel",
});
Object.assign(translations.pt, {
  viewFavorites: "Ver favoritos",
  viewCart: "Ver carrinho",
  listenMusic: "Ouvir música",
  socialLinkedin: "LinkedIn do Mundo Sonoro",
  socialX: "Mundo Sonoro no X (Twitter)",
  socialInstagram: "Mundo Sonoro no Instagram",
  socialFacebook: "Mundo Sonoro no Facebook",
  socialTikTok: "Mundo Sonoro no TikTok",
  socialYouTube: "Mundo Sonoro no YouTube",
  paymentsUnavailableUntilLaunch: "As compras e a configuração de pagamentos estarão disponíveis quando lançarmos oficialmente a plataforma.",
  closePanel: "Fechar painel",
});
Object.assign(translations.it, {
  viewFavorites: "Vedi preferiti",
  viewCart: "Vedi carrello",
  listenMusic: "Ascolta musica",
  socialLinkedin: "Mundo Sonoro su LinkedIn",
  socialX: "Mundo Sonoro su X (Twitter)",
  socialInstagram: "Mundo Sonoro su Instagram",
  socialFacebook: "Mundo Sonoro su Facebook",
  socialTikTok: "Mundo Sonoro su TikTok",
  socialYouTube: "Mundo Sonoro su YouTube",
  paymentsUnavailableUntilLaunch: "Gli acquisti e la configurazione dei pagamenti saranno disponibili con il lancio ufficiale della piattaforma.",
  closePanel: "Chiudi pannello",
});
Object.assign(translations.de, {
  viewFavorites: "Favoriten ansehen",
  viewCart: "Warenkorb ansehen",
  listenMusic: "Musik hören",
  socialLinkedin: "Mundo Sonoro auf LinkedIn",
  socialX: "Mundo Sonoro auf X (Twitter)",
  socialInstagram: "Mundo Sonoro auf Instagram",
  socialFacebook: "Mundo Sonoro auf Facebook",
  socialTikTok: "Mundo Sonoro auf TikTok",
  socialYouTube: "Mundo Sonoro auf YouTube",
  paymentsUnavailableUntilLaunch: "Käufe und Zahlungseinrichtung sind nach dem offiziellen Start der Plattform verfügbar.",
  closePanel: "Panel schließen",
});
Object.assign(translations.fr, {
  viewFavorites: "Voir les favoris",
  viewCart: "Voir le panier",
  listenMusic: "Écouter la musique",
  socialLinkedin: "Mundo Sonoro sur LinkedIn",
  socialX: "Mundo Sonoro sur X (Twitter)",
  socialInstagram: "Mundo Sonoro sur Instagram",
  socialFacebook: "Mundo Sonoro sur Facebook",
  socialTikTok: "Mundo Sonoro sur TikTok",
  socialYouTube: "Mundo Sonoro sur YouTube",
  paymentsUnavailableUntilLaunch: "Les achats et la configuration des paiements seront disponibles après le lancement officiel de la plateforme.",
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
  logout: "Cerrar sesión",
  logoutError: "No pudimos cerrar la sesión. Intentá de nuevo.",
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
  logout: "Sign out",
  logoutError: "We could not sign you out. Try again.",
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
  logout: "Sair",
  logoutError: "Não foi possível sair da sua conta. Tente novamente.",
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
  logout: "Esci",
  logoutError: "Non è stato possibile uscire. Riprova.",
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
  logout: "Abmelden",
  logoutError: "Du konntest nicht abgemeldet werden. Bitte versuche es erneut.",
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
  logout: "Se déconnecter",
  logoutError: "Impossible de vous déconnecter. Réessayez.",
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
Object.assign(translations.es, { audioPlaybackError: "No se pudo reproducir este audio.", followers: "seguidores", following: "siguiendo", producerFollowed: "Ahora seguís a este productor.", producerUnfollowed: "Dejaste de seguir a este productor.", loginToFollowProducer: "Iniciá sesión para seguir productores.", producerFollowError: "Iniciá sesión para seguir a este productor.", engagementUpdateError: "No pudimos actualizar esta preferencia." });
Object.assign(translations.en, { audioPlaybackError: "This audio could not be played.", followers: "followers", following: "following", producerFollowed: "You are now following this producer.", producerUnfollowed: "You stopped following this producer.", loginToFollowProducer: "Sign in to follow producers.", producerFollowError: "Sign in to follow this producer.", engagementUpdateError: "We could not update this preference." });
Object.assign(translations.pt, { audioPlaybackError: "Não foi possível reproduzir este áudio.", followers: "seguidores", following: "seguindo", producerFollowed: "Agora você segue este produtor.", producerUnfollowed: "Você deixou de seguir este produtor.", loginToFollowProducer: "Entre para seguir produtores.", producerFollowError: "Entre para seguir este produtor.", engagementUpdateError: "Não foi possível atualizar esta preferência." });
Object.assign(translations.it, { audioPlaybackError: "Impossibile riprodurre questo audio.", followers: "follower", following: "seguiti", producerFollowed: "Ora segui questo produttore.", producerUnfollowed: "Hai smesso di seguire questo produttore.", loginToFollowProducer: "Accedi per seguire i produttori.", producerFollowError: "Accedi per seguire questo produttore.", engagementUpdateError: "Impossibile aggiornare questa preferenza." });
Object.assign(translations.de, { audioPlaybackError: "Dieses Audio konnte nicht abgespielt werden.", followers: "Follower", following: "folgt", producerFollowed: "Du folgst jetzt diesem Produzenten.", producerUnfollowed: "Du folgst diesem Produzenten nicht mehr.", loginToFollowProducer: "Melde dich an, um Produzenten zu folgen.", producerFollowError: "Melde dich an, um diesem Produzenten zu folgen.", engagementUpdateError: "Diese Einstellung konnte nicht aktualisiert werden." });
Object.assign(translations.fr, { audioPlaybackError: "Impossible de lire cet audio.", followers: "abonnés", following: "suivis", producerFollowed: "Vous suivez maintenant ce producteur.", producerUnfollowed: "Vous ne suivez plus ce producteur.", loginToFollowProducer: "Connectez-vous pour suivre des producteurs.", producerFollowError: "Connectez-vous pour suivre ce producteur.", engagementUpdateError: "Impossible de mettre à jour cette préférence." });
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
  legalNotice: "Información legal",
  legalBack: "Volver a Mundo Sonoro",
  legalUpdated: "Vigente desde {date}",
  legalEffectiveDate: "2 de diciembre de 2026",
  legalTermsTitle: "Términos de uso",
  legalPrivacyTitle: "Política de privacidad",
  legalCookiesTitle: "Política de cookies",
  legalRefundsTitle: "Cambios, cancelaciones y arrepentimiento",
  legalContentTitle: "Contenido y derechos de autor",
  legalContactTitle: "Contacto legal",
  legalContactBody: "Para consultas, ejercicio de derechos o reclamos, escribí al canal legal de {entity}. La identidad legal, CUIT y domicilio del titular deben completarse en la configuración de producción antes de publicar la plataforma.",
  legalTermsIntro: "Estos Términos regulan el acceso y uso de Mundo Sonoro, un marketplace donde productores pueden ofrecer beats, licencias, sound kits y servicios. Al crear una cuenta, navegar con una cuenta o realizar una compra aceptás estas reglas.",
  legalTermsScopeTitle: "Alcance y rol de la plataforma",
  legalTermsScopeBody: "Mundo Sonoro provee la tecnología, el catálogo, el checkout y herramientas de gestión. Salvo que se indique expresamente lo contrario, cada productor ofrece sus propios contenidos, define sus licencias y responde por sus obligaciones comerciales. La plataforma no transfiere por sí sola la titularidad de una composición, master, publishing o sample.",
  legalTermsAccountTitle: "Cuenta, edad y seguridad",
  legalTermsAccountBody: "Debés brindar información verdadera, mantener segura tu contraseña y avisar si detectás un uso no autorizado. No podés crear cuentas para otra persona, evadir una suspensión ni usar la plataforma si no tenés capacidad legal para contratar. Si sos menor, necesitás la autorización de tu representante cuando la ley aplicable lo exija.",
  legalTermsMarketplaceTitle: "Compras, licencias y contratos",
  legalTermsMarketplaceBody: "Antes de pagar se muestran el precio, la moneda, el formato, los límites y las condiciones de la licencia. La licencia concreta es el contrato que define el uso permitido y sus versiones se conservan como una constancia de la operación. Comprar un beat no compra automáticamente la composición ni derechos que la licencia no otorgue. Los pagos pueden ser procesados por terceros, como Mercado Pago.",
  legalTermsConductTitle: "Conducta, suspensión y responsabilidad",
  legalTermsConductBody: "Está prohibido infringir derechos, subir material sin autorización, usar samples no licenciados, defraudar, acosar, manipular métricas o intentar vulnerar la seguridad. Podemos retirar contenido, limitar funciones o cerrar cuentas ante incumplimientos, fraude, riesgo legal o requerimientos de autoridad. En la medida permitida por la ley, cada usuario responde por sus contenidos, actividades, impuestos y reclamos de terceros.",
  legalPrivacyIntro: "Esta Política explica qué datos tratamos cuando visitás Mundo Sonoro, creás una cuenta, comprás, vendés o interactuás con productores. Se aplica junto con los Términos de uso y se actualizará cuando cambien nuestras prácticas o la normativa aplicable.",
  legalPrivacyDataTitle: "Datos que recopilamos",
  legalPrivacyDataBody: "Podemos recopilar nombre visible, email, credenciales protegidas, preferencias musicales, datos de cuenta, actividad de uso, dirección IP, navegador, eventos de seguridad, datos de compra y la información que envíes al publicar contenido o contactar a un productor. Los datos de pago completos son gestionados por el proveedor de pagos y no se almacenan como número de tarjeta en Mundo Sonoro.",
  legalPrivacyUseTitle: "Para qué los usamos y con quién los compartimos",
  legalPrivacyUseBody: "Usamos los datos para crear y proteger cuentas, prestar el marketplace, procesar pagos, entregar archivos, generar contratos, prevenir fraude, atender reclamos, cumplir obligaciones legales y mejorar el servicio. Los compartimos solo con proveedores necesarios —por ejemplo hosting, almacenamiento, email, analítica esencial y pagos— bajo instrucciones y medidas razonables, o cuando una autoridad lo exige.",
  legalPrivacyRightsTitle: "Seguridad, conservación y derechos",
  legalPrivacyRightsBody: "Aplicamos controles técnicos y organizativos razonables, aunque ningún sistema es infalible. Conservamos la información mientras exista una cuenta, una operación, una obligación legal o una necesidad legítima de defensa. Podés solicitar acceso, rectificación, actualización, eliminación, oposición o información sobre el tratamiento, sujeto a las excepciones legales, escribiendo al contacto indicado.",
  legalPrivacyContactTitle: "Transferencias y contacto",
  legalPrivacyContactBody: "Algunos proveedores pueden procesar datos desde otros países. Cuando corresponda, adoptaremos las salvaguardas exigidas por la normativa aplicable. Si tenés una consulta de privacidad, una solicitud de derechos o una denuncia de seguridad, usá el email legal publicado en esta página e incluí datos suficientes para verificar tu pedido.",
  legalCookiesIntro: "Usamos cookies y tecnologías similares para mantener sesiones, recordar preferencias y entender el funcionamiento básico de la plataforma. Esta política complementa la Política de privacidad.",
  legalCookiesTypesTitle: "Cookies necesarias y de preferencias",
  legalCookiesTypesBody: "Las cookies necesarias permiten iniciar sesión, proteger formularios, recordar el idioma y mantener funciones esenciales. Las de preferencias guardan opciones como idioma o apariencia para que no tengas que configurarlas en cada visita.",
  legalCookiesProvidersTitle: "Proveedores externos",
  legalCookiesProvidersBody: "El checkout y ciertos servicios pueden usar cookies o SDK de proveedores como Mercado Pago, hosting, almacenamiento, seguridad o analítica. Esos proveedores pueden tratar identificadores técnicos según sus propias políticas y solo para prestar la función correspondiente.",
  legalCookiesControlTitle: "Cómo controlarlas",
  legalCookiesControlBody: "Podés borrar o bloquear cookies desde tu navegador. Si desactivás las necesarias, algunas funciones —como iniciar sesión o pagar— pueden dejar de funcionar. No usamos cookies para vender tu información personal.",
  legalCookiesChangesTitle: "Cambios",
  legalCookiesChangesBody: "Podemos actualizar esta política cuando agreguemos o retiremos tecnologías. Publicaremos la versión vigente en esta página y, cuando el cambio sea relevante, mostraremos un aviso dentro de la plataforma.",
  legalRefundsIntro: "Esta información explica de forma clara cómo funcionan los precios, las cancelaciones y las solicitudes de arrepentimiento. No limita los derechos irrenunciables que correspondan por la ley aplicable.",
  legalRefundsInfoTitle: "Información antes de contratar",
  legalRefundsInfoBody: "Antes de confirmar una operación se informa el producto o servicio, productor, precio, moneda, medios de pago, formato, límites, entrega y condiciones relevantes. La licencia y el contrato generado deben conservarse junto con la confirmación de compra.",
  legalRefundsWithdrawalTitle: "Derecho de arrepentimiento",
  legalRefundsWithdrawalBody: "Cuando la ley argentina resulte aplicable, el consumidor puede ejercer el derecho de arrepentimiento dentro del plazo legal para compras o contrataciones a distancia. El acceso debe ser simple, gratuito y no puede condicionarse a crear una cuenta. La fecha, el alcance y las excepciones deben analizarse según el producto, el inicio de la prestación y la normativa vigente.",
  legalRefundsDigitalTitle: "Contenido digital, servicios y suscripciones",
  legalRefundsDigitalBody: "Las licencias, descargas digitales, servicios personalizados y suscripciones pueden tener reglas distintas. Si solicitás que un contenido digital o servicio comience antes de vencer el plazo legal, podremos pedir una aceptación expresa cuando corresponda. Una licencia pagada no reemplaza el contrato específico del productor ni elimina garantías legales aplicables.",
  legalRefundsRequestTitle: "Cómo solicitar una devolución o cancelación",
  legalRefundsRequestBody: "Escribí al canal legal publicado con tu email, número de orden, producto y motivo. No envíes datos completos de tarjeta. Registraremos la solicitud, te informaremos el próximo paso y, cuando la ley lo requiera, enviaremos el código o confirmación dentro del plazo aplicable. Las suscripciones deben cancelarse antes del próximo período para evitar un nuevo cobro.",
  legalContentIntro: "La música y los materiales creativos requieren autorizaciones claras. Esta política se aplica a beats, sound kits, servicios, portadas, nombres, textos, samples y cualquier otro material que subas o publiques.",
  legalContentRightsTitle: "Garantías de quien publica",
  legalContentRightsBody: "Al subir contenido declarás que tenés las autorizaciones necesarias y que la publicación, distribución, preview y licencia no infringen copyright, derechos de intérpretes, publishing, marcas, imagen, privacidad, contratos ni reglas de entidades de gestión. No publiques samples, loops o colaboraciones sin revisar sus licencias y splits.",
  legalContentLicenseTitle: "Permiso técnico para operar",
  legalContentLicenseBody: "Nos otorgás una licencia no exclusiva, mundial y limitada al tiempo en que el contenido esté publicado para alojarlo, reproducir previews, convertir formatos, mostrarlo en la plataforma, promocionar tu tienda y entregar las operaciones que soliciten compradores. No adquirimos la propiedad de tu música y la licencia termina cuando retirás el contenido, salvo copias necesarias para contratos, auditoría o defensa.",
  legalContentProhibitedTitle: "Reportes y retiro",
  legalContentProhibitedBody: "Podés reportar una infracción o contenido prohibido al contacto legal con la URL, identificación de la obra, explicación del reclamo y tus datos. Podemos bloquear temporalmente, retirar material, solicitar documentación o notificar al usuario. Los reclamos falsos o abusivos también pueden generar responsabilidad.",
  legalContentResponsibilityTitle: "Responsabilidad del productor y del comprador",
  legalContentResponsibilityBody: "El productor responde por la exactitud de sus licencias, créditos, autorizaciones y entregas. El comprador responde por usar el material dentro de los límites de la licencia y por gestionar composición, publishing, splits, registros y permisos adicionales. La licencia de una grabación no concede automáticamente derechos sobre terceros.",
});
Object.assign(translations.en, {
  legalNotice: "Legal information", legalBack: "Back to Mundo Sonoro", legalUpdated: "Effective since {date}", legalEffectiveDate: "December 2, 2026", legalTermsTitle: "Terms of use", legalPrivacyTitle: "Privacy policy", legalCookiesTitle: "Cookie policy", legalRefundsTitle: "Changes, cancellations and withdrawal", legalContentTitle: "Content and copyright", legalContactTitle: "Legal contact", legalContactBody: "For questions, rights requests or complaints, contact {entity}'s legal channel. The owner's legal identity, tax ID and address must be completed in production settings before launch.", legalTermsIntro: "These Terms govern access to and use of Mundo Sonoro, a marketplace where producers can offer beats, licenses, sound kits and services. By creating an account, browsing while signed in or purchasing, you accept these rules.", legalTermsScopeTitle: "Scope and platform role", legalTermsScopeBody: "Mundo Sonoro provides technology, catalog, checkout and management tools. Unless expressly stated otherwise, each producer offers their own content, sets their licenses and is responsible for their commercial obligations. The platform does not by itself transfer ownership of a composition, master, publishing or sample.", legalTermsAccountTitle: "Accounts, age and security", legalTermsAccountBody: "You must provide accurate information, keep your password secure and report unauthorized use. You may not create an account for another person, evade a suspension or use the platform without legal capacity to contract. Minors need representative authorization where applicable law requires it.", legalTermsMarketplaceTitle: "Purchases, licenses and contracts", legalTermsMarketplaceBody: "Before payment, the price, currency, format, limits and license terms are shown. The specific license is the contract that defines permitted use, and its versions are retained as a record of the transaction. Buying a beat does not automatically buy the composition or rights not granted by the license. Payments may be processed by third parties such as Mercado Pago.", legalTermsConductTitle: "Conduct, suspension and liability", legalTermsConductBody: "You may not infringe rights, upload unauthorized material, use uncleared samples, defraud, harass, manipulate metrics or attack security. We may remove content, limit features or close accounts for breach, fraud, legal risk or authority requests. To the extent permitted by law, each user is responsible for their content, activity, taxes and third-party claims.", legalPrivacyIntro: "This Policy explains what data we process when you visit Mundo Sonoro, create an account, buy, sell or interact with producers. It applies together with the Terms of use and will be updated when our practices or applicable law change.", legalPrivacyDataTitle: "Data we collect", legalPrivacyDataBody: "We may collect display name, email, protected credentials, music preferences, account data, usage activity, IP address, browser, security events, purchase data and information you submit when publishing content or contacting a producer. Full payment details are handled by the payment provider and are not stored as card numbers by Mundo Sonoro.", legalPrivacyUseTitle: "Why we use and share it", legalPrivacyUseBody: "We use data to create and secure accounts, provide the marketplace, process payments, deliver files, generate contracts, prevent fraud, handle complaints, meet legal duties and improve the service. We share it only with necessary providers—such as hosting, storage, email, essential analytics and payments—or when an authority requires it.", legalPrivacyRightsTitle: "Security, retention and rights", legalPrivacyRightsBody: "We apply reasonable technical and organizational controls, although no system is infallible. We retain information while an account, transaction, legal duty or legitimate defense need exists. You may request access, correction, update, deletion, objection or information about processing, subject to legal exceptions, through the published contact.", legalPrivacyContactTitle: "Transfers and contact", legalPrivacyContactBody: "Some providers may process data in other countries. Where required, we will use safeguards required by applicable law. For a privacy question, rights request or security report, use the legal email published on this page and provide enough information to verify your request.", legalCookiesIntro: "We use cookies and similar technologies to maintain sessions, remember preferences and understand basic platform operation. This policy complements the Privacy policy.", legalCookiesTypesTitle: "Necessary and preference cookies", legalCookiesTypesBody: "Necessary cookies enable sign-in, form protection, language memory and essential features. Preference cookies save options such as language or appearance so you do not need to set them on every visit.", legalCookiesProvidersTitle: "External providers", legalCookiesProvidersBody: "Checkout and some services may use cookies or SDKs from providers such as Mercado Pago, hosting, storage, security or analytics. Those providers may process technical identifiers under their own policies and only to provide the corresponding feature.", legalCookiesControlTitle: "How to control them", legalCookiesControlBody: "You can delete or block cookies in your browser. If you disable necessary cookies, features such as signing in or paying may stop working. We do not use cookies to sell your personal information.", legalCookiesChangesTitle: "Changes", legalCookiesChangesBody: "We may update this policy when technologies are added or removed. We will publish the current version here and, for material changes, show a notice inside the platform.", legalRefundsIntro: "This information explains how prices, cancellations and withdrawal requests work. It does not limit mandatory rights under applicable law.", legalRefundsInfoTitle: "Information before contracting", legalRefundsInfoBody: "Before confirming a transaction, we show the product or service, producer, price, currency, payment methods, format, limits, delivery and relevant terms. The license and generated contract should be kept with the purchase confirmation.", legalRefundsWithdrawalTitle: "Right of withdrawal", legalRefundsWithdrawalBody: "When Argentine law applies, consumers may exercise the statutory withdrawal right within the legal period for distance purchases or contracts. Access must be simple, free and cannot require an account. Timing, scope and exceptions depend on the product, performance start and current law.", legalRefundsDigitalTitle: "Digital content, services and subscriptions", legalRefundsDigitalBody: "Licenses, digital downloads, custom services and subscriptions may have different rules. If you ask digital content or a service to begin before the legal period ends, we may request express acceptance where applicable. A paid license does not replace the producer's specific contract or remove mandatory guarantees.", legalRefundsRequestTitle: "How to request a refund or cancellation", legalRefundsRequestBody: "Contact the published legal channel with your email, order number, product and reason. Do not send full card details. We will record the request, tell you the next step and, where required, send the applicable code or confirmation within the legal period. Subscriptions should be canceled before the next period to avoid a new charge.", legalContentIntro: "Music and creative materials require clear permissions. This policy applies to beats, sound kits, services, artwork, names, text, samples and any other material you upload or publish.", legalContentRightsTitle: "Uploader warranties", legalContentRightsBody: "By uploading content, you represent that you have the required permissions and that publication, distribution, previews and licensing do not infringe copyright, performer rights, publishing, trademarks, publicity, privacy, contracts or collecting-society rules. Do not publish samples, loops or collaborations without reviewing licenses and splits.", legalContentLicenseTitle: "Technical permission to operate", legalContentLicenseBody: "You grant us a non-exclusive, worldwide license, limited to the time content is published, to host it, play previews, convert formats, display it, promote your store and fulfill transactions requested by buyers. We do not acquire ownership of your music and the license ends when you remove content, except for copies needed for contracts, audits or defense.", legalContentProhibitedTitle: "Reports and removal", legalContentProhibitedBody: "You can report infringement or prohibited content through the legal contact with the URL, work identification, explanation and your details. We may temporarily block, remove material, request documents or notify the user. False or abusive reports may also create liability.", legalContentResponsibilityTitle: "Producer and buyer responsibility", legalContentResponsibilityBody: "Producers are responsible for accurate licenses, credits, permissions and deliveries. Buyers are responsible for staying within the license and managing composition, publishing, splits, registrations and additional permissions. A recording license does not automatically grant rights in third-party material.",
});
Object.assign(translations.pt, {
  legalNotice: "Informações legais", legalBack: "Voltar ao Mundo Sonoro", legalUpdated: "Vigente desde {date}", legalEffectiveDate: "2 de dezembro de 2026", legalTermsTitle: "Termos de uso", legalPrivacyTitle: "Política de privacidade", legalCookiesTitle: "Política de cookies", legalRefundsTitle: "Alterações, cancelamentos e arrependimento", legalContentTitle: "Conteúdo e direitos autorais", legalContactTitle: "Contato jurídico", legalContactBody: "Para dúvidas, solicitações de direitos ou reclamações, escreva ao canal jurídico de {entity}. A identidade legal, o número fiscal e o endereço do titular devem ser preenchidos na configuração de produção antes do lançamento.", legalTermsIntro: "Estes Termos regulam o acesso e o uso do Mundo Sonoro, um marketplace onde produtores oferecem beats, licenças, sound kits e serviços. Ao criar uma conta, navegar conectado ou comprar, você aceita estas regras.", legalTermsScopeTitle: "Escopo e papel da plataforma", legalTermsScopeBody: "O Mundo Sonoro oferece tecnologia, catálogo, checkout e ferramentas de gestão. Salvo indicação expressa, cada produtor oferece seu próprio conteúdo, define suas licenças e responde por suas obrigações comerciais. A plataforma não transfere por si só a titularidade de uma composição, master, publishing ou sample.", legalTermsAccountTitle: "Conta, idade e segurança", legalTermsAccountBody: "Você deve fornecer informações corretas, proteger sua senha e avisar sobre uso não autorizado. Não pode criar contas para outra pessoa, contornar suspensão ou usar a plataforma sem capacidade legal para contratar. Menores precisam da autorização do responsável quando exigido pela lei aplicável.", legalTermsMarketplaceTitle: "Compras, licenças e contratos", legalTermsMarketplaceBody: "Antes do pagamento, mostramos preço, moeda, formato, limites e condições da licença. A licença específica é o contrato que define o uso permitido, e suas versões são guardadas como registro da operação. Comprar um beat não compra automaticamente a composição nem direitos não concedidos pela licença. Os pagamentos podem ser processados por terceiros, como o Mercado Pago.", legalTermsConductTitle: "Conduta, suspensão e responsabilidade", legalTermsConductBody: "É proibido infringir direitos, enviar material sem autorização, usar samples sem licença, fraudar, assediar, manipular métricas ou tentar violar a segurança. Podemos remover conteúdo, limitar recursos ou fechar contas por descumprimento, fraude, risco jurídico ou pedido de autoridade. Na medida permitida pela lei, cada usuário responde por seu conteúdo, atividade, tributos e reclamações de terceiros.", legalPrivacyIntro: "Esta Política explica quais dados tratamos quando você visita o Mundo Sonoro, cria uma conta, compra, vende ou interage com produtores. Ela se aplica junto aos Termos de uso e será atualizada quando mudarem nossas práticas ou a lei aplicável.", legalPrivacyDataTitle: "Dados que coletamos", legalPrivacyDataBody: "Podemos coletar nome exibido, email, credenciais protegidas, preferências musicais, dados da conta, atividade de uso, endereço IP, navegador, eventos de segurança, dados de compra e informações enviadas ao publicar conteúdo ou contatar um produtor. Os dados completos de pagamento são tratados pelo provedor e não são armazenados como número de cartão pelo Mundo Sonoro.", legalPrivacyUseTitle: "Por que usamos e compartilhamos", legalPrivacyUseBody: "Usamos dados para criar e proteger contas, operar o marketplace, processar pagamentos, entregar arquivos, gerar contratos, prevenir fraude, atender reclamações, cumprir obrigações legais e melhorar o serviço. Compartilhamos apenas com fornecedores necessários ou quando uma autoridade exigir.", legalPrivacyRightsTitle: "Segurança, retenção e direitos", legalPrivacyRightsBody: "Aplicamos controles técnicos e organizacionais razoáveis, embora nenhum sistema seja infalível. Mantemos informações enquanto houver conta, operação, obrigação legal ou necessidade legítima de defesa. Você pode solicitar acesso, correção, atualização, eliminação, oposição ou informações sobre o tratamento, sujeito às exceções legais.", legalPrivacyContactTitle: "Transferências e contato", legalPrivacyContactBody: "Alguns fornecedores podem tratar dados em outros países. Quando necessário, usaremos as salvaguardas exigidas pela lei aplicável. Para dúvidas de privacidade, pedidos de direitos ou incidentes de segurança, use o email jurídico publicado nesta página.", legalCookiesIntro: "Usamos cookies e tecnologias semelhantes para manter sessões, lembrar preferências e entender o funcionamento básico da plataforma. Esta política complementa a Política de privacidade.", legalCookiesTypesTitle: "Cookies necessários e de preferência", legalCookiesTypesBody: "Cookies necessários permitem login, proteção de formulários, memória do idioma e recursos essenciais. Cookies de preferência guardam opções como idioma ou aparência.", legalCookiesProvidersTitle: "Fornecedores externos", legalCookiesProvidersBody: "O checkout e alguns serviços podem usar cookies ou SDKs de provedores como Mercado Pago, hospedagem, armazenamento, segurança ou análise. Esses provedores podem tratar identificadores técnicos conforme suas próprias políticas.", legalCookiesControlTitle: "Como controlar", legalCookiesControlBody: "Você pode excluir ou bloquear cookies no navegador. Se desativar os necessários, recursos como login ou pagamento podem deixar de funcionar. Não usamos cookies para vender suas informações pessoais.", legalCookiesChangesTitle: "Alterações", legalCookiesChangesBody: "Podemos atualizar esta política quando tecnologias forem adicionadas ou retiradas. Publicaremos a versão atual nesta página.", legalRefundsIntro: "Estas informações explicam preços, cancelamentos e pedidos de arrependimento. Elas não limitam direitos obrigatórios previstos na lei aplicável.", legalRefundsInfoTitle: "Informações antes da contratação", legalRefundsInfoBody: "Antes de confirmar uma operação, mostramos produto ou serviço, produtor, preço, moeda, meios de pagamento, formato, limites, entrega e condições relevantes. A licença e o contrato gerado devem ser guardados com a confirmação da compra.", legalRefundsWithdrawalTitle: "Direito de arrependimento", legalRefundsWithdrawalBody: "Quando a lei argentina se aplicar, o consumidor poderá exercer o direito legal de arrependimento no prazo aplicável para compras ou contratos à distância. O acesso deve ser simples, gratuito e não pode exigir conta.", legalRefundsDigitalTitle: "Conteúdo digital, serviços e assinaturas", legalRefundsDigitalBody: "Licenças, downloads digitais, serviços personalizados e assinaturas podem ter regras diferentes. Se você pedir o início antes do fim do prazo legal, poderemos solicitar aceitação expressa quando cabível.", legalRefundsRequestTitle: "Como pedir reembolso ou cancelamento", legalRefundsRequestBody: "Escreva ao canal jurídico publicado com email, número do pedido, produto e motivo. Não envie dados completos do cartão. Registraremos o pedido e informaremos o próximo passo. Cancele assinaturas antes do próximo período para evitar nova cobrança.", legalContentIntro: "Música e materiais criativos exigem autorizações claras. Esta política vale para beats, sound kits, serviços, capas, nomes, textos, samples e qualquer material enviado ou publicado.", legalContentRightsTitle: "Garantias de quem publica", legalContentRightsBody: "Ao enviar conteúdo, você declara ter as autorizações necessárias e que publicação, distribuição, previews e licenciamento não infringem direitos autorais, de intérpretes, publishing, marcas, imagem, privacidade ou contratos. Não publique samples, loops ou colaborações sem revisar licenças e splits.", legalContentLicenseTitle: "Permissão técnica para operar", legalContentLicenseBody: "Você nos concede uma licença não exclusiva, mundial e limitada ao período de publicação para hospedar, reproduzir previews, converter formatos, exibir, promover sua loja e cumprir operações solicitadas por compradores. Não adquirimos a propriedade da sua música.", legalContentProhibitedTitle: "Denúncias e remoção", legalContentProhibitedBody: "Você pode denunciar infração ou conteúdo proibido pelo contato jurídico com a URL, identificação da obra, explicação e seus dados. Podemos bloquear, remover, pedir documentos ou notificar o usuário.", legalContentResponsibilityTitle: "Responsabilidade de produtor e comprador", legalContentResponsibilityBody: "Produtores respondem por licenças, créditos, autorizações e entregas corretas. Compradores respondem por respeitar a licença e administrar composição, publishing, splits, registros e permissões adicionais.",
});
Object.assign(translations.it, {
  legalNotice: "Informazioni legali", legalBack: "Torna a Mundo Sonoro", legalUpdated: "In vigore dal {date}", legalEffectiveDate: "2 dicembre 2026", legalTermsTitle: "Termini d'uso", legalPrivacyTitle: "Informativa sulla privacy", legalCookiesTitle: "Informativa sui cookie", legalRefundsTitle: "Modifiche, cancellazioni e recesso", legalContentTitle: "Contenuti e copyright", legalContactTitle: "Contatto legale", legalContactBody: "Per domande, richieste sui diritti o reclami, scrivi al canale legale di {entity}. Identità legale, codice fiscale e indirizzo del titolare devono essere completati nelle impostazioni di produzione prima del lancio.", legalTermsIntro: "Questi Termini regolano l'accesso e l'uso di Mundo Sonoro, un marketplace dove i produttori possono offrire beat, licenze, sound kit e servizi. Creando un account, navigando connesso o acquistando, accetti queste regole.", legalTermsScopeTitle: "Ambito e ruolo della piattaforma", legalTermsScopeBody: "Mundo Sonoro fornisce tecnologia, catalogo, checkout e strumenti di gestione. Salvo indicazione espressa, ogni produttore offre i propri contenuti, definisce le licenze e risponde dei propri obblighi commerciali. La piattaforma non trasferisce da sola la titolarità di composizione, master, publishing o sample.", legalTermsAccountTitle: "Account, età e sicurezza", legalTermsAccountBody: "Devi fornire informazioni corrette, proteggere la password e segnalare usi non autorizzati. Non puoi creare account per altri, eludere una sospensione o usare la piattaforma senza capacità legale. I minori necessitano dell'autorizzazione del rappresentante quando richiesta dalla legge.", legalTermsMarketplaceTitle: "Acquisti, licenze e contratti", legalTermsMarketplaceBody: "Prima del pagamento mostriamo prezzo, valuta, formato, limiti e condizioni della licenza. La licenza specifica è il contratto che definisce l'uso consentito e le sue versioni vengono conservate come prova dell'operazione. Acquistare un beat non acquista automaticamente composizione o diritti non concessi.", legalTermsConductTitle: "Condotta, sospensione e responsabilità", legalTermsConductBody: "È vietato violare diritti, caricare materiale senza autorizzazione, usare sample non autorizzati, frodare, molestare, manipolare metriche o attaccare la sicurezza. Possiamo rimuovere contenuti, limitare funzioni o chiudere account per violazioni, frode, rischio legale o richieste delle autorità.", legalPrivacyIntro: "Questa Informativa spiega quali dati trattiamo quando visiti Mundo Sonoro, crei un account, acquisti, vendi o interagisci con i produttori. Si applica insieme ai Termini d'uso e sarà aggiornata quando cambiano pratiche o leggi.", legalPrivacyDataTitle: "Dati raccolti", legalPrivacyDataBody: "Possiamo raccogliere nome visualizzato, email, credenziali protette, preferenze musicali, dati dell'account, attività, IP, browser, eventi di sicurezza, dati di acquisto e informazioni inviate pubblicando contenuti o contattando un produttore. I dati completi di pagamento sono gestiti dal provider.", legalPrivacyUseTitle: "Uso e condivisione", legalPrivacyUseBody: "Usiamo i dati per account, marketplace, pagamenti, consegne, contratti, prevenzione frodi, reclami, obblighi legali e miglioramento. Li condividiamo solo con fornitori necessari o quando richiesto da un'autorità.", legalPrivacyRightsTitle: "Sicurezza, conservazione e diritti", legalPrivacyRightsBody: "Applichiamo controlli ragionevoli, ma nessun sistema è infallibile. Conserviamo i dati finché esiste un account, un'operazione, un obbligo o una necessità di difesa. Puoi chiedere accesso, correzione, aggiornamento, cancellazione, opposizione o informazioni sul trattamento.", legalPrivacyContactTitle: "Trasferimenti e contatto", legalPrivacyContactBody: "Alcuni fornitori possono trattare dati in altri Paesi. Quando necessario useremo le garanzie richieste dalla legge. Per privacy, diritti o sicurezza usa l'email legale pubblicata qui.", legalCookiesIntro: "Usiamo cookie e tecnologie simili per mantenere sessioni, ricordare preferenze e comprendere il funzionamento base della piattaforma.", legalCookiesTypesTitle: "Cookie necessari e di preferenza", legalCookiesTypesBody: "I cookie necessari consentono accesso, protezione dei moduli, lingua e funzioni essenziali. Quelli di preferenza salvano opzioni come lingua o aspetto.", legalCookiesProvidersTitle: "Fornitori esterni", legalCookiesProvidersBody: "Checkout e servizi possono usare cookie o SDK di provider come Mercado Pago, hosting, archiviazione, sicurezza o analisi, secondo le loro politiche.", legalCookiesControlTitle: "Controllo", legalCookiesControlBody: "Puoi eliminare o bloccare i cookie dal browser. Disattivando quelli necessari, accesso o pagamento potrebbero non funzionare. Non usiamo cookie per vendere dati personali.", legalCookiesChangesTitle: "Modifiche", legalCookiesChangesBody: "Aggiorneremo questa politica quando cambieranno le tecnologie e pubblicheremo la versione corrente qui.", legalRefundsIntro: "Queste informazioni spiegano prezzi, cancellazioni e richieste di recesso senza limitare i diritti obbligatori.", legalRefundsInfoTitle: "Informazioni prima del contratto", legalRefundsInfoBody: "Prima della conferma mostriamo prodotto o servizio, produttore, prezzo, valuta, pagamenti, formato, limiti, consegna e condizioni. La licenza e il contratto generato vanno conservati.", legalRefundsWithdrawalTitle: "Diritto di recesso", legalRefundsWithdrawalBody: "Quando si applica la legge argentina, il consumatore può esercitare il recesso entro il termine previsto per acquisti o contratti a distanza. L'accesso deve essere semplice, gratuito e senza registrazione.", legalRefundsDigitalTitle: "Contenuti digitali, servizi e abbonamenti", legalRefundsDigitalBody: "Licenze, download, servizi personalizzati e abbonamenti possono avere regole diverse. Per iniziare prima del termine legale potremmo chiedere un'accettazione espressa.", legalRefundsRequestTitle: "Richieste", legalRefundsRequestBody: "Scrivi al canale legale con email, ordine, prodotto e motivo. Non inviare dati completi della carta. Registreremo la richiesta e indicheremo il passaggio successivo.", legalContentIntro: "Musica e materiali creativi richiedono autorizzazioni chiare. Questa politica vale per beat, sound kit, servizi, copertine, testi, sample e altri materiali pubblicati.", legalContentRightsTitle: "Garanzie di chi pubblica", legalContentRightsBody: "Caricando contenuti dichiari di avere le autorizzazioni e che pubblicazione, preview e licenza non violano copyright, diritti degli interpreti, publishing, marchi, immagine, privacy o contratti.", legalContentLicenseTitle: "Permesso tecnico", legalContentLicenseBody: "Concedi una licenza non esclusiva, mondiale e limitata alla pubblicazione per ospitare, riprodurre preview, convertire, mostrare, promuovere il tuo store e completare le operazioni. Non acquistiamo la proprietà della musica.", legalContentProhibitedTitle: "Segnalazioni e rimozione", legalContentProhibitedBody: "Puoi segnalare violazioni al contatto legale con URL, opera, spiegazione e dati. Possiamo bloccare, rimuovere, chiedere documenti o informare l'utente.", legalContentResponsibilityTitle: "Responsabilità", legalContentResponsibilityBody: "I produttori rispondono di licenze, crediti, autorizzazioni e consegne. Gli acquirenti devono rispettare la licenza e gestire composizione, publishing, split, registrazioni e permessi ulteriori.",
});
Object.assign(translations.de, {
  legalNotice: "Rechtliche Informationen", legalBack: "Zurück zu Mundo Sonoro", legalUpdated: "Gültig ab {date}", legalEffectiveDate: "2. Dezember 2026", legalTermsTitle: "Nutzungsbedingungen", legalPrivacyTitle: "Datenschutzerklärung", legalCookiesTitle: "Cookie-Richtlinie", legalRefundsTitle: "Änderungen, Stornierungen und Widerruf", legalContentTitle: "Inhalte und Urheberrecht", legalContactTitle: "Rechtlicher Kontakt", legalContactBody: "Für Fragen, Rechteanfragen oder Beschwerden schreibe an den rechtlichen Kanal von {entity}. Rechtliche Identität, Steuer-ID und Anschrift des Betreibers müssen vor dem Start in den Produktionseinstellungen ergänzt werden.", legalTermsIntro: "Diese Bedingungen regeln den Zugang zu und die Nutzung von Mundo Sonoro, einem Marktplatz für Beats, Lizenzen, Sound-Kits und Dienstleistungen. Mit Kontoerstellung, angemeldetem Browsen oder einem Kauf akzeptierst du diese Regeln.", legalTermsScopeTitle: "Geltungsbereich und Rolle der Plattform", legalTermsScopeBody: "Mundo Sonoro stellt Technologie, Katalog, Checkout und Verwaltungswerkzeuge bereit. Soweit nicht ausdrücklich anders angegeben, bietet jeder Produzent eigene Inhalte an, legt seine Lizenzen fest und trägt seine geschäftlichen Pflichten. Die Plattform überträgt nicht automatisch Eigentum an Komposition, Master, Publishing oder Samples.", legalTermsAccountTitle: "Konto, Alter und Sicherheit", legalTermsAccountBody: "Du musst korrekte Angaben machen, dein Passwort schützen und unbefugte Nutzung melden. Du darfst keine Konten für andere erstellen, Sperren umgehen oder ohne Vertragsfähigkeit nutzen. Minderjährige benötigen die Zustimmung ihrer gesetzlichen Vertretung, soweit dies gesetzlich erforderlich ist.", legalTermsMarketplaceTitle: "Käufe, Lizenzen und Verträge", legalTermsMarketplaceBody: "Vor der Zahlung werden Preis, Währung, Format, Grenzen und Lizenzbedingungen angezeigt. Die konkrete Lizenz bestimmt die erlaubte Nutzung; ihre Version wird als Nachweis der Transaktion gespeichert. Ein Beat-Kauf erwirbt nicht automatisch Komposition oder nicht gewährte Rechte.", legalTermsConductTitle: "Verhalten, Sperrung und Haftung", legalTermsConductBody: "Verboten sind Rechtsverletzungen, nicht autorisierte Uploads, ungeklärte Samples, Betrug, Belästigung, Manipulation von Kennzahlen und Angriffe auf die Sicherheit. Wir können Inhalte entfernen, Funktionen begrenzen oder Konten bei Verstößen, Betrug, rechtlichem Risiko oder Behördenanfragen schließen.", legalPrivacyIntro: "Diese Erklärung beschreibt, welche Daten wir verarbeiten, wenn du Mundo Sonoro besuchst, ein Konto erstellst, kaufst, verkaufst oder mit Produzenten interagierst. Sie gilt zusammen mit den Nutzungsbedingungen.", legalPrivacyDataTitle: "Erhobene Daten", legalPrivacyDataBody: "Wir können Anzeigenamen, E-Mail, geschützte Zugangsdaten, Musikpräferenzen, Kontodaten, Nutzungsaktivität, IP-Adresse, Browser, Sicherheitsereignisse, Kaufdaten und übermittelte Inhalte erfassen. Vollständige Zahlungsdaten verarbeitet der Zahlungsanbieter.", legalPrivacyUseTitle: "Nutzung und Weitergabe", legalPrivacyUseBody: "Wir verwenden Daten für Konten, Marketplace, Zahlungen, Lieferungen, Verträge, Betrugsprävention, Beschwerden, gesetzliche Pflichten und Verbesserungen. Weitergabe erfolgt nur an notwendige Dienstleister oder Behörden.", legalPrivacyRightsTitle: "Sicherheit, Aufbewahrung und Rechte", legalPrivacyRightsBody: "Wir setzen angemessene technische und organisatorische Maßnahmen ein, kein System ist jedoch fehlerfrei. Daten bleiben gespeichert, solange Konto, Transaktion, Pflicht oder berechtigter Verteidigungsbedarf besteht. Du kannst Auskunft, Berichtigung, Aktualisierung, Löschung, Widerspruch oder Informationen zur Verarbeitung verlangen.", legalPrivacyContactTitle: "Übermittlungen und Kontakt", legalPrivacyContactBody: "Einige Dienstleister können Daten in anderen Ländern verarbeiten. Wo erforderlich, verwenden wir gesetzlich verlangte Schutzmaßnahmen. Für Datenschutz, Rechte oder Sicherheitsvorfälle nutze die hier angegebene Rechts-E-Mail.", legalCookiesIntro: "Wir verwenden Cookies und ähnliche Technologien für Sitzungen, Präferenzen und den grundlegenden Betrieb der Plattform.", legalCookiesTypesTitle: "Erforderliche und Präferenz-Cookies", legalCookiesTypesBody: "Erforderliche Cookies ermöglichen Anmeldung, Formularschutz, Sprache und wesentliche Funktionen. Präferenz-Cookies speichern etwa Sprache oder Darstellung.", legalCookiesProvidersTitle: "Externe Anbieter", legalCookiesProvidersBody: "Checkout und Dienste können Cookies oder SDKs von Mercado Pago, Hosting, Speicher-, Sicherheits- oder Analyseanbietern verwenden.", legalCookiesControlTitle: "Steuerung", legalCookiesControlBody: "Du kannst Cookies im Browser löschen oder blockieren. Werden notwendige Cookies deaktiviert, funktionieren Anmeldung oder Zahlung möglicherweise nicht. Wir verkaufen keine personenbezogenen Daten über Cookies.", legalCookiesChangesTitle: "Änderungen", legalCookiesChangesBody: "Bei Änderungen der Technologien aktualisieren wir diese Richtlinie und veröffentlichen die aktuelle Version hier.", legalRefundsIntro: "Diese Informationen erklären Preise, Stornierungen und Widerrufe, ohne zwingende gesetzliche Rechte einzuschränken.", legalRefundsInfoTitle: "Informationen vor dem Vertrag", legalRefundsInfoBody: "Vor der Bestätigung zeigen wir Produkt oder Dienstleistung, Produzent, Preis, Währung, Zahlungsarten, Format, Grenzen, Lieferung und relevante Bedingungen. Lizenz und Vertrag sollten mit der Kaufbestätigung aufbewahrt werden.", legalRefundsWithdrawalTitle: "Widerrufsrecht", legalRefundsWithdrawalBody: "Wenn argentinisches Recht gilt, können Verbraucher das gesetzliche Widerrufsrecht innerhalb der Frist für Fernabsatzverträge ausüben. Der Zugang muss einfach, kostenlos und ohne Registrierung möglich sein.", legalRefundsDigitalTitle: "Digitale Inhalte, Dienste und Abos", legalRefundsDigitalBody: "Lizenzen, Downloads, individuelle Dienste und Abos können unterschiedlichen Regeln unterliegen. Für einen Beginn vor Ablauf der gesetzlichen Frist können wir eine ausdrückliche Zustimmung verlangen.", legalRefundsRequestTitle: "Anfrage", legalRefundsRequestBody: "Schreibe mit E-Mail, Bestellnummer, Produkt und Grund an den Rechtskontakt. Sende keine vollständigen Kartendaten. Wir erfassen die Anfrage und nennen den nächsten Schritt.", legalContentIntro: "Musik und kreative Materialien erfordern klare Genehmigungen. Diese Richtlinie gilt für Beats, Sound-Kits, Dienste, Cover, Texte, Samples und andere veröffentlichte Materialien.", legalContentRightsTitle: "Zusicherungen beim Upload", legalContentRightsBody: "Mit dem Upload versicherst du, die erforderlichen Rechte zu besitzen und dass Veröffentlichung, Preview und Lizenz keine Urheber-, Interpreten-, Publishing-, Marken-, Persönlichkeits-, Datenschutz- oder Vertragsrechte verletzen.", legalContentLicenseTitle: "Technische Nutzungserlaubnis", legalContentLicenseBody: "Du gewährst eine nicht-exklusive, weltweite und auf die Veröffentlichungsdauer beschränkte Lizenz zum Hosten, für Previews, Konvertierung, Anzeige, Store-Werbung und Abwicklung von Käufen. Eigentum an deiner Musik erwerben wir nicht.", legalContentProhibitedTitle: "Meldung und Entfernung", legalContentProhibitedBody: "Melde Verstöße mit URL, Werk, Begründung und deinen Daten an den Rechtskontakt. Wir können blockieren, entfernen, Nachweise verlangen oder Nutzer informieren.", legalContentResponsibilityTitle: "Verantwortung", legalContentResponsibilityBody: "Produzenten sind für Lizenzen, Credits, Genehmigungen und Lieferungen verantwortlich. Käufer müssen die Lizenz einhalten und Komposition, Publishing, Splits, Registrierungen und weitere Genehmigungen verwalten.",
});
Object.assign(translations.fr, {
  legalNotice: "Informations juridiques", legalBack: "Retour à Mundo Sonoro", legalUpdated: "En vigueur depuis le {date}", legalEffectiveDate: "2 décembre 2026", legalTermsTitle: "Conditions d'utilisation", legalPrivacyTitle: "Politique de confidentialité", legalCookiesTitle: "Politique relative aux cookies", legalRefundsTitle: "Modifications, annulations et rétractation", legalContentTitle: "Contenu et droits d'auteur", legalContactTitle: "Contact juridique", legalContactBody: "Pour toute question, demande de droits ou réclamation, écrivez au canal juridique de {entity}. L'identité légale, l'identifiant fiscal et l'adresse du titulaire doivent être complétés dans les paramètres de production avant le lancement.", legalTermsIntro: "Ces Conditions régissent l'accès à Mundo Sonoro et son utilisation, une marketplace où les producteurs proposent des beats, licences, sound kits et services. En créant un compte, en naviguant connecté ou en achetant, vous acceptez ces règles.", legalTermsScopeTitle: "Champ et rôle de la plateforme", legalTermsScopeBody: "Mundo Sonoro fournit la technologie, le catalogue, le paiement et des outils de gestion. Sauf indication contraire, chaque producteur propose ses contenus, définit ses licences et assume ses obligations commerciales. La plateforme ne transfère pas automatiquement la propriété d'une composition, d'un master, du publishing ou d'un sample.", legalTermsAccountTitle: "Compte, âge et sécurité", legalTermsAccountBody: "Vous devez fournir des informations exactes, protéger votre mot de passe et signaler tout usage non autorisé. Vous ne pouvez pas créer un compte pour autrui, contourner une suspension ou utiliser la plateforme sans capacité juridique. Les mineurs doivent obtenir l'autorisation de leur représentant lorsque la loi l'exige.", legalTermsMarketplaceTitle: "Achats, licences et contrats", legalTermsMarketplaceBody: "Avant le paiement, le prix, la devise, le format, les limites et les conditions de licence sont affichés. La licence concernée définit l'utilisation autorisée et ses versions sont conservées comme preuve de la transaction. Acheter un beat n'achète pas automatiquement la composition ni les droits non accordés.", legalTermsConductTitle: "Conduite, suspension et responsabilité", legalTermsConductBody: "Il est interdit de violer des droits, de publier du matériel non autorisé, d'utiliser des samples non libérés, de frauder, harceler, manipuler les statistiques ou attaquer la sécurité. Nous pouvons retirer du contenu, limiter des fonctions ou fermer un compte en cas de violation, fraude, risque juridique ou demande d'une autorité.", legalPrivacyIntro: "Cette Politique explique quelles données nous traitons lorsque vous visitez Mundo Sonoro, créez un compte, achetez, vendez ou échangez avec des producteurs. Elle s'applique avec les Conditions d'utilisation.", legalPrivacyDataTitle: "Données collectées", legalPrivacyDataBody: "Nous pouvons collecter nom affiché, email, identifiants protégés, préférences musicales, données de compte, activité, IP, navigateur, événements de sécurité, données d'achat et informations envoyées lors de la publication ou d'un contact. Les données complètes de paiement sont traitées par le prestataire.", legalPrivacyUseTitle: "Utilisation et partage", legalPrivacyUseBody: "Nous utilisons les données pour les comptes, la marketplace, les paiements, les livraisons, les contrats, la prévention de la fraude, les réclamations, les obligations légales et l'amélioration. Nous les partageons seulement avec les prestataires nécessaires ou les autorités.", legalPrivacyRightsTitle: "Sécurité, conservation et droits", legalPrivacyRightsBody: "Nous appliquons des contrôles raisonnables, sans qu'aucun système soit infaillible. Nous conservons les données tant qu'un compte, une transaction, une obligation ou un besoin de défense existe. Vous pouvez demander accès, correction, mise à jour, suppression, opposition ou des informations sur le traitement.", legalPrivacyContactTitle: "Transferts et contact", legalPrivacyContactBody: "Certains prestataires peuvent traiter des données dans d'autres pays. Nous appliquerons les garanties requises lorsque nécessaire. Pour la confidentialité, vos droits ou la sécurité, utilisez l'email juridique publié ici.", legalCookiesIntro: "Nous utilisons des cookies et technologies similaires pour maintenir les sessions, mémoriser les préférences et comprendre le fonctionnement de base de la plateforme.", legalCookiesTypesTitle: "Cookies nécessaires et de préférence", legalCookiesTypesBody: "Les cookies nécessaires permettent la connexion, la protection des formulaires, la langue et les fonctions essentielles. Les cookies de préférence mémorisent la langue ou l'apparence.", legalCookiesProvidersTitle: "Prestataires externes", legalCookiesProvidersBody: "Le paiement et certains services peuvent utiliser des cookies ou SDK de Mercado Pago, d'hébergement, de stockage, de sécurité ou d'analyse, selon leurs politiques.", legalCookiesControlTitle: "Contrôle", legalCookiesControlBody: "Vous pouvez supprimer ou bloquer les cookies dans votre navigateur. Si vous désactivez les cookies nécessaires, la connexion ou le paiement peuvent ne plus fonctionner. Nous ne vendons pas vos données personnelles via les cookies.", legalCookiesChangesTitle: "Modifications", legalCookiesChangesBody: "Nous mettrons à jour cette politique lorsque les technologies changent et publierons la version en vigueur ici.", legalRefundsIntro: "Ces informations expliquent les prix, annulations et demandes de rétractation sans limiter les droits obligatoires.", legalRefundsInfoTitle: "Informations avant contrat", legalRefundsInfoBody: "Avant la confirmation, nous affichons le produit ou service, le producteur, le prix, la devise, le paiement, le format, les limites, la livraison et les conditions. La licence et le contrat généré doivent être conservés.", legalRefundsWithdrawalTitle: "Droit de rétractation", legalRefundsWithdrawalBody: "Lorsque le droit argentin s'applique, le consommateur peut exercer le droit légal de rétractation dans le délai prévu pour les achats ou contrats à distance. L'accès doit être simple, gratuit et sans inscription.", legalRefundsDigitalTitle: "Contenu numérique, services et abonnements", legalRefundsDigitalBody: "Les licences, téléchargements, services personnalisés et abonnements peuvent avoir des règles différentes. Pour commencer avant la fin du délai légal, nous pouvons demander un accord exprès.", legalRefundsRequestTitle: "Demande", legalRefundsRequestBody: "Écrivez au contact juridique avec votre email, numéro de commande, produit et motif. N'envoyez pas les données complètes de votre carte. Nous enregistrerons la demande et indiquerons la prochaine étape.", legalContentIntro: "La musique et les créations nécessitent des autorisations claires. Cette politique s'applique aux beats, sound kits, services, pochettes, textes, samples et autres éléments publiés.", legalContentRightsTitle: "Garanties de l'auteur de la publication", legalContentRightsBody: "En publiant, vous déclarez posséder les autorisations nécessaires et ne pas porter atteinte aux droits d'auteur, interprètes, publishing, marques, image, vie privée ou contrats. Ne publiez pas de samples, loops ou collaborations sans vérifier licences et splits.", legalContentLicenseTitle: "Autorisation technique", legalContentLicenseBody: "Vous nous accordez une licence non exclusive, mondiale et limitée à la durée de publication pour héberger, lire les previews, convertir, afficher, promouvoir votre boutique et exécuter les opérations demandées. Nous n'acquérons pas la propriété de votre musique.", legalContentProhibitedTitle: "Signalement et retrait", legalContentProhibitedBody: "Signalez une infraction au contact juridique avec l'URL, l'œuvre, l'explication et vos coordonnées. Nous pouvons bloquer, retirer, demander des justificatifs ou informer l'utilisateur.", legalContentResponsibilityTitle: "Responsabilité", legalContentResponsibilityBody: "Les producteurs répondent des licences, crédits, autorisations et livraisons. Les acheteurs doivent respecter la licence et gérer composition, publishing, splits, enregistrements et autorisations supplémentaires.",
});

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

Object.assign(translations.es, { reply: "Responder", replyTo: "Responder al comentario", replyPlaceholder: "Escribí una respuesta…", publishReply: "Publicar respuesta", likeComment: "Me gusta este comentario", unlikeComment: "Quitar me gusta", commentLikeError: "No pudimos actualizar el me gusta." });
Object.assign(translations.en, { reply: "Reply", replyTo: "Reply to comment", replyPlaceholder: "Write a reply…", publishReply: "Publish reply", likeComment: "Like this comment", unlikeComment: "Unlike this comment", commentLikeError: "We could not update the like." });
Object.assign(translations.pt, { reply: "Responder", replyTo: "Responder ao comentário", replyPlaceholder: "Escreva uma resposta…", publishReply: "Publicar resposta", likeComment: "Curtir este comentário", unlikeComment: "Remover curtida", commentLikeError: "Não foi possível atualizar a curtida." });
Object.assign(translations.it, { reply: "Rispondi", replyTo: "Rispondi al commento", replyPlaceholder: "Scrivi una risposta…", publishReply: "Pubblica risposta", likeComment: "Mi piace questo commento", unlikeComment: "Rimuovi mi piace", commentLikeError: "Non è stato possibile aggiornare il mi piace." });
Object.assign(translations.de, { reply: "Antworten", replyTo: "Auf Kommentar antworten", replyPlaceholder: "Antwort schreiben…", publishReply: "Antwort veröffentlichen", likeComment: "Kommentar gefällt mir", unlikeComment: "Gefällt mir nicht mehr", commentLikeError: "Like konnte nicht aktualisiert werden." });
Object.assign(translations.fr, { reply: "Répondre", replyTo: "Répondre au commentaire", replyPlaceholder: "Écrire une réponse…", publishReply: "Publier la réponse", likeComment: "J’aime ce commentaire", unlikeComment: "Retirer le j’aime", commentLikeError: "Impossible de mettre à jour le j’aime." });

Object.assign(translations.es, {
  navTestimonials: "Historias",
  testimonialsKicker: "Opiniones de la comunidad",
  testimonialsTitle: "Experiencias reales en Mundo Sonoro.",
  testimonialsDescription: "Lo que productores y artistas comparten sobre su experiencia en la plataforma.",
  recommendationRating: "Calificación: {rating} de 5 estrellas",
  testimonialRating: "Cinco estrellas sobre cinco",
  previousTestimonial: "Comentario anterior",
  nextTestimonial: "Comentario siguiente",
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
  testimonialQuote1: "Mi catálogo quedó claro y listo para vender.",
  testimonialQuote2: "Cada beat tiene su propio lugar.",
  testimonialQuote3: "Ahora compartir mi sonido es mucho más simple.",
  testimonialQuote4: "Todo mi catálogo vive en un solo lugar.",
  testimonialQuote5: "Encontré el beat justo para mi idea.",
  testimonialQuote6: "Las licencias se entienden de verdad.",
  testimonialQuote7: "Guardo favoritos y vuelvo cuando quiero.",
  testimonialQuote8: "Comparé productores sin perderme.",
});
Object.assign(translations.en, {
  navTestimonials: "Stories",
  testimonialsKicker: "Community recommendations",
  testimonialsTitle: "Real experiences on Mundo Sonoro.",
  testimonialsDescription: "What producers and artists share about their experience on the platform.",
  recommendationRating: "Rating: {rating} out of 5 stars",
  testimonialRating: "Five out of five stars",
  previousTestimonial: "Previous testimonial",
  nextTestimonial: "Next testimonial",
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
  testimonialQuote1: "My catalog is clear and ready to sell.",
  testimonialQuote2: "Every beat has its own space.",
  testimonialQuote3: "Sharing my sound is much simpler now.",
  testimonialQuote4: "My whole catalog lives in one place.",
  testimonialQuote5: "I found the right beat for my idea.",
  testimonialQuote6: "The licenses finally make sense.",
  testimonialQuote7: "I save favorites and come back anytime.",
  testimonialQuote8: "I compared producers without getting lost.",
});
Object.assign(translations.pt, {
  navTestimonials: "Histórias",
  testimonialsKicker: "Opiniões da comunidade",
  testimonialsTitle: "Experiências reais no Mundo Sonoro.",
  testimonialsDescription: "O que produtores e artistas compartilham sobre sua experiência na plataforma.",
  recommendationRating: "Avaliação: {rating} de 5 estrelas",
  testimonialRating: "Cinco estrelas de cinco",
  previousTestimonial: "Depoimento anterior",
  nextTestimonial: "Próximo depoimento",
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
  testimonialQuote1: "Meu catálogo ficou claro e pronto para vender.",
  testimonialQuote2: "Cada beat tem seu próprio espaço.",
  testimonialQuote3: "Compartilhar meu som ficou muito mais simples.",
  testimonialQuote4: "Todo meu catálogo está em um só lugar.",
  testimonialQuote5: "Encontrei o beat certo para minha ideia.",
  testimonialQuote6: "As licenças finalmente fazem sentido.",
  testimonialQuote7: "Salvo favoritos e volto quando quiser.",
  testimonialQuote8: "Comparei produtores sem me perder.",
});
Object.assign(translations.it, {
  navTestimonials: "Storie",
  testimonialsKicker: "Opinioni della community",
  testimonialsTitle: "Esperienze reali su Mundo Sonoro.",
  testimonialsDescription: "Cosa raccontano produttori e artisti della loro esperienza sulla piattaforma.",
  recommendationRating: "Valutazione: {rating} su 5 stelle",
  testimonialRating: "Cinque stelle su cinque",
  previousTestimonial: "Testimonianza precedente",
  nextTestimonial: "Testimonianza successiva",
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
  testimonialQuote1: "Il mio catalogo è chiaro e pronto per vendere.",
  testimonialQuote2: "Ogni beat ha il suo spazio.",
  testimonialQuote3: "Condividere il mio suono è molto più semplice.",
  testimonialQuote4: "Tutto il catalogo è in un unico posto.",
  testimonialQuote5: "Ho trovato il beat giusto per la mia idea.",
  testimonialQuote6: "Le licenze finalmente sono chiare.",
  testimonialQuote7: "Salvo i preferiti e torno quando voglio.",
  testimonialQuote8: "Ho confrontato i produttori senza perdermi.",
});
Object.assign(translations.de, {
  navTestimonials: "Geschichten",
  testimonialsKicker: "Stimmen aus der Community",
  testimonialsTitle: "Echte Erfahrungen mit Mundo Sonoro.",
  testimonialsDescription: "Was Produzenten und Künstler über ihre Erfahrungen auf der Plattform erzählen.",
  recommendationRating: "Bewertung: {rating} von 5 Sternen",
  testimonialRating: "Fünf von fünf Sternen",
  previousTestimonial: "Vorheriges Beispiel",
  nextTestimonial: "Nächstes Beispiel",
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
  testimonialQuote1: "Mein Katalog ist klar und bereit zum Verkaufen.",
  testimonialQuote2: "Jeder Beat hat seinen eigenen Platz.",
  testimonialQuote3: "Meinen Sound zu teilen ist jetzt viel einfacher.",
  testimonialQuote4: "Mein ganzer Katalog ist an einem Ort.",
  testimonialQuote5: "Ich habe den richtigen Beat für meine Idee gefunden.",
  testimonialQuote6: "Die Lizenzen sind endlich verständlich.",
  testimonialQuote7: "Ich speichere Favoriten und komme jederzeit zurück.",
  testimonialQuote8: "Ich verglich Produzenten ohne den Überblick zu verlieren.",
});
Object.assign(translations.fr, {
  navTestimonials: "Histoires",
  testimonialsKicker: "Avis de la communauté",
  testimonialsTitle: "Des expériences réelles sur Mundo Sonoro.",
  testimonialsDescription: "Ce que les producteurs et les artistes partagent sur leur expérience de la plateforme.",
  recommendationRating: "Note : {rating} sur 5 étoiles",
  testimonialRating: "Cinq étoiles sur cinq",
  previousTestimonial: "Témoignage précédent",
  nextTestimonial: "Témoignage suivant",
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
  testimonialQuote1: "Mon catalogue est clair et prêt à vendre.",
  testimonialQuote2: "Chaque beat a son propre espace.",
  testimonialQuote3: "Partager mon son est beaucoup plus simple.",
  testimonialQuote4: "Tout mon catalogue est au même endroit.",
  testimonialQuote5: "J’ai trouvé le beat idéal pour mon idée.",
  testimonialQuote6: "Les licences sont enfin claires.",
  testimonialQuote7: "Je sauvegarde mes favoris et reviens quand je veux.",
  testimonialQuote8: "J’ai comparé les producteurs sans me perdre.",
});

Object.assign(translations.es, {
  catalogLoadError: "No pudimos cargar esta sección. Volvé a cargar la página para reintentar.",
  moreBeats: "Mostrar más beats",
  trialSummary: "Probá tu idea, publicá hasta 10 beats y armá tu tienda pública antes de activar el plan mensual.",
  trialBeatLimit: "Hasta 10 beats",
  publicProducerPage: "Página pública de productor",
  analyticsCatalog: "Analytics y catálogo",
  monthlySummary: "Para productores que quieren subir beats sin límite y seguir creciendo con sus analíticas.",
  proPlanName: "Plan Pro",
  yourWebsite: "Tu web",
  proSummary: "Todo lo del plan mensual y una landing propia en tu subdominio de Mundo Sonoro.",
  proDomain: "Subdominio propio en Mundo Sonoro",
  proIdentity: "Logo, portada, colores y presentación",
  proCatalog: "SEO y catálogo destacado",
  createProWeb: "Crear mi web Pro",
  faqAboutQ: "¿Qué es Mundo Sonoro?",
  faqAboutA: "Un espacio para descubrir beats y para que los productores construyan una tienda propia, publiquen su catálogo y vendan licencias.",
  faqProducerQ: "¿Necesito ser productor para usarlo?",
  faqProducerA: "No. Podés venir a buscar tu próximo sonido como artista, o abrir una tienda si producís música.",
  faqDomainQ: "¿Qué dirección tiene mi web Pro?",
  faqDomainA: "Tu web tiene un subdominio propio en Mundo Sonoro.",
  playlistLoadError: "No pudimos cargar tus playlists.",
  playlistSignIn: "Iniciá sesión para crear y guardar playlists.",
  playlistSaved: "Playlist guardada en tu cuenta.",
  playlistSaveError: "No se pudo guardar la playlist. Probá de nuevo.",
  playlistDuplicate: "Ese beat ya está en la playlist.",
  playlistAdded: "Beat agregado a la playlist.",
  playlistAddError: "No se pudo agregar el beat. Probá de nuevo.",
  playlistRemoveError: "No se pudo quitar el beat.",
  playlistReorderError: "No se pudo reordenar la playlist.",
  playlistAccountRequired: "Creá una cuenta para publicar y compartir esta playlist.",
  playlistShareError: "No se pudo publicar la playlist. Iniciá sesión para compartirla.",
  playlistCopied: "Link de playlist copiado.",
});

Object.assign(translations.en, {
  catalogLoadError: "This section could not be loaded. Reload the page to try again.",
  moreBeats: "Show more beats",
  trialSummary: "Try out your idea, publish up to 10 beats and set up your public store before starting the monthly plan.",
  trialBeatLimit: "Up to 10 beats",
  publicProducerPage: "Public producer page",
  analyticsCatalog: "Analytics and catalog",
  monthlySummary: "Upload unlimited beats and track your growth with analytics.",
  proPlanName: "Pro plan",
  yourWebsite: "Your website",
  proSummary: "Everything in the monthly plan plus your own landing page on a Mundo Sonoro subdomain.",
  proDomain: "Your own Mundo Sonoro subdomain",
  proIdentity: "Logo, cover, colors and introduction",
  proCatalog: "SEO and featured catalog",
  createProWeb: "Create my Pro website",
  faqAboutQ: "What is Mundo Sonoro?",
  faqAboutA: "A place to discover beats where producers can build a store, publish their catalog and sell licenses.",
  faqProducerQ: "Do I have to be a producer?",
  faqProducerA: "No. Discover your next sound as an artist or open a store if you produce music.",
  faqDomainQ: "What address does my Pro website use?",
  faqDomainA: "Your website has its own Mundo Sonoro subdomain.",
  playlistLoadError: "We couldn’t load your playlists.",
  playlistSignIn: "Sign in to create and save playlists.",
  playlistSaved: "Playlist saved to your account.",
  playlistSaveError: "Couldn’t save the playlist. Try again.",
  playlistDuplicate: "That beat is already in the playlist.",
  playlistAdded: "Beat added to the playlist.",
  playlistAddError: "Couldn’t add the beat. Try again.",
  playlistRemoveError: "Couldn’t remove the beat.",
  playlistReorderError: "Couldn’t reorder the playlist.",
  playlistAccountRequired: "Create an account to publish and share this playlist.",
  playlistShareError: "Couldn’t publish the playlist. Sign in to share it.",
  playlistCopied: "Playlist link copied.",
});

Object.assign(translations.pt, {
  catalogLoadError: "Não foi possível carregar esta seção. Recarregue a página para tentar novamente.",
  moreBeats: "Mostrar mais beats",
  trialSummary: "Teste sua ideia, publique até 10 beats e monte sua loja pública antes de ativar o plano mensal.",
  trialBeatLimit: "Até 10 beats",
  publicProducerPage: "Página pública de produtor",
  analyticsCatalog: "Estatísticas e catálogo",
  monthlySummary: "Publique beats sem limite e acompanhe seu crescimento com estatísticas.",
  proPlanName: "Plano Pro",
  yourWebsite: "Seu site",
  proSummary: "Tudo do plano mensal e uma página própria em um subdomínio do Mundo Sonoro.",
  proDomain: "Subdomínio próprio no Mundo Sonoro",
  proIdentity: "Logo, capa, cores e apresentação",
  proCatalog: "SEO e catálogo em destaque",
  createProWeb: "Criar meu site Pro",
  faqAboutQ: "O que é o Mundo Sonoro?",
  faqAboutA: "Um espaço para descobrir beats onde produtores podem criar uma loja, publicar seu catálogo e vender licenças.",
  faqProducerQ: "Preciso ser produtor para usar?",
  faqProducerA: "Não. Encontre seu próximo som como artista ou abra uma loja se você produz música.",
  faqDomainQ: "Qual é o endereço do meu site Pro?",
  faqDomainA: "Seu site tem um subdomínio próprio no Mundo Sonoro.",
  playlistLoadError: "Não foi possível carregar suas playlists.",
  playlistSignIn: "Entre para criar e salvar playlists.",
  playlistSaved: "Playlist salva na sua conta.",
  playlistSaveError: "Não foi possível salvar a playlist. Tente novamente.",
  playlistDuplicate: "Esse beat já está na playlist.",
  playlistAdded: "Beat adicionado à playlist.",
  playlistAddError: "Não foi possível adicionar o beat. Tente novamente.",
  playlistRemoveError: "Não foi possível remover o beat.",
  playlistReorderError: "Não foi possível reordenar a playlist.",
  playlistAccountRequired: "Crie uma conta para publicar e compartilhar esta playlist.",
  playlistShareError: "Não foi possível publicar a playlist. Entre para compartilhar.",
  playlistCopied: "Link da playlist copiado.",
});

Object.assign(translations.it, {
  catalogLoadError: "Impossibile caricare questa sezione. Ricarica la pagina per riprovare.",
  moreBeats: "Mostra altri beat",
  trialSummary: "Prova la tua idea, pubblica fino a 10 beat e crea il tuo negozio pubblico prima di attivare il piano mensile.",
  trialBeatLimit: "Fino a 10 beat",
  publicProducerPage: "Pagina pubblica del produttore",
  analyticsCatalog: "Statistiche e catalogo",
  monthlySummary: "Carica beat senza limiti e monitora la tua crescita con le statistiche.",
  proPlanName: "Piano Pro",
  yourWebsite: "Il tuo sito",
  proSummary: "Tutto il piano mensile e una pagina sul tuo sottodominio Mundo Sonoro.",
  proDomain: "Sottodominio personale su Mundo Sonoro",
  proIdentity: "Logo, copertina, colori e presentazione",
  proCatalog: "SEO e catalogo in evidenza",
  createProWeb: "Crea il mio sito Pro",
  faqAboutQ: "Cos’è Mundo Sonoro?",
  faqAboutA: "Uno spazio per scoprire beat dove i produttori possono creare un negozio, pubblicare il catalogo e vendere licenze.",
  faqProducerQ: "Devo essere un produttore per usarlo?",
  faqProducerA: "No. Puoi cercare il tuo prossimo suono come artista o aprire un negozio se produci musica.",
  faqDomainQ: "Qual è l’indirizzo del mio sito Pro?",
  faqDomainA: "Il tuo sito ha un sottodominio personale su Mundo Sonoro.",
  playlistLoadError: "Impossibile caricare le tue playlist.",
  playlistSignIn: "Accedi per creare e salvare playlist.",
  playlistSaved: "Playlist salvata nel tuo account.",
  playlistSaveError: "Impossibile salvare la playlist. Riprova.",
  playlistDuplicate: "Questo beat è già nella playlist.",
  playlistAdded: "Beat aggiunto alla playlist.",
  playlistAddError: "Impossibile aggiungere il beat. Riprova.",
  playlistRemoveError: "Impossibile rimuovere il beat.",
  playlistReorderError: "Impossibile riordinare la playlist.",
  playlistAccountRequired: "Crea un account per pubblicare e condividere questa playlist.",
  playlistShareError: "Impossibile pubblicare la playlist. Accedi per condividerla.",
  playlistCopied: "Link della playlist copiato.",
});

Object.assign(translations.de, {
  catalogLoadError: "Dieser Bereich konnte nicht geladen werden. Lade die Seite erneut.",
  moreBeats: "Mehr Beats anzeigen",
  trialSummary: "Teste deine Idee, veröffentliche bis zu 10 Beats und richte deinen Shop vor dem Monatsabo ein.",
  trialBeatLimit: "Bis zu 10 Beats",
  publicProducerPage: "Öffentliche Produzentenseite",
  analyticsCatalog: "Statistiken und Katalog",
  monthlySummary: "Lade unbegrenzt Beats hoch und verfolge deine Entwicklung mit Statistiken.",
  proPlanName: "Pro-Tarif",
  yourWebsite: "Deine Website",
  proSummary: "Alle Leistungen des Monatsabos und eine eigene Seite auf deiner Mundo-Sonoro-Subdomain.",
  proDomain: "Eigene Subdomain bei Mundo Sonoro",
  proIdentity: "Logo, Titelbild, Farben und Vorstellung",
  proCatalog: "SEO und hervorgehobener Katalog",
  createProWeb: "Meine Pro-Website erstellen",
  faqAboutQ: "Was ist Mundo Sonoro?",
  faqAboutA: "Hier kannst du Beats entdecken. Produzenten können einen Shop einrichten, ihren Katalog veröffentlichen und Lizenzen verkaufen.",
  faqProducerQ: "Muss ich selbst Musik produzieren?",
  faqProducerA: "Nein. Entdecke als Künstler deinen nächsten Sound oder eröffne einen Shop, wenn du Musik produzierst.",
  faqDomainQ: "Welche Adresse hat meine Pro-Website?",
  faqDomainA: "Deine Website hat eine eigene Subdomain bei Mundo Sonoro.",
  playlistLoadError: "Deine Playlists konnten nicht geladen werden.",
  playlistSignIn: "Melde dich an, um Playlists zu erstellen und zu speichern.",
  playlistSaved: "Playlist in deinem Konto gespeichert.",
  playlistSaveError: "Playlist konnte nicht gespeichert werden. Versuche es erneut.",
  playlistDuplicate: "Dieser Beat ist bereits in der Playlist.",
  playlistAdded: "Beat zur Playlist hinzugefügt.",
  playlistAddError: "Beat konnte nicht hinzugefügt werden. Versuche es erneut.",
  playlistRemoveError: "Beat konnte nicht entfernt werden.",
  playlistReorderError: "Playlist konnte nicht neu geordnet werden.",
  playlistAccountRequired: "Erstelle ein Konto, um diese Playlist zu veröffentlichen und zu teilen.",
  playlistShareError: "Playlist konnte nicht veröffentlicht werden. Melde dich zum Teilen an.",
  playlistCopied: "Playlist-Link kopiert.",
});

Object.assign(translations.fr, {
  catalogLoadError: "Impossible de charger cette section. Rechargez la page pour réessayer.",
  moreBeats: "Afficher plus de beats",
  trialSummary: "Testez votre idée, publiez jusqu’à 10 beats et créez votre boutique avant de passer à l’abonnement mensuel.",
  trialBeatLimit: "Jusqu’à 10 beats",
  publicProducerPage: "Page publique de production",
  analyticsCatalog: "Statistiques et catalogue",
  monthlySummary: "Publiez des beats sans limite et suivez votre progression grâce aux statistiques.",
  proPlanName: "Offre Pro",
  yourWebsite: "Votre site",
  proSummary: "Tout l’abonnement mensuel et une page sur votre sous-domaine Mundo Sonoro.",
  proDomain: "Votre sous-domaine Mundo Sonoro",
  proIdentity: "Logo, couverture, couleurs et présentation",
  proCatalog: "Référencement et catalogue à la une",
  createProWeb: "Créer mon site Pro",
  faqAboutQ: "Qu’est-ce que Mundo Sonoro ?",
  faqAboutA: "Un espace pour découvrir des beats où les producteurs peuvent créer une boutique, publier leur catalogue et vendre des licences.",
  faqProducerQ: "Faut-il être producteur pour l’utiliser ?",
  faqProducerA: "Non. Trouvez votre prochain son en tant qu’artiste ou ouvrez une boutique si vous produisez de la musique.",
  faqDomainQ: "Quelle est l’adresse de mon site Pro ?",
  faqDomainA: "Votre site dispose de son propre sous-domaine Mundo Sonoro.",
  playlistLoadError: "Impossible de charger vos playlists.",
  playlistSignIn: "Connectez-vous pour créer et enregistrer des playlists.",
  playlistSaved: "Playlist enregistrée dans votre compte.",
  playlistSaveError: "Impossible d’enregistrer la playlist. Réessayez.",
  playlistDuplicate: "Ce beat est déjà dans la playlist.",
  playlistAdded: "Beat ajouté à la playlist.",
  playlistAddError: "Impossible d’ajouter le beat. Réessayez.",
  playlistRemoveError: "Impossible de retirer le beat.",
  playlistReorderError: "Impossible de réorganiser la playlist.",
  playlistAccountRequired: "Créez un compte pour publier et partager cette playlist.",
  playlistShareError: "Impossible de publier la playlist. Connectez-vous pour la partager.",
  playlistCopied: "Lien de la playlist copié.",
});
Object.assign(translations.es, {
  publicPlaylists: "Playlists públicas",
  publicPlaylistDefaultDescription: "Una selección de beats para escuchar y descubrir.",
  copyPlaylist: "Copiar playlist",
  playlistCopying: "Copiando…",
  playlistCopySignIn: "Iniciá sesión para copiar esta playlist a tu cuenta.",
  playlistCopySuccess: "Playlist copiada a tu cuenta.",
  playlistCopyError: "No se pudo copiar la playlist. Probá de nuevo.",
  playlistCopySuffix: "copia",
});
Object.assign(translations.en, {
  publicPlaylists: "Public playlists",
  publicPlaylistDefaultDescription: "A selection of beats to listen to and discover.",
  copyPlaylist: "Copy playlist",
  playlistCopying: "Copying…",
  playlistCopySignIn: "Sign in to copy this playlist to your account.",
  playlistCopySuccess: "Playlist copied to your account.",
  playlistCopyError: "Couldn’t copy the playlist. Try again.",
  playlistCopySuffix: "copy",
});
Object.assign(translations.pt, {
  publicPlaylists: "Playlists públicas",
  publicPlaylistDefaultDescription: "Uma seleção de beats para ouvir e descobrir.",
  copyPlaylist: "Copiar playlist",
  playlistCopying: "Copiando…",
  playlistCopySignIn: "Entre para copiar esta playlist para sua conta.",
  playlistCopySuccess: "Playlist copiada para sua conta.",
  playlistCopyError: "Não foi possível copiar a playlist. Tente novamente.",
  playlistCopySuffix: "cópia",
});
Object.assign(translations.it, {
  publicPlaylists: "Playlist pubbliche",
  publicPlaylistDefaultDescription: "Una selezione di beat da ascoltare e scoprire.",
  copyPlaylist: "Copia playlist",
  playlistCopying: "Copia in corso…",
  playlistCopySignIn: "Accedi per copiare questa playlist nel tuo account.",
  playlistCopySuccess: "Playlist copiata nel tuo account.",
  playlistCopyError: "Impossibile copiare la playlist. Riprova.",
  playlistCopySuffix: "copia",
});
Object.assign(translations.de, {
  publicPlaylists: "Öffentliche Playlists",
  publicPlaylistDefaultDescription: "Eine Auswahl an Beats zum Anhören und Entdecken.",
  copyPlaylist: "Playlist kopieren",
  playlistCopying: "Wird kopiert…",
  playlistCopySignIn: "Melde dich an, um diese Playlist in dein Konto zu kopieren.",
  playlistCopySuccess: "Playlist in dein Konto kopiert.",
  playlistCopyError: "Playlist konnte nicht kopiert werden. Versuche es erneut.",
  playlistCopySuffix: "Kopie",
});
Object.assign(translations.fr, {
  publicPlaylists: "Playlists publiques",
  publicPlaylistDefaultDescription: "Une sélection de beats à écouter et à découvrir.",
  copyPlaylist: "Copier la playlist",
  playlistCopying: "Copie en cours…",
  playlistCopySignIn: "Connectez-vous pour copier cette playlist dans votre compte.",
  playlistCopySuccess: "Playlist copiée dans votre compte.",
  playlistCopyError: "Impossible de copier la playlist. Réessayez.",
  playlistCopySuffix: "copie",
});

Object.assign(translations.es, {
  producerStoreIntro: "Escuchá la selección de {name} y elegí cómo querés licenciar cada sonido.",
  producerBeatsEmpty: "Este productor todavía no publicó beats.",
  producerBeatsEmptyHint: "Volvé pronto para descubrir nuevos sonidos.",
  availableLicenseSingular: "licencia disponible",
  availableLicensesPlural: "licencias disponibles",
  likes: "me gusta",
  offerSendError: "No se pudo enviar la oferta.", offerSentToProducer: "Oferta enviada al productor.", makeOfferFor: "Oferta para", privateNegotiation: "Negociación privada", makeAnOffer: "Hacer una oferta", negotiate: "Negociar", checkingSession: "Verificando sesión…", loginRequired: "Necesitás iniciar sesión", offerAccountHint: "Las ofertas y conversaciones quedan asociadas a tu cuenta.", offerSent: "Oferta enviada", offerConversationBackofficeHint: "Podés seguir la conversación desde el módulo Ofertas del backoffice.", viewNegotiation: "Ver negociación", publishedPrice: "Precio publicado", yourOfferArs: "Tu oferta en ARS", messageLabel: "Mensaje", optional: "(opcional)", offerMessagePlaceholder: "Contale al productor qué necesitás…", expiresAt: "Vence el", optionalMaxDays: "(opcional, máximo 30 días)", sending: "Enviando…", sendOffer: "Enviar oferta",
  instrumental: "Instrumental", add: "Agregar", creditProducer: "Requiere acreditar al productor.",
});
Object.assign(translations.en, {
  producerStoreIntro: "Listen to {name}’s selection and choose how you want to license each sound.",
  producerBeatsEmpty: "This producer has not published any beats yet.",
  producerBeatsEmptyHint: "Come back soon to discover new sounds.",
  availableLicenseSingular: "license available",
  availableLicensesPlural: "licenses available",
  likes: "likes",
  offerSendError: "We could not send the offer.", offerSentToProducer: "Offer sent to the producer.", makeOfferFor: "Offer for", privateNegotiation: "Private negotiation", makeAnOffer: "Make an offer", negotiate: "Negotiate", checkingSession: "Checking session…", loginRequired: "You need to sign in", offerAccountHint: "Offers and conversations are linked to your account.", offerSent: "Offer sent", offerConversationBackofficeHint: "You can continue the conversation in the Offers section of the back office.", viewNegotiation: "View negotiation", publishedPrice: "Listed price", yourOfferArs: "Your offer in ARS", messageLabel: "Message", optional: "(optional)", offerMessagePlaceholder: "Tell the producer what you need…", expiresAt: "Expires on", optionalMaxDays: "(optional, up to 30 days)", sending: "Sending…", sendOffer: "Send offer",
  instrumental: "Instrumental", add: "Add", creditProducer: "Producer credit is required.",
});
Object.assign(translations.pt, {
  producerStoreIntro: "Ouça a seleção de {name} e escolha como quer licenciar cada som.",
  producerBeatsEmpty: "Este produtor ainda não publicou beats.",
  producerBeatsEmptyHint: "Volte em breve para descobrir novos sons.",
  availableLicenseSingular: "licença disponível",
  availableLicensesPlural: "licenças disponíveis",
  likes: "curtidas",
  offerSendError: "Não foi possível enviar a oferta.", offerSentToProducer: "Oferta enviada ao produtor.", makeOfferFor: "Oferta para", privateNegotiation: "Negociação privada", makeAnOffer: "Fazer uma oferta", negotiate: "Negociar", checkingSession: "Verificando sessão…", loginRequired: "Você precisa entrar na sua conta", offerAccountHint: "As ofertas e conversas ficam vinculadas à sua conta.", offerSent: "Oferta enviada", offerConversationBackofficeHint: "Você pode continuar a conversa na seção Ofertas do backoffice.", viewNegotiation: "Ver negociação", publishedPrice: "Preço anunciado", yourOfferArs: "Sua oferta em ARS", messageLabel: "Mensagem", optional: "(opcional)", offerMessagePlaceholder: "Conte ao produtor o que você precisa…", expiresAt: "Vence em", optionalMaxDays: "(opcional, máximo de 30 dias)", sending: "Enviando…", sendOffer: "Enviar oferta",
  instrumental: "Instrumental", add: "Adicionar", creditProducer: "É necessário creditar o produtor.",
});
Object.assign(translations.it, {
  producerStoreIntro: "Ascolta la selezione di {name} e scegli come vuoi concedere in licenza ogni suono.",
  producerBeatsEmpty: "Questo produttore non ha ancora pubblicato beat.",
  producerBeatsEmptyHint: "Torna presto per scoprire nuovi suoni.",
  availableLicenseSingular: "licenza disponibile",
  availableLicensesPlural: "licenze disponibili",
  likes: "mi piace",
  offerSendError: "Impossibile inviare l’offerta.", offerSentToProducer: "Offerta inviata al produttore.", makeOfferFor: "Offerta per", privateNegotiation: "Trattativa privata", makeAnOffer: "Fai un’offerta", negotiate: "Tratta", checkingSession: "Verifica della sessione…", loginRequired: "Devi accedere", offerAccountHint: "Le offerte e le conversazioni sono associate al tuo account.", offerSent: "Offerta inviata", offerConversationBackofficeHint: "Puoi continuare la conversazione nella sezione Offerte del backoffice.", viewNegotiation: "Vedi trattativa", publishedPrice: "Prezzo pubblicato", yourOfferArs: "La tua offerta in ARS", messageLabel: "Messaggio", optional: "(facoltativo)", offerMessagePlaceholder: "Spiega al produttore cosa ti serve…", expiresAt: "Scade il", optionalMaxDays: "(facoltativo, massimo 30 giorni)", sending: "Invio…", sendOffer: "Invia offerta",
  instrumental: "Strumentale", add: "Aggiungi", creditProducer: "È obbligatorio indicare il produttore.",
});
Object.assign(translations.de, {
  producerStoreIntro: "Höre die Auswahl von {name} an und wähle, wie du jeden Sound lizenzieren möchtest.",
  producerBeatsEmpty: "Dieser Produzent hat noch keine Beats veröffentlicht.",
  producerBeatsEmptyHint: "Komm bald wieder und entdecke neue Sounds.",
  availableLicenseSingular: "Lizenz verfügbar",
  availableLicensesPlural: "Lizenzen verfügbar",
  likes: "Likes",
  offerSendError: "Das Angebot konnte nicht gesendet werden.", offerSentToProducer: "Angebot an den Produzenten gesendet.", makeOfferFor: "Angebot für", privateNegotiation: "Private Verhandlung", makeAnOffer: "Angebot machen", negotiate: "Verhandeln", checkingSession: "Sitzung wird geprüft…", loginRequired: "Bitte melde dich an", offerAccountHint: "Angebote und Gespräche sind mit deinem Konto verknüpft.", offerSent: "Angebot gesendet", offerConversationBackofficeHint: "Du kannst das Gespräch im Bereich Angebote des Backoffice fortsetzen.", viewNegotiation: "Verhandlung ansehen", publishedPrice: "Angebotener Preis", yourOfferArs: "Dein Angebot in ARS", messageLabel: "Nachricht", optional: "(optional)", offerMessagePlaceholder: "Sag dem Produzenten, was du brauchst…", expiresAt: "Läuft ab am", optionalMaxDays: "(optional, höchstens 30 Tage)", sending: "Wird gesendet…", sendOffer: "Angebot senden",
  instrumental: "Instrumental", add: "Hinzufügen", creditProducer: "Der Produzent muss genannt werden.",
});
Object.assign(translations.fr, {
  producerStoreIntro: "Écoutez la sélection de {name} et choisissez comment obtenir une licence pour chaque son.",
  producerBeatsEmpty: "Ce producteur n’a pas encore publié de beats.",
  producerBeatsEmptyHint: "Revenez bientôt pour découvrir de nouveaux sons.",
  availableLicenseSingular: "licence disponible",
  availableLicensesPlural: "licences disponibles",
  likes: "mentions J’aime",
  offerSendError: "Impossible d’envoyer l’offre.", offerSentToProducer: "Offre envoyée au producteur.", makeOfferFor: "Offre pour", privateNegotiation: "Négociation privée", makeAnOffer: "Faire une offre", negotiate: "Négocier", checkingSession: "Vérification de la session…", loginRequired: "Vous devez vous connecter", offerAccountHint: "Les offres et les conversations sont associées à votre compte.", offerSent: "Offre envoyée", offerConversationBackofficeHint: "Vous pouvez poursuivre la conversation dans la section Offres du backoffice.", viewNegotiation: "Voir la négociation", publishedPrice: "Prix affiché", yourOfferArs: "Votre offre en ARS", messageLabel: "Message", optional: "(facultatif)", offerMessagePlaceholder: "Indiquez au producteur ce dont vous avez besoin…", expiresAt: "Expire le", optionalMaxDays: "(facultatif, 30 jours maximum)", sending: "Envoi…", sendOffer: "Envoyer l’offre",
  instrumental: "Instrumental", add: "Ajouter", creditProducer: "Le producteur doit être crédité.",
});

Object.assign(translations.es, { publicPlaylistLabel: "Playlist pública", curatedBy: "Curada por", publicPlaylistEmpty: "Esta playlist todavía no tiene beats publicados.", sharePlaylistMessage: "Escuchá esta playlist en Mundo Sonoro", exploreMoreBeats: "Explorar más beats" });
Object.assign(translations.en, { publicPlaylistLabel: "Public playlist", curatedBy: "Curated by", publicPlaylistEmpty: "This playlist does not have any published beats yet.", sharePlaylistMessage: "Listen to this playlist on Mundo Sonoro", exploreMoreBeats: "Explore more beats" });
Object.assign(translations.pt, { publicPlaylistLabel: "Playlist pública", curatedBy: "Curada por", publicPlaylistEmpty: "Esta playlist ainda não tem beats publicados.", sharePlaylistMessage: "Ouça esta playlist no Mundo Sonoro", exploreMoreBeats: "Explore mais beats" });
Object.assign(translations.it, { publicPlaylistLabel: "Playlist pubblica", curatedBy: "A cura di", publicPlaylistEmpty: "Questa playlist non contiene ancora beat pubblicati.", sharePlaylistMessage: "Ascolta questa playlist su Mundo Sonoro", exploreMoreBeats: "Scopri altri beat" });
Object.assign(translations.de, { publicPlaylistLabel: "Öffentliche Playlist", curatedBy: "Kuratiert von", publicPlaylistEmpty: "Diese Playlist enthält noch keine veröffentlichten Beats.", sharePlaylistMessage: "Höre dir diese Playlist auf Mundo Sonoro an", exploreMoreBeats: "Weitere Beats entdecken" });
Object.assign(translations.fr, { publicPlaylistLabel: "Playlist publique", curatedBy: "Sélectionnée par", publicPlaylistEmpty: "Cette playlist ne contient pas encore de beats publiés.", sharePlaylistMessage: "Écoutez cette playlist sur Mundo Sonoro", exploreMoreBeats: "Découvrir d’autres beats" });

Object.assign(translations.es, {
  serviceOrderRequired: "Completá tu email y el briefing.",
  loginToRequestService: "Necesitás iniciar sesión para solicitar un servicio.",
  serviceOrderCreateError: "No se pudo crear el pedido.",
  requestServiceFor: "Solicitar",
  customRequest: "Solicitud personalizada",
  deliveryInDays: "entrega en {days} días",
  contactEmail: "Email de contacto",
  emailPlaceholder: "tu@email.com",
  briefing: "Briefing",
  briefingPlaceholder: "Contá referencias, género, BPM, tonalidad, fecha y qué necesitás recibir…",
  referenceFile: "Archivo de referencia",
  serviceOrderInfo: "Después de enviar el briefing vas a poder pagar el pedido con Mercado Pago. El productor podrá aceptar, entregar archivos y recibir solicitudes de revisión desde su panel.",
  cancel: "Cancelar",
  createOrder: "Crear pedido",
});
Object.assign(translations.en, {
  serviceOrderRequired: "Enter your email and project brief.",
  loginToRequestService: "Sign in to request a service.",
  serviceOrderCreateError: "Could not create the order.",
  requestServiceFor: "Request",
  customRequest: "Custom request",
  deliveryInDays: "delivery in {days} days",
  contactEmail: "Contact email",
  emailPlaceholder: "you@email.com",
  briefing: "Project brief",
  briefingPlaceholder: "Share references, genre, BPM, key, deadline, and what you need…",
  referenceFile: "Reference file",
  serviceOrderInfo: "After you submit the brief, you can pay for the order with Mercado Pago. The producer can accept it, deliver files, and receive revision requests from their dashboard.",
  cancel: "Cancel",
  createOrder: "Create order",
});
Object.assign(translations.pt, {
  serviceOrderRequired: "Preencha seu email e o briefing.",
  loginToRequestService: "Entre na sua conta para solicitar um serviço.",
  serviceOrderCreateError: "Não foi possível criar o pedido.",
  requestServiceFor: "Solicitar",
  customRequest: "Solicitação personalizada",
  deliveryInDays: "entrega em {days} dias",
  contactEmail: "Email de contato",
  emailPlaceholder: "seu@email.com",
  briefing: "Briefing",
  briefingPlaceholder: "Conte referências, gênero, BPM, tonalidade, prazo e o que você precisa…",
  referenceFile: "Arquivo de referência",
  serviceOrderInfo: "Depois de enviar o briefing, você poderá pagar o pedido com Mercado Pago. O produtor poderá aceitá-lo, entregar arquivos e receber solicitações de revisão pelo painel.",
  cancel: "Cancelar",
  createOrder: "Criar pedido",
});
Object.assign(translations.it, {
  serviceOrderRequired: "Inserisci la tua email e il brief.",
  loginToRequestService: "Accedi per richiedere un servizio.",
  serviceOrderCreateError: "Impossibile creare l’ordine.",
  requestServiceFor: "Richiedi",
  customRequest: "Richiesta personalizzata",
  deliveryInDays: "consegna in {days} giorni",
  contactEmail: "Email di contatto",
  emailPlaceholder: "tu@email.com",
  briefing: "Brief",
  briefingPlaceholder: "Indica riferimenti, genere, BPM, tonalità, scadenza e cosa ti serve…",
  referenceFile: "File di riferimento",
  serviceOrderInfo: "Dopo aver inviato il brief potrai pagare l’ordine con Mercado Pago. Il produttore potrà accettarlo, consegnare file e ricevere richieste di revisione dal pannello.",
  cancel: "Annulla",
  createOrder: "Crea ordine",
});
Object.assign(translations.de, {
  serviceOrderRequired: "Gib deine E-Mail-Adresse und das Briefing ein.",
  loginToRequestService: "Melde dich an, um einen Service anzufragen.",
  serviceOrderCreateError: "Der Auftrag konnte nicht erstellt werden.",
  requestServiceFor: "Anfragen",
  customRequest: "Individuelle Anfrage",
  deliveryInDays: "Lieferung in {days} Tagen",
  contactEmail: "Kontakt-E-Mail",
  emailPlaceholder: "du@email.com",
  briefing: "Briefing",
  briefingPlaceholder: "Nenne Referenzen, Genre, BPM, Tonart, Termin und was du benötigst…",
  referenceFile: "Archivo de referencia",
  serviceOrderInfo: "Después de enviar el briefing, podés pagar el pedido con Mercado Pago. El productor podrá aceptarlo, entregar archivos y recibir solicitudes de revisión desde su panel.",
  cancel: "Cancelar",
  createOrder: "Crear pedido",
});
Object.assign(translations.fr, {
  serviceOrderRequired: "Saisissez votre e-mail et le brief.",
  loginToRequestService: "Connectez-vous pour demander un service.",
  serviceOrderCreateError: "Impossible de créer la commande.",
  requestServiceFor: "Demander",
  customRequest: "Demande personnalisée",
  deliveryInDays: "livraison sous {days} jours",
  contactEmail: "E-mail de contact",
  emailPlaceholder: "vous@email.com",
  briefing: "Brief",
  briefingPlaceholder: "Indiquez références, genre, BPM, tonalité, échéance et besoins…",
  referenceFile: "Fichier de référence",
  serviceOrderInfo: "Après l’envoi du brief, vous pourrez payer la commande avec Mercado Pago. Le producteur pourra l’accepter, livrer des fichiers et recevoir des demandes de révision depuis son tableau de bord.",
  cancel: "Annuler",
  createOrder: "Créer la commande",
});

const additionalStorefrontTranslations: Record<Language, Record<string, string>> = {
  es: { startingAt: "Desde", deliveryInDays: "Entrega en {days} días", revisionSingular: "revisión", revisionPlural: "revisiones", contactEmail: "Email de contacto", emailPlaceholder: "tu@email.com", briefing: "Briefing", briefingPlaceholder: "Contanos referencias, género, BPM, tonalidad, fecha y necesidades…", serviceOrderInfo: "Después de enviar el briefing, podés pagar el pedido con Mercado Pago. El productor podrá aceptarlo, entregar archivos y recibir solicitudes de revisión desde su panel.", cancel: "Cancelar", createOrder: "Crear pedido", downloadKit: "Descargar kit", buyKit: "Comprar kit", futureParticipation: "participación futura", royaltyFree: "royalty-free", inviteCode: "Código de invitación", rightsSummaryBeforePayment: "Resumen de derechos antes del pago", format: "Formato", commercialUse: "Uso comercial", exclusive: "Exclusiva", yes: "Sí", no: "No", limits: "Límites", streams: "reproducciones", downloads: "descargas", videos: "videos", creditProducerRequired: "Requiere acreditar al productor.", creditProducerNotRequired: "No requiere crédito según esta licencia.", bundleLicenseTerms: "El paquete se regirá por la licencia incluida y sus condiciones quedan detalladas en el contrato generado.", masterRights: "Master", instrumentalLicenseScope: "El alcance del instrumental se rige por la licencia seleccionada y no se transfieren derechos no indicados.", compositionRights: "Composición", compositionOwnership: "La compra no modifica automáticamente titularidades ni porcentajes de autoría.", publishingRights: "Publishing", separatePublishingAgreement: "Cualquier porcentaje no indicado requiere un acuerdo separado.", acceptRightsSummary: "Acepto el resumen de derechos y las condiciones de la licencia. Esta aceptación quedará registrada junto con la compra.", emptyCart: "Tu carrito está vacío.", changeCartLicenseHint: "Podés cambiar la licencia de un beat desde el listado antes de continuar.", participationFuture: "participación futura" },
  en: { serviceOrderRequired: "Enter your email and project brief.", loginToRequestService: "Sign in to request a service.", serviceOrderCreateError: "Could not create the order.", requestServiceFor: "Request", customRequest: "Custom request", startingAt: "Starting at", deliveryInDays: "Delivery in {days} days", revisionSingular: "revision", revisionPlural: "revisions", contactEmail: "Contact email", emailPlaceholder: "you@email.com", briefing: "Project brief", briefingPlaceholder: "Share references, genre, BPM, key, deadline, and requirements…", referenceFile: "Reference file", serviceOrderInfo: "After sending the brief, you can pay with Mercado Pago. The producer can accept the order, deliver files, and receive revision requests from their dashboard.", cancel: "Cancel", createOrder: "Create order", downloadKit: "Download kit", buyKit: "Buy kit", futureParticipation: "future participation", royaltyFree: "royalty-free", inviteCode: "Invitation code", rightsSummaryBeforePayment: "Rights summary before payment", format: "Format", commercialUse: "Commercial use", exclusive: "Exclusive", yes: "Yes", no: "No", limits: "Limits", streams: "streams", downloads: "downloads", videos: "videos", creditProducerRequired: "Producer credit is required.", creditProducerNotRequired: "Credit is not required under this license.", bundleLicenseTerms: "The package is governed by the included license; its terms are detailed in the generated contract.", masterRights: "Master", instrumentalLicenseScope: "The instrumental is governed by the selected license; no unstated rights are transferred.", compositionRights: "Composition", compositionOwnership: "The purchase does not automatically change ownership or authorship percentages.", publishingRights: "Publishing", separatePublishingAgreement: "Any unspecified share requires a separate agreement.", acceptRightsSummary: "I accept this rights summary and the license terms. This acceptance will be recorded with the purchase.", emptyCart: "Your cart is empty.", changeCartLicenseHint: "You can change a beat’s license in the list before continuing.", participationFuture: "future participation" },
  pt: { serviceOrderRequired: "Informe seu e-mail e o briefing.", loginToRequestService: "Entre na sua conta para solicitar um serviço.", serviceOrderCreateError: "Não foi possível criar o pedido.", requestServiceFor: "Solicitar", customRequest: "Solicitação personalizada", startingAt: "A partir de", deliveryInDays: "Entrega em {days} dias", revisionSingular: "revisão", revisionPlural: "revisões", contactEmail: "E-mail de contato", emailPlaceholder: "voce@email.com", briefing: "Briefing", briefingPlaceholder: "Conte suas referências, gênero, BPM, tom, prazo e necessidades…", referenceFile: "Arquivo de referência", serviceOrderInfo: "Após enviar o briefing, você poderá pagar com Mercado Pago. O produtor poderá aceitar o pedido, entregar arquivos e receber solicitações de revisão pelo painel.", cancel: "Cancelar", createOrder: "Criar pedido", downloadKit: "Baixar kit", buyKit: "Comprar kit", futureParticipation: "participação futura", royaltyFree: "royalty-free", inviteCode: "Código de convite", rightsSummaryBeforePayment: "Resumo dos direitos antes do pagamento", format: "Formato", commercialUse: "Uso comercial", exclusive: "Exclusiva", yes: "Sim", no: "Não", limits: "Limites", streams: "reproduções", downloads: "downloads", videos: "vídeos", creditProducerRequired: "É necessário dar crédito ao produtor.", creditProducerNotRequired: "Esta licença não exige crédito.", bundleLicenseTerms: "O pacote será regido pela licença incluída, com os termos detalhados no contrato gerado.", masterRights: "Master", instrumentalLicenseScope: "O instrumental segue a licença selecionada; nenhum direito não especificado é transferido.", compositionRights: "Composição", compositionOwnership: "A compra não altera automaticamente a titularidade nem as porcentagens de autoria.", publishingRights: "Publishing", separatePublishingAgreement: "Qualquer porcentagem não especificada exige um acordo separado.", acceptRightsSummary: "Aceito este resumo dos direitos e os termos da licença. O aceite será registrado junto à compra.", emptyCart: "Seu carrinho está vazio.", changeCartLicenseHint: "Você pode alterar a licença de um beat na lista antes de continuar.", participationFuture: "participação futura" },
  it: { serviceOrderRequired: "Inserisci la tua e-mail e il brief.", loginToRequestService: "Accedi per richiedere un servizio.", serviceOrderCreateError: "Impossibile creare l’ordine.", requestServiceFor: "Richiedi", customRequest: "Richiesta personalizzata", startingAt: "A partire da", deliveryInDays: "Consegna in {days} giorni", revisionSingular: "revisione", revisionPlural: "revisioni", contactEmail: "E-mail di contatto", emailPlaceholder: "tu@email.com", briefing: "Brief", briefingPlaceholder: "Indica riferimenti, genere, BPM, tonalità, scadenza ed esigenze…", referenceFile: "File di riferimento", serviceOrderInfo: "Dopo aver inviato il brief, potrai pagare con Mercado Pago. Il produttore potrà accettare l’ordine, consegnare file e ricevere richieste di revisione dal pannello.", cancel: "Annulla", createOrder: "Crea ordine", downloadKit: "Scarica kit", buyKit: "Acquista kit", futureParticipation: "partecipazione futura", royaltyFree: "royalty-free", inviteCode: "Codice invito", rightsSummaryBeforePayment: "Riepilogo dei diritti prima del pagamento", format: "Formato", commercialUse: "Uso commerciale", exclusive: "Esclusiva", yes: "Sì", no: "No", limits: "Limiti", streams: "riproduzioni", downloads: "download", videos: "video", creditProducerRequired: "È obbligatorio indicare il produttore.", creditProducerNotRequired: "Questa licenza non richiede crediti.", bundleLicenseTerms: "Il pacchetto è regolato dalla licenza inclusa, con i termini indicati nel contratto generato.", masterRights: "Master", instrumentalLicenseScope: "L’instrumental è regolato dalla licenza selezionata; non vengono trasferiti diritti non indicati.", compositionRights: "Composizione", compositionOwnership: "L’acquisto non modifica automaticamente la titolarità o le percentuali d’autore.", publishingRights: "Publishing", separatePublishingAgreement: "Qualsiasi quota non indicata richiede un accordo separato.", acceptRightsSummary: "Accetto il riepilogo dei diritti e i termini della licenza. L’accettazione sarà registrata con l’acquisto.", emptyCart: "Il carrello è vuoto.", changeCartLicenseHint: "Puoi cambiare la licenza di un beat nell’elenco prima di continuare.", participationFuture: "partecipazione futura" },
  de: { serviceOrderRequired: "Gib deine E-Mail-Adresse und das Briefing ein.", loginToRequestService: "Melde dich an, um einen Service anzufragen.", serviceOrderCreateError: "Der Auftrag konnte nicht erstellt werden.", requestServiceFor: "Anfragen", customRequest: "Individuelle Anfrage", startingAt: "Ab", deliveryInDays: "Lieferung in {days} Tagen", revisionSingular: "Überarbeitung", revisionPlural: "Überarbeitungen", contactEmail: "Kontakt-E-Mail", emailPlaceholder: "du@email.com", briefing: "Briefing", briefingPlaceholder: "Nenne Referenzen, Genre, BPM, Tonart, Frist und Anforderungen…", referenceFile: "Referenzdatei", serviceOrderInfo: "Nach dem Briefing kannst du den Auftrag mit Mercado Pago bezahlen. Der Produzent kann ihn annehmen, Dateien liefern und Überarbeitungswünsche im Dashboard erhalten.", cancel: "Abbrechen", createOrder: "Auftrag erstellen", downloadKit: "Kit herunterladen", buyKit: "Kit kaufen", futureParticipation: "künftige Beteiligung", royaltyFree: "royalty-frei", inviteCode: "Einladungscode", rightsSummaryBeforePayment: "Rechteübersicht vor der Zahlung", format: "Format", commercialUse: "Kommerzielle Nutzung", exclusive: "Exklusiv", yes: "Ja", no: "Nein", limits: "Grenzen", streams: "Streams", downloads: "Downloads", videos: "Videos", creditProducerRequired: "Der Produzent muss genannt werden.", creditProducerNotRequired: "Diese Lizenz verlangt keine Namensnennung.", bundleLicenseTerms: "Für das Paket gilt die enthaltene Lizenz; die Bedingungen stehen im erstellten Vertrag.", masterRights: "Master", instrumentalLicenseScope: "Für das Instrumental gilt die ausgewählte Lizenz; nicht genannte Rechte werden nicht übertragen.", compositionRights: "Komposition", compositionOwnership: "Der Kauf ändert Eigentum oder Urheberanteile nicht automatisch.", publishingRights: "Publishing", separatePublishingAgreement: "Nicht angegebene Anteile erfordern eine separate Vereinbarung.", acceptRightsSummary: "Ich akzeptiere diese Rechteübersicht und die Lizenzbedingungen. Die Zustimmung wird beim Kauf gespeichert.", emptyCart: "Dein Warenkorb ist leer.", changeCartLicenseHint: "Du kannst die Lizenz eines Beats vor dem Fortfahren in der Liste ändern.", participationFuture: "künftige Beteiligung" },
  fr: { startingAt: "À partir de", revisionSingular: "révision", revisionPlural: "révisions", downloadKit: "Télécharger le kit", buyKit: "Acheter le kit", futureParticipation: "participation future", royaltyFree: "libre de droits", inviteCode: "Code d’invitation", rightsSummaryBeforePayment: "Résumé des droits avant le paiement", format: "Format", commercialUse: "Usage commercial", exclusive: "Exclusif", yes: "Oui", no: "Non", limits: "Limites", streams: "écoutes", downloads: "téléchargements", videos: "vidéos", creditProducerRequired: "Le producteur doit être crédité.", creditProducerNotRequired: "Cette licence n’exige pas de crédit.", bundleLicenseTerms: "Le forfait est régi par la licence incluse, dont les conditions figurent dans le contrat généré.", masterRights: "Master", instrumentalLicenseScope: "L’instrumental est régi par la licence choisie ; aucun droit non indiqué n’est transféré.", compositionRights: "Composition", compositionOwnership: "L’achat ne modifie pas automatiquement la propriété ni les parts d’auteur.", publishingRights: "Publishing", separatePublishingAgreement: "Toute part non indiquée nécessite un accord séparé.", acceptRightsSummary: "J’accepte ce résumé des droits et les conditions de la licence. Cette acceptation sera enregistrée avec l’achat.", emptyCart: "Votre panier est vide.", changeCartLicenseHint: "Vous pouvez changer la licence d’un beat dans la liste avant de continuer.", participationFuture: "participation future" },
};
for (const language of Object.keys(additionalStorefrontTranslations) as Language[]) {
  Object.assign(translations[language], additionalStorefrontTranslations[language]);
}
const landingTemplateTranslations: Record<Language, Record<string, string>> = {
  es: { storeSearchSubmit: "Buscar", storeNavigation: "Navegación de la tienda", storeNavAbout: "Acerca de", storeNavTracks: "Beats", storeNavVideos: "Videos", storeNavServices: "Servicios", storeNavContact: "Contacto", storeNavLogin: "Ingresar", storeVideoTitle: "Videos del productor", viewServices: "Ver servicios", licensingInfo: "Información de licencias", licenseOptions: "Elegí tu licencia", contactProducer: "Hablemos de tu proyecto", storeContactSubject: "Consulta", contactName: "Tu nombre", contactSubject: "Asunto", contactMessage: "Mensaje", sendMessage: "Enviar mensaje", landingCatalogLayout: "Diseño del catálogo", landingCatalogGrid: "Tarjetas", landingCatalogList: "Lista" },
  en: { storeSearchSubmit: "Search", storeNavigation: "Store navigation", storeNavAbout: "About", storeNavTracks: "Tracks", storeNavVideos: "Videos", storeNavServices: "Services", storeNavContact: "Contact", storeNavLogin: "Log in", storeVideoTitle: "Producer videos", viewServices: "View services", licensingInfo: "Licensing information", licenseOptions: "Choose your license", contactProducer: "Let's talk about your project", storeContactSubject: "Inquiry", contactName: "Your name", contactSubject: "Subject", contactMessage: "Message", sendMessage: "Send message", landingCatalogLayout: "Catalog layout", landingCatalogGrid: "Cards", landingCatalogList: "List" },
  pt: { storeSearchSubmit: "Pesquisar", storeNavigation: "Navegação da loja", storeNavAbout: "Sobre", storeNavTracks: "Beats", storeNavVideos: "Vídeos", storeNavServices: "Serviços", storeNavContact: "Contato", storeNavLogin: "Entrar", storeVideoTitle: "Vídeos do produtor", viewServices: "Ver serviços", licensingInfo: "Informações de licenças", licenseOptions: "Escolha sua licença", contactProducer: "Vamos falar sobre seu projeto", storeContactSubject: "Consulta", contactName: "Seu nome", contactSubject: "Assunto", contactMessage: "Mensagem", sendMessage: "Enviar mensagem", landingCatalogLayout: "Layout do catálogo", landingCatalogGrid: "Cards", landingCatalogList: "Lista" },
  it: { storeSearchSubmit: "Cerca", storeNavigation: "Navigazione del negozio", storeNavAbout: "Chi sono", storeNavTracks: "Beat", storeNavVideos: "Video", storeNavServices: "Servizi", storeNavContact: "Contatti", storeNavLogin: "Accedi", storeVideoTitle: "Video del produttore", viewServices: "Vedi servizi", licensingInfo: "Informazioni sulle licenze", licenseOptions: "Scegli la licenza", contactProducer: "Parliamo del tuo progetto", storeContactSubject: "Richiesta", contactName: "Il tuo nome", contactSubject: "Oggetto", contactMessage: "Messaggio", sendMessage: "Invia messaggio", landingCatalogLayout: "Layout del catalogo", landingCatalogGrid: "Schede", landingCatalogList: "Elenco" },
  de: { storeSearchSubmit: "Suchen", storeNavigation: "Shopnavigation", storeNavAbout: "Über mich", storeNavTracks: "Beats", storeNavVideos: "Videos", storeNavServices: "Services", storeNavContact: "Kontakt", storeNavLogin: "Anmelden", storeVideoTitle: "Videos des Produzenten", viewServices: "Services ansehen", licensingInfo: "Lizenzinformationen", licenseOptions: "Lizenz auswählen", contactProducer: "Lass uns über dein Projekt sprechen", storeContactSubject: "Anfrage", contactName: "Dein Name", contactSubject: "Betreff", contactMessage: "Nachricht", sendMessage: "Nachricht senden", landingCatalogLayout: "Kataloglayout", landingCatalogGrid: "Karten", landingCatalogList: "Liste" },
  fr: { storeSearchSubmit: "Rechercher", storeNavigation: "Navigation de la boutique", storeNavAbout: "À propos", storeNavTracks: "Beats", storeNavVideos: "Vidéos", storeNavServices: "Services", storeNavContact: "Contact", storeNavLogin: "Connexion", storeVideoTitle: "Vidéos du producteur", viewServices: "Voir les services", licensingInfo: "Informations sur les licences", licenseOptions: "Choisissez votre licence", contactProducer: "Parlons de votre projet", storeContactSubject: "Demande", contactName: "Votre nom", contactSubject: "Objet", contactMessage: "Message", sendMessage: "Envoyer le message", landingCatalogLayout: "Présentation du catalogue", landingCatalogGrid: "Cartes", landingCatalogList: "Liste" },
};
for (const language of Object.keys(landingTemplateTranslations) as Language[]) {
  Object.assign(translations[language], landingTemplateTranslations[language]);
}
const storefrontCatalogTranslations: Record<Language, Record<string, string>> = {
  es: { storeTrackColumn: "Título", storeTimeColumn: "Tiempo", storeBpmColumn: "BPM", storeTagsColumn: "Etiquetas", storePriceColumn: "Precio" },
  en: { storeTrackColumn: "Title", storeTimeColumn: "Time", storeBpmColumn: "BPM", storeTagsColumn: "Tags", storePriceColumn: "Price" },
  pt: { storeTrackColumn: "Título", storeTimeColumn: "Duração", storeBpmColumn: "BPM", storeTagsColumn: "Tags", storePriceColumn: "Preço" },
  it: { storeTrackColumn: "Titolo", storeTimeColumn: "Durata", storeBpmColumn: "BPM", storeTagsColumn: "Tag", storePriceColumn: "Prezzo" },
  de: { storeTrackColumn: "Titel", storeTimeColumn: "Dauer", storeBpmColumn: "BPM", storeTagsColumn: "Tags", storePriceColumn: "Preis" },
  fr: { storeTrackColumn: "Titre", storeTimeColumn: "Durée", storeBpmColumn: "BPM", storeTagsColumn: "Tags", storePriceColumn: "Prix" },
};
for (const language of Object.keys(storefrontCatalogTranslations) as Language[]) {
  Object.assign(translations[language], storefrontCatalogTranslations[language]);
}

const checkoutAndServiceCopy: Record<Language, Record<string, string>> = {
  es: { serviceOrderRequired: "Completá tu email y el briefing.", loginToRequestService: "Necesitás iniciar sesión para solicitar un servicio.", serviceOrderCreateError: "No se pudo crear el pedido.", requestService: "Solicitar servicio", deliveryInDays: "Entrega en {days} días", contactEmail: "Email de contacto", emailPlaceholder: "tu@email.com", briefing: "Briefing", briefingPlaceholder: "Contanos referencias, género, BPM, tonalidad, fecha y necesidades…", referenceFile: "Archivo de referencia", serviceOrderInfo: "Después de enviar el briefing, podés pagar el pedido con Mercado Pago. El productor podrá aceptarlo, entregar archivos y recibir solicitudes de revisión desde su panel.", selectedBeats: "{count} beats seleccionados", kitLicense: "Licencia del kit", termsLabel: "Condiciones", offerAccepted: "Oferta aceptada", offerNotFound: "No pudimos encontrar esta oferta.", paymentSent: "Pago enviado", orderStatus: "Orden {orderId} · estado {status}", backToStore: "Volver a la tienda", offerUnavailable: "Esta oferta ya no está disponible para pagar.", negotiationWith: "negociación con", agreedPrice: "Precio acordado", offerPaymentDetails: "Formato: {format}. Los derechos se activan cuando el pago sea aprobado y se genera el contrato correspondiente.", rightsSummary: "Resumen de derechos", streamsLabel: "Reproducciones", downloadsLabel: "Descargas", videosLabel: "Videos", creditRequired: "Requiere crédito.", creditNotRequired: "No requiere crédito.", conditions: "Condiciones", masterTerms: "Se rige por la licencia.", compositionPublishingTerms: "No cambian automáticamente y cualquier split requiere acuerdo separado.", acceptRightsAndTerms: "Acepto este resumen y las condiciones de la licencia.", confirmationEmail: "Email de confirmación", mercadoPagoNotConfigured: "Mercado Pago todavía no está configurado.", offerLoadError: "No se pudo cargar la oferta.", confirmationEmailRequired: "Necesitamos tu email de confirmación.", mercadoPagoPaymentError: "Mercado Pago no pudo procesar el pago.", paymentProcessError: "No se pudo procesar el pago." },
  en: { serviceOrderRequired: "Enter your email and project brief.", loginToRequestService: "Sign in to request a service.", serviceOrderCreateError: "Could not create the order.", requestService: "Request service", deliveryInDays: "Delivery in {days} days", contactEmail: "Contact email", emailPlaceholder: "you@email.com", briefing: "Project brief", briefingPlaceholder: "Share references, genre, BPM, key, deadline, and requirements…", referenceFile: "Reference file", serviceOrderInfo: "After sending the brief, you can pay with Mercado Pago. The producer can accept the order, deliver files, and receive revision requests from their dashboard.", selectedBeats: "{count} beats selected", kitLicense: "Kit license", termsLabel: "Terms", offerAccepted: "Offer accepted", offerNotFound: "We could not find this offer.", paymentSent: "Payment submitted", orderStatus: "Order {orderId} · status {status}", backToStore: "Back to the store", offerUnavailable: "This offer is no longer available for payment.", negotiationWith: "negotiated with", agreedPrice: "Agreed price", offerPaymentDetails: "Format: {format}. Rights activate after payment is approved and the corresponding contract is generated.", rightsSummary: "Rights summary", streamsLabel: "Streams", downloadsLabel: "Downloads", videosLabel: "Videos", creditRequired: "Credit required.", creditNotRequired: "Credit not required.", conditions: "Terms", masterTerms: "Governed by the license.", compositionPublishingTerms: "Do not change automatically; any split requires a separate agreement.", acceptRightsAndTerms: "I accept this summary and the license terms.", confirmationEmail: "Confirmation email", mercadoPagoNotConfigured: "Mercado Pago is not configured yet.", offerLoadError: "Could not load the offer.", confirmationEmailRequired: "Enter your confirmation email.", mercadoPagoPaymentError: "Mercado Pago could not process the payment.", paymentProcessError: "Could not process the payment." },
  pt: { serviceOrderRequired: "Informe seu e-mail e o briefing.", loginToRequestService: "Entre na sua conta para solicitar um serviço.", serviceOrderCreateError: "Não foi possível criar o pedido.", requestService: "Solicitar serviço", deliveryInDays: "Entrega em {days} dias", contactEmail: "E-mail de contato", emailPlaceholder: "voce@email.com", briefing: "Briefing", briefingPlaceholder: "Conte suas referências, gênero, BPM, tom, prazo e necessidades…", referenceFile: "Arquivo de referência", serviceOrderInfo: "Após enviar o briefing, você poderá pagar com Mercado Pago. O produtor poderá aceitar o pedido, entregar arquivos e receber solicitações de revisão pelo painel.", selectedBeats: "{count} beats selecionados", kitLicense: "Licença do kit", termsLabel: "Termos", offerAccepted: "Oferta aceita", offerNotFound: "Não encontramos esta oferta.", paymentSent: "Pagamento enviado", orderStatus: "Pedido {orderId} · status {status}", backToStore: "Voltar à loja", offerUnavailable: "Esta oferta não está mais disponível para pagamento.", negotiationWith: "negociação com", agreedPrice: "Preço acordado", offerPaymentDetails: "Formato: {format}. Os direitos são ativados após a aprovação do pagamento e a geração do contrato correspondente.", rightsSummary: "Resumo dos direitos", streamsLabel: "Reproduções", downloadsLabel: "Downloads", videosLabel: "Vídeos", creditRequired: "Crédito obrigatório.", creditNotRequired: "Crédito não obrigatório.", conditions: "Termos", masterTerms: "Regido pela licença.", compositionPublishingTerms: "Não mudam automaticamente; qualquer divisão exige um acordo separado.", acceptRightsAndTerms: "Aceito este resumo e os termos da licença.", confirmationEmail: "E-mail de confirmação", mercadoPagoNotConfigured: "O Mercado Pago ainda não está configurado.", offerLoadError: "Não foi possível carregar a oferta.", confirmationEmailRequired: "Informe seu e-mail de confirmação.", mercadoPagoPaymentError: "O Mercado Pago não conseguiu processar o pagamento.", paymentProcessError: "Não foi possível processar o pagamento." },
  it: { serviceOrderRequired: "Inserisci la tua e-mail e il brief.", loginToRequestService: "Accedi per richiedere un servizio.", serviceOrderCreateError: "Impossibile creare l’ordine.", requestService: "Richiedi il servizio", deliveryInDays: "Consegna in {days} giorni", contactEmail: "E-mail di contatto", emailPlaceholder: "tu@email.com", briefing: "Brief", briefingPlaceholder: "Indica riferimenti, genere, BPM, tonalità, scadenza ed esigenze…", referenceFile: "File di riferimento", serviceOrderInfo: "Dopo aver inviato il brief, potrai pagare con Mercado Pago. Il produttore potrà accettare l’ordine, consegnare file e ricevere richieste di revisione dal pannello.", selectedBeats: "{count} beat selezionati", kitLicense: "Licenza del kit", termsLabel: "Condizioni", offerAccepted: "Offerta accettata", offerNotFound: "Impossibile trovare questa offerta.", paymentSent: "Pagamento inviato", orderStatus: "Ordine {orderId} · stato {status}", backToStore: "Torna al negozio", offerUnavailable: "Questa offerta non è più disponibile per il pagamento.", negotiationWith: "trattativa con", agreedPrice: "Prezzo concordato", offerPaymentDetails: "Formato: {format}. I diritti si attivano dopo l’approvazione del pagamento e la generazione del contratto corrispondente.", rightsSummary: "Riepilogo dei diritti", streamsLabel: "Riproduzioni", downloadsLabel: "Download", videosLabel: "Video", creditRequired: "Crediti obbligatori.", creditNotRequired: "Crediti non richiesti.", conditions: "Condizioni", masterTerms: "Regolato dalla licenza.", compositionPublishingTerms: "Non cambiano automaticamente; qualsiasi split richiede un accordo separato.", acceptRightsAndTerms: "Accetto questo riepilogo e i termini della licenza.", confirmationEmail: "E-mail di conferma", mercadoPagoNotConfigured: "Mercado Pago non è ancora configurato.", offerLoadError: "Impossibile caricare l’offerta.", confirmationEmailRequired: "Inserisci la tua e-mail di conferma.", mercadoPagoPaymentError: "Mercado Pago non è riuscito a elaborare il pagamento.", paymentProcessError: "Impossibile elaborare il pagamento." },
  de: { serviceOrderRequired: "Gib deine E-Mail-Adresse und das Briefing ein.", loginToRequestService: "Melde dich an, um einen Service anzufragen.", serviceOrderCreateError: "Der Auftrag konnte nicht erstellt werden.", requestService: "Service anfragen", deliveryInDays: "Lieferung in {days} Tagen", contactEmail: "Kontakt-E-Mail", emailPlaceholder: "du@email.com", briefing: "Briefing", briefingPlaceholder: "Nenne Referenzen, Genre, BPM, Tonart, Frist und Anforderungen…", referenceFile: "Referenzdatei", serviceOrderInfo: "Nach dem Briefing kannst du den Auftrag mit Mercado Pago bezahlen. Der Produzent kann ihn annehmen, Dateien liefern und Überarbeitungswünsche im Dashboard erhalten.", selectedBeats: "{count} Beats ausgewählt", kitLicense: "Kit-Lizenz", termsLabel: "Bedingungen", offerAccepted: "Angebot angenommen", offerNotFound: "Dieses Angebot wurde nicht gefunden.", paymentSent: "Zahlung übermittelt", orderStatus: "Bestellung {orderId} · Status {status}", backToStore: "Zurück zum Shop", offerUnavailable: "Dieses Angebot kann nicht mehr bezahlt werden.", negotiationWith: "Verhandlung mit", agreedPrice: "Vereinbarter Preis", offerPaymentDetails: "Format: {format}. Die Rechte gelten nach Zahlungsfreigabe und Erstellung des zugehörigen Vertrags.", rightsSummary: "Rechteübersicht", streamsLabel: "Streams", downloadsLabel: "Downloads", videosLabel: "Videos", creditRequired: "Namensnennung erforderlich.", creditNotRequired: "Keine Namensnennung erforderlich.", conditions: "Bedingungen", masterTerms: "Es gilt die Lizenz.", compositionPublishingTerms: "Ändern sich nicht automatisch; jede Aufteilung erfordert eine separate Vereinbarung.", acceptRightsAndTerms: "Ich akzeptiere diese Übersicht und die Lizenzbedingungen.", confirmationEmail: "Bestätigungs-E-Mail", mercadoPagoNotConfigured: "Mercado Pago ist noch nicht eingerichtet.", offerLoadError: "Das Angebot konnte nicht geladen werden.", confirmationEmailRequired: "Gib deine Bestätigungs-E-Mail ein.", mercadoPagoPaymentError: "Mercado Pago konnte die Zahlung nicht verarbeiten.", paymentProcessError: "Die Zahlung konnte nicht verarbeitet werden." },
  fr: { serviceOrderRequired: "Saisissez votre e-mail et le brief.", loginToRequestService: "Connectez-vous pour demander un service.", serviceOrderCreateError: "Impossible de créer la commande.", requestService: "Demander le service", deliveryInDays: "Livraison sous {days} jours", contactEmail: "E-mail de contact", emailPlaceholder: "vous@email.com", briefing: "Brief", briefingPlaceholder: "Indiquez références, genre, BPM, tonalité, échéance et besoins…", referenceFile: "Fichier de référence", serviceOrderInfo: "Après l’envoi du brief, vous pourrez payer la commande avec Mercado Pago. Le producteur pourra l’accepter, livrer des fichiers et recevoir des demandes de révision depuis son tableau de bord.", selectedBeats: "{count} beats sélectionnés", kitLicense: "Licence du kit", termsLabel: "Conditions", offerAccepted: "Offre acceptée", offerNotFound: "Nous n’avons pas trouvé cette offre.", paymentSent: "Paiement envoyé", orderStatus: "Commande {orderId} · statut {status}", backToStore: "Retour à la boutique", offerUnavailable: "Cette offre n’est plus disponible au paiement.", negotiationWith: "négociation avec", agreedPrice: "Prix convenu", offerPaymentDetails: "Format : {format}. Les droits sont activés après validation du paiement et génération du contrat correspondant.", rightsSummary: "Résumé des droits", streamsLabel: "Écoutes", downloadsLabel: "Téléchargements", videosLabel: "Vidéos", creditRequired: "Crédit requis.", creditNotRequired: "Crédit non requis.", conditions: "Conditions", masterTerms: "Régis par la licence.", compositionPublishingTerms: "Ne changent pas automatiquement ; toute répartition exige un accord séparé.", acceptRightsAndTerms: "J’accepte ce résumé et les conditions de la licence.", confirmationEmail: "E-mail de confirmation", mercadoPagoNotConfigured: "Mercado Pago n’est pas encore configuré.", offerLoadError: "Impossible de charger l’offre.", confirmationEmailRequired: "Saisissez votre e-mail de confirmation.", mercadoPagoPaymentError: "Mercado Pago n’a pas pu traiter le paiement.", paymentProcessError: "Impossible de traiter le paiement." },
};
for (const language of Object.keys(checkoutAndServiceCopy) as Language[]) {
  Object.assign(translations[language], checkoutAndServiceCopy[language]);
}
const visibleFilterCopy: Record<Language, Record<string, string>> = {
  es: { continueToPayment: "Continuar al pago", licenseBasic: "Básica", licensePremium: "Premium", licenseUnlimited: "Ilimitada", licenseExclusive: "Exclusiva", stems: "Pistas separadas", kitsUnit: "kits", soundsLabel: "sonidos", licensesLabel: "licencias", freePlanActive: "Plan gratuito activo", freeAccessBeatUsage: "Acceso gratuito: {used} de {limit} beats usados.", producerFreeAccessBeatLimit: "Alcanzaste el límite de 20 beats del acceso gratuito. Activá un plan pago para subir más.", trialUntil: "Podés usarlo hasta el {date}.", freeAccessUntil: "Acceso gratuito hasta el {date}." },
  en: { continueToPayment: "Continue to checkout", licenseBasic: "Basic", licensePremium: "Premium", licenseUnlimited: "Unlimited", licenseExclusive: "Exclusive", stems: "Stems", kitsUnit: "kits", soundsLabel: "sounds", licensesLabel: "licenses", freePlanActive: "Free plan active", freeAccessBeatUsage: "Free access: {used} of {limit} beats used.", producerFreeAccessBeatLimit: "You reached the 20-beat limit for free access. Activate a paid plan to upload more.", trialUntil: "You can use it until {date}.", freeAccessUntil: "Free access until {date}." },
  pt: { continueToPayment: "Continuar para o pagamento", licenseBasic: "Básica", licensePremium: "Premium", licenseUnlimited: "Ilimitada", licenseExclusive: "Exclusiva", stems: "Faixas separadas", kitsUnit: "kits", soundsLabel: "sons", licensesLabel: "licenças", freePlanActive: "Plano gratuito ativo", freeAccessBeatUsage: "Acesso gratuito: {used} de {limit} beats usados.", producerFreeAccessBeatLimit: "Você atingiu o limite de 20 beats do acesso gratuito. Ative um plano pago para enviar mais.", trialUntil: "Você pode usar até {date}.", freeAccessUntil: "Acesso gratuito até {date}." },
  it: { continueToPayment: "Continua al pagamento", licenseBasic: "Base", licensePremium: "Premium", licenseUnlimited: "Illimitata", licenseExclusive: "Esclusiva", stems: "Tracce separate", kitsUnit: "kit", soundsLabel: "suoni", licensesLabel: "licenze", freePlanActive: "Piano gratuito attivo", freeAccessBeatUsage: "Accesso gratuito: {used} di {limit} beat utilizzati.", producerFreeAccessBeatLimit: "Hai raggiunto il limite di 20 beat dell’accesso gratuito. Attiva un piano a pagamento per caricarne altri.", trialUntil: "Puoi usarlo fino al {date}.", freeAccessUntil: "Accesso gratuito fino al {date}." },
  de: { continueToPayment: "Weiter zur Zahlung", licenseBasic: "Basis", licensePremium: "Premium", licenseUnlimited: "Unbegrenzt", licenseExclusive: "Exklusiv", stems: "Einzelspuren", kitsUnit: "Kits", soundsLabel: "Sounds", licensesLabel: "Lizenzen", freePlanActive: "Kostenloser Tarif aktiv", freeAccessBeatUsage: "Kostenloser Zugang: {used} von {limit} Beats verwendet.", producerFreeAccessBeatLimit: "Du hast das Limit von 20 Beats für den kostenlosen Zugang erreicht. Aktiviere einen kostenpflichtigen Tarif für weitere Uploads.", trialUntil: "Du kannst es bis zum {date} nutzen.", freeAccessUntil: "Kostenloser Zugang bis zum {date}." },
  fr: { continueToPayment: "Continuer vers le paiement", licenseBasic: "Basique", licensePremium: "Premium", licenseUnlimited: "Illimitée", licenseExclusive: "Exclusive", stems: "Pistes séparées", kitsUnit: "kits", soundsLabel: "sons", licensesLabel: "licences", freePlanActive: "Offre gratuite active", freeAccessBeatUsage: "Accès gratuit : {used} beat(s) sur {limit} utilisés.", producerFreeAccessBeatLimit: "Vous avez atteint la limite de 20 beats de l’accès gratuit. Activez un forfait payant pour en importer davantage.", trialUntil: "Vous pouvez l’utiliser jusqu’au {date}.", freeAccessUntil: "Accès gratuit jusqu’au {date}." },
};
for (const language of Object.keys(visibleFilterCopy) as Language[]) {
  Object.assign(translations[language], visibleFilterCopy[language]);
}
const beatStoreCopy: Record<Language, Record<string, string>> = {
  es: { playTrack: "Reproducir", pauseTrack: "Pausar", downloadTrack: "Descargar", shareTrack: "Compartir", addLicenseToCart: "Agregar licencia al carrito", browseAllTracks: "Ver todos los tracks", popular: "Popular", negotiate: "Consultar", readLicense: "Leer licencia" },
  en: { playTrack: "Play", pauseTrack: "Pause", downloadTrack: "Download", shareTrack: "Share", addLicenseToCart: "Add license to cart", browseAllTracks: "Browse all tracks", popular: "Popular", negotiate: "Negotiate", readLicense: "Read license" },
  pt: { playTrack: "Reproduzir", pauseTrack: "Pausar", downloadTrack: "Baixar", shareTrack: "Compartilhar", addLicenseToCart: "Adicionar licença ao carrinho", browseAllTracks: "Ver todas as faixas", popular: "Popular", negotiate: "Negociar", readLicense: "Ler licença" },
  it: { playTrack: "Riproduci", pauseTrack: "Metti in pausa", downloadTrack: "Scarica", shareTrack: "Condividi", addLicenseToCart: "Aggiungi licenza al carrello", browseAllTracks: "Sfoglia tutti i brani", popular: "Popolare", negotiate: "Negozia", readLicense: "Leggi la licenza" },
  de: { playTrack: "Abspielen", pauseTrack: "Pausieren", downloadTrack: "Herunterladen", shareTrack: "Teilen", addLicenseToCart: "Lizenz in den Warenkorb", browseAllTracks: "Alle Tracks ansehen", popular: "Beliebt", negotiate: "Verhandeln", readLicense: "Lizenz lesen" },
  fr: { playTrack: "Lire", pauseTrack: "Mettre en pause", downloadTrack: "Télécharger", shareTrack: "Partager", addLicenseToCart: "Ajouter la licence au panier", browseAllTracks: "Voir tous les morceaux", popular: "Populaire", negotiate: "Négocier", readLicense: "Lire la licence" },
};
for (const language of Object.keys(beatStoreCopy) as Language[]) {
  Object.assign(translations[language], beatStoreCopy[language]);
}

const offerValidationCopy: Record<Language, Record<string, string>> = {
  es: { offerExpirationRange: "Elegí una fecha futura dentro de los próximos 30 días." },
  en: { offerExpirationRange: "Choose a future date within the next 30 days." },
  pt: { offerExpirationRange: "Escolha uma data futura dentro dos próximos 30 dias." },
  it: { offerExpirationRange: "Scegli una data futura entro i prossimi 30 giorni." },
  de: { offerExpirationRange: "Wähle ein zukünftiges Datum innerhalb der nächsten 30 Tage." },
  fr: { offerExpirationRange: "Choisissez une date future dans les 30 prochains jours." },
};
for (const language of Object.keys(offerValidationCopy) as Language[]) {
  Object.assign(translations[language], offerValidationCopy[language]);
}

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, fallback?: string) => string;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

Object.assign(translations.es, {
  transactionGuideKicker: "Compra y venta, paso a paso",
  transactionGuideTitle: "Sabés qué comprás y cómo se cobra.",
  transactionLicenseTitle: "Elegí una licencia",
  transactionLicenseBody: "Antes de pagar, revisá el formato, los usos permitidos, los límites y las condiciones que definió el productor.",
  transactionPaymentTitle: "Pagá en la tienda del productor",
  transactionPaymentBody: "El checkout muestra los medios de pago habilitados para esa tienda. Cada compra se procesa con un productor por vez.",
  transactionDeliveryTitle: "Recibí archivos y contrato",
  transactionDeliveryBody: "Cuando el pago se aprueba, accedés a los archivos incluidos y al contrato de la licencia. En servicios, el productor entrega según el plazo publicado.",
  sellerEarningsTitle: "Comisiones claras para productores",
  sellerEarningsBody: "En pagos procesados por Mercado Pago, la comisión de Mundo Sonoro es del 1% del importe de la venta. Mercado Pago puede aplicar cargos de procesamiento o financiación por separado; el productor recibe el neto según su cuenta y la operación.",
  faqLicenseTermsQ: "¿Qué incluye una licencia de beat?",
  faqLicenseTermsA: "Cada productor define sus licencias. Antes de pagar podés revisar formato, uso comercial, exclusividad, límites de reproducciones o videos, créditos y condiciones. La licencia aceptada queda registrada en un contrato asociado a la compra.",
  faqDeliveryQ: "¿Qué recibo después de comprar?",
  faqDeliveryA: "En beats y sound kits recibís los archivos incluidos en el formato publicado y el contrato correspondiente una vez aprobado el pago. Los servicios se entregan según el plazo y los detalles informados por el productor.",
  faqPaymentMethodsQ: "¿Qué medios de pago puedo usar?",
  faqPaymentMethodsA: "Cada productor habilita sus opciones. La tienda puede ofrecer Mercado Pago o PayPal; los medios disponibles se muestran antes de confirmar la compra. Con PayPal, el productor coordina el pago directamente y pueden aplicarse cargos de PayPal.",
  faqProducerFeesQ: "¿Cuánto recibe el productor por una venta?",
  faqProducerFeesA: "En pagos procesados por Mercado Pago, Mundo Sonoro descuenta una comisión del 1% del importe de la venta. Mercado Pago puede cobrar por separado el procesamiento o la financiación. El neto puede variar según el medio de pago y la operación.",
  faqMultipleProducersQ: "¿Puedo pagar beats de varios productores juntos?",
  faqMultipleProducersA: "Por ahora, cada checkout corresponde a una tienda y un productor. Si elegís productos de distintas tiendas, completás una compra por cada productor.",
  faqSubscriptionRenewalQ: "¿La suscripción de productor se renueva automáticamente?",
  faqSubscriptionRenewalA: "No. Cada pago cubre un período mensual y no genera débitos automáticos. Para continuar, el productor inicia otro pago antes o después de que termine el período vigente.",
  supportContact: "Ayuda y contacto",
  supportContactHint: "¿Necesitás ayuda con una compra, licencia, cuenta o pago? Escribinos.",
});
Object.assign(translations.en, {
  transactionGuideKicker: "Buying and selling, step by step",
  transactionGuideTitle: "Know what you buy and how payments work.",
  transactionLicenseTitle: "Choose a license",
  transactionLicenseBody: "Before paying, review the format, permitted uses, limits, and terms set by the producer.",
  transactionPaymentTitle: "Pay in the producer’s store",
  transactionPaymentBody: "Checkout shows the payment methods enabled for that store. Each purchase is processed with one producer at a time.",
  transactionDeliveryTitle: "Get files and your contract",
  transactionDeliveryBody: "Once payment is approved, you can access the included files and license contract. For services, the producer delivers within the published timeframe.",
  sellerEarningsTitle: "Clear fees for producers",
  sellerEarningsBody: "For payments processed by Mercado Pago, Mundo Sonoro’s fee is 1% of the sale amount. Mercado Pago may charge separate processing or financing fees; the producer receives the net amount based on the account and transaction.",
  faqLicenseTermsQ: "What does a beat license include?",
  faqLicenseTermsA: "Each producer sets their licenses. Before paying, review the format, commercial use, exclusivity, stream or video limits, credit requirements, and terms. The accepted license is recorded in a contract linked to the purchase.",
  faqDeliveryQ: "What do I receive after buying?",
  faqDeliveryA: "For beats and sound kits, you receive the files included in the listed format and the corresponding contract after payment is approved. Services are delivered according to the timeframe and details provided by the producer.",
  faqPaymentMethodsQ: "Which payment methods can I use?",
  faqPaymentMethodsA: "Each producer enables their own options. A store may offer Mercado Pago or PayPal; available methods are shown before you confirm. With PayPal, the producer coordinates payment directly and PayPal fees may apply.",
  faqProducerFeesQ: "How much does a producer receive from a sale?",
  faqProducerFeesA: "For payments processed by Mercado Pago, Mundo Sonoro deducts a 1% fee from the sale amount. Mercado Pago may separately charge processing or financing fees. The net amount can vary by payment method and transaction.",
  faqMultipleProducersQ: "Can I pay for beats from several producers at once?",
  faqMultipleProducersA: "For now, each checkout is for one store and one producer. If you choose products from different stores, complete a separate purchase for each producer.",
  faqSubscriptionRenewalQ: "Does a producer subscription renew automatically?",
  faqSubscriptionRenewalA: "No. Each payment covers one monthly period and does not create automatic charges. To continue, the producer starts another payment before or after the current period ends.",
  supportContact: "Help and contact",
  supportContactHint: "Need help with a purchase, license, account, or payment? Get in touch.",
});
Object.assign(translations.pt, {
  transactionGuideKicker: "Comprar e vender, passo a passo",
  transactionGuideTitle: "Saiba o que você compra e como o pagamento funciona.",
  transactionLicenseTitle: "Escolha uma licença",
  transactionLicenseBody: "Antes de pagar, confira o formato, os usos permitidos, os limites e as condições definidos pelo produtor.",
  transactionPaymentTitle: "Pague na loja do produtor",
  transactionPaymentBody: "O checkout mostra os meios de pagamento habilitados para aquela loja. Cada compra é processada com um produtor por vez.",
  transactionDeliveryTitle: "Receba os arquivos e o contrato",
  transactionDeliveryBody: "Quando o pagamento é aprovado, você acessa os arquivos incluídos e o contrato da licença. Nos serviços, o produtor entrega no prazo publicado.",
  sellerEarningsTitle: "Taxas claras para produtores",
  sellerEarningsBody: "Nos pagamentos processados pelo Mercado Pago, a taxa do Mundo Sonoro é de 1% do valor da venda. O Mercado Pago pode cobrar taxas de processamento ou financiamento à parte; o produtor recebe o valor líquido conforme a conta e a operação.",
  faqLicenseTermsQ: "O que uma licença de beat inclui?",
  faqLicenseTermsA: "Cada produtor define suas licenças. Antes de pagar, confira o formato, o uso comercial, a exclusividade, os limites de reproduções ou vídeos, os créditos e as condições. A licença aceita fica registrada em um contrato vinculado à compra.",
  faqDeliveryQ: "O que recebo depois da compra?",
  faqDeliveryA: "Para beats e sound kits, você recebe os arquivos incluídos no formato publicado e o contrato correspondente após a aprovação do pagamento. Os serviços são entregues conforme o prazo e os detalhes informados pelo produtor.",
  faqPaymentMethodsQ: "Quais meios de pagamento posso usar?",
  faqPaymentMethodsA: "Cada produtor habilita suas opções. A loja pode oferecer Mercado Pago ou PayPal; os meios disponíveis aparecem antes da confirmação. Com PayPal, o produtor coordena o pagamento diretamente e podem ser cobradas taxas do PayPal.",
  faqProducerFeesQ: "Quanto o produtor recebe por uma venda?",
  faqProducerFeesA: "Nos pagamentos processados pelo Mercado Pago, o Mundo Sonoro desconta uma taxa de 1% do valor da venda. O Mercado Pago pode cobrar à parte pelo processamento ou financiamento. O valor líquido pode variar conforme o meio de pagamento e a operação.",
  faqMultipleProducersQ: "Posso pagar beats de vários produtores juntos?",
  faqMultipleProducersA: "Por enquanto, cada checkout corresponde a uma loja e um produtor. Se você escolher produtos de lojas diferentes, conclua uma compra para cada produtor.",
  faqSubscriptionRenewalQ: "A assinatura de produtor renova automaticamente?",
  faqSubscriptionRenewalA: "Não. Cada pagamento cobre um período mensal e não gera cobranças automáticas. Para continuar, o produtor inicia outro pagamento antes ou depois do fim do período atual.",
  supportContact: "Ajuda e contato",
  supportContactHint: "Precisa de ajuda com uma compra, licença, conta ou pagamento? Fale com a gente.",
});
Object.assign(translations.it, {
  transactionGuideKicker: "Comprare e vendere, passo dopo passo",
  transactionGuideTitle: "Sai cosa acquisti e come funziona il pagamento.",
  transactionLicenseTitle: "Scegli una licenza",
  transactionLicenseBody: "Prima di pagare, controlla formato, usi consentiti, limiti e condizioni stabilite dal produttore.",
  transactionPaymentTitle: "Paga nel negozio del produttore",
  transactionPaymentBody: "Il checkout mostra i metodi di pagamento abilitati per quel negozio. Ogni acquisto viene elaborato con un produttore alla volta.",
  transactionDeliveryTitle: "Ricevi i file e il contratto",
  transactionDeliveryBody: "Dopo l’approvazione del pagamento, puoi accedere ai file inclusi e al contratto della licenza. Per i servizi, il produttore consegna entro i tempi pubblicati.",
  sellerEarningsTitle: "Commissioni chiare per i produttori",
  sellerEarningsBody: "Per i pagamenti elaborati da Mercado Pago, la commissione di Mundo Sonoro è l’1% dell’importo della vendita. Mercado Pago può applicare costi di elaborazione o finanziamento separati; il produttore riceve il netto in base al conto e alla transazione.",
  faqLicenseTermsQ: "Cosa include una licenza beat?",
  faqLicenseTermsA: "Ogni produttore definisce le proprie licenze. Prima di pagare, controlla formato, uso commerciale, esclusività, limiti di riproduzioni o video, crediti e condizioni. La licenza accettata viene registrata in un contratto collegato all’acquisto.",
  faqDeliveryQ: "Cosa ricevo dopo l’acquisto?",
  faqDeliveryA: "Per beat e sound kit ricevi i file inclusi nel formato pubblicato e il contratto corrispondente dopo l’approvazione del pagamento. I servizi vengono consegnati secondo tempi e dettagli indicati dal produttore.",
  faqPaymentMethodsQ: "Quali metodi di pagamento posso usare?",
  faqPaymentMethodsA: "Ogni produttore abilita le proprie opzioni. Il negozio può offrire Mercado Pago o PayPal; i metodi disponibili sono mostrati prima della conferma. Con PayPal, il produttore coordina direttamente il pagamento e possono applicarsi commissioni PayPal.",
  faqProducerFeesQ: "Quanto riceve il produttore da una vendita?",
  faqProducerFeesA: "Per i pagamenti elaborati da Mercado Pago, Mundo Sonoro trattiene una commissione dell’1% sull’importo della vendita. Mercado Pago può addebitare separatamente costi di elaborazione o finanziamento. Il netto può variare in base al metodo di pagamento e alla transazione.",
  faqMultipleProducersQ: "Posso pagare insieme beat di più produttori?",
  faqMultipleProducersA: "Per ora, ogni checkout riguarda un negozio e un produttore. Se scegli prodotti di negozi diversi, completa un acquisto separato per ciascun produttore.",
  faqSubscriptionRenewalQ: "L’abbonamento del produttore si rinnova automaticamente?",
  faqSubscriptionRenewalA: "No. Ogni pagamento copre un periodo mensile e non avvia addebiti automatici. Per continuare, il produttore avvia un altro pagamento prima o dopo la fine del periodo attuale.",
  supportContact: "Aiuto e contatti",
  supportContactHint: "Ti serve aiuto con un acquisto, una licenza, un account o un pagamento? Contattaci.",
});
Object.assign(translations.de, {
  transactionGuideKicker: "Kaufen und verkaufen, Schritt für Schritt",
  transactionGuideTitle: "Du weißt, was du kaufst und wie die Zahlung läuft.",
  transactionLicenseTitle: "Lizenz auswählen",
  transactionLicenseBody: "Prüfe vor der Zahlung Format, erlaubte Nutzung, Limits und die vom Produzenten festgelegten Bedingungen.",
  transactionPaymentTitle: "Im Shop des Produzenten bezahlen",
  transactionPaymentBody: "Im Checkout siehst du die für diesen Shop aktivierten Zahlungsmethoden. Jeder Kauf wird jeweils mit einem Produzenten abgewickelt.",
  transactionDeliveryTitle: "Dateien und Vertrag erhalten",
  transactionDeliveryBody: "Nach bestätigter Zahlung erhältst du Zugriff auf die enthaltenen Dateien und den Lizenzvertrag. Services werden innerhalb der angegebenen Frist geliefert.",
  sellerEarningsTitle: "Transparente Gebühren für Produzenten",
  sellerEarningsBody: "Bei Zahlungen über Mercado Pago beträgt die Gebühr von Mundo Sonoro 1 % des Verkaufspreises. Mercado Pago kann zusätzliche Bearbeitungs- oder Finanzierungskosten berechnen; der Produzent erhält den Nettobetrag entsprechend Konto und Transaktion.",
  faqLicenseTermsQ: "Was umfasst eine Beat-Lizenz?",
  faqLicenseTermsA: "Jeder Produzent legt die Lizenzen selbst fest. Prüfe vor der Zahlung Format, kommerzielle Nutzung, Exklusivität, Stream- oder Video-Limits, Namensnennung und Bedingungen. Die akzeptierte Lizenz wird in einem mit dem Kauf verknüpften Vertrag festgehalten.",
  faqDeliveryQ: "Was erhalte ich nach dem Kauf?",
  faqDeliveryA: "Bei Beats und Sound-Kits erhältst du nach bestätigter Zahlung die enthaltenen Dateien im angegebenen Format und den zugehörigen Vertrag. Services werden gemäß Frist und Angaben des Produzenten geliefert.",
  faqPaymentMethodsQ: "Welche Zahlungsmethoden kann ich nutzen?",
  faqPaymentMethodsA: "Jeder Produzent aktiviert seine eigenen Optionen. Ein Shop kann Mercado Pago oder PayPal anbieten; die verfügbaren Methoden werden vor der Bestätigung angezeigt. Bei PayPal stimmt der Produzent die Zahlung direkt ab; PayPal-Gebühren können anfallen.",
  faqProducerFeesQ: "Wie viel erhält der Produzent bei einem Verkauf?",
  faqProducerFeesA: "Bei Zahlungen über Mercado Pago zieht Mundo Sonoro eine Gebühr von 1 % des Verkaufspreises ab. Mercado Pago kann separate Bearbeitungs- oder Finanzierungskosten berechnen. Der Nettobetrag kann je nach Zahlungsmethode und Transaktion variieren.",
  faqMultipleProducersQ: "Kann ich Beats mehrerer Produzenten gemeinsam bezahlen?",
  faqMultipleProducersA: "Derzeit gehört jeder Checkout zu einem Shop und einem Produzenten. Wenn du Produkte aus verschiedenen Shops auswählst, schließt du für jeden Produzenten einen eigenen Kauf ab.",
  faqSubscriptionRenewalQ: "Verlängert sich das Produzenten-Abo automatisch?",
  faqSubscriptionRenewalA: "Nein. Jede Zahlung gilt für einen Monat und löst keine automatischen Abbuchungen aus. Für die Fortsetzung startet der Produzent vor oder nach Ablauf des aktuellen Zeitraums eine weitere Zahlung.",
  supportContact: "Hilfe und Kontakt",
  supportContactHint: "Fragen zu Kauf, Lizenz, Konto oder Zahlung? Schreib uns.",
});
Object.assign(translations.fr, {
  transactionGuideKicker: "Acheter et vendre, étape par étape",
  transactionGuideTitle: "Vous savez ce que vous achetez et comment le paiement fonctionne.",
  transactionLicenseTitle: "Choisissez une licence",
  transactionLicenseBody: "Avant de payer, vérifiez le format, les usages autorisés, les limites et les conditions définies par le producteur.",
  transactionPaymentTitle: "Payez dans la boutique du producteur",
  transactionPaymentBody: "Le paiement affiche les moyens activés pour cette boutique. Chaque achat est effectué auprès d’un seul producteur à la fois.",
  transactionDeliveryTitle: "Recevez les fichiers et le contrat",
  transactionDeliveryBody: "Une fois le paiement approuvé, vous accédez aux fichiers inclus et au contrat de licence. Pour les services, le producteur livre dans le délai indiqué.",
  sellerEarningsTitle: "Des frais clairs pour les producteurs",
  sellerEarningsBody: "Pour les paiements traités par Mercado Pago, les frais de Mundo Sonoro sont de 1 % du montant de la vente. Mercado Pago peut facturer séparément le traitement ou le financement ; le producteur reçoit le montant net selon son compte et la transaction.",
  faqLicenseTermsQ: "Que comprend une licence de beat ?",
  faqLicenseTermsA: "Chaque producteur définit ses licences. Avant de payer, vérifiez le format, l’usage commercial, l’exclusivité, les limites de streams ou de vidéos, les crédits et les conditions. La licence acceptée est enregistrée dans un contrat associé à l’achat.",
  faqDeliveryQ: "Que vais-je recevoir après l’achat ?",
  faqDeliveryA: "Pour les beats et sound kits, vous recevez les fichiers inclus au format indiqué et le contrat correspondant après approbation du paiement. Les services sont livrés selon le délai et les détails fournis par le producteur.",
  faqPaymentMethodsQ: "Quels moyens de paiement puis-je utiliser ?",
  faqPaymentMethodsA: "Chaque producteur active ses propres options. Une boutique peut proposer Mercado Pago ou PayPal ; les moyens disponibles sont affichés avant la confirmation. Avec PayPal, le producteur coordonne le paiement directement et des frais PayPal peuvent s’appliquer.",
  faqProducerFeesQ: "Combien le producteur reçoit-il sur une vente ?",
  faqProducerFeesA: "Pour les paiements traités par Mercado Pago, Mundo Sonoro prélève 1 % du montant de la vente. Mercado Pago peut facturer séparément le traitement ou le financement. Le montant net peut varier selon le moyen de paiement et la transaction.",
  faqMultipleProducersQ: "Puis-je payer des beats de plusieurs producteurs ensemble ?",
  faqMultipleProducersA: "Pour le moment, chaque paiement concerne une boutique et un producteur. Si vous choisissez des produits de différentes boutiques, vous effectuez un achat séparé pour chaque producteur.",
  faqSubscriptionRenewalQ: "L’abonnement producteur se renouvelle-t-il automatiquement ?",
  faqSubscriptionRenewalA: "Non. Chaque paiement couvre un mois et ne déclenche aucun prélèvement automatique. Pour continuer, le producteur effectue un nouveau paiement avant ou après la fin de la période en cours.",
  supportContact: "Aide et contact",
  supportContactHint: "Besoin d’aide pour un achat, une licence, un compte ou un paiement ? Contactez-nous.",
});
Object.assign(translations.es, { faqShowMore: "Mostrar más", confirmRemoveFavorite: "¿Querés quitar este beat de tus favoritos?" });
Object.assign(translations.en, { faqShowMore: "Show more", confirmRemoveFavorite: "Remove this beat from your favorites?" });
Object.assign(translations.pt, { faqShowMore: "Mostrar mais", confirmRemoveFavorite: "Quer remover este beat dos seus favoritos?" });
Object.assign(translations.it, { faqShowMore: "Mostra altro", confirmRemoveFavorite: "Vuoi rimuovere questo beat dai preferiti?" });
Object.assign(translations.de, { faqShowMore: "Mehr anzeigen", confirmRemoveFavorite: "Diesen Beat aus deinen Favoriten entfernen?" });
Object.assign(translations.fr, { faqShowMore: "Afficher plus", confirmRemoveFavorite: "Retirer ce beat de vos favoris ?" });

Object.assign(translations.es, {
  legalContactBody: "Mundo Sonoro es operado por {entity}, CUIT 20-44896809-0, con domicilio en Uruguay 1367, Pilar, Buenos Aires, Argentina. Para consultas, solicitudes de privacidad o reclamos, escribí al correo indicado.",
  producerRefundTitle: "Reclamos y devoluciones de productores",
  producerRefundTerms: "Cada productor debe atender las solicitudes de cancelación y devolución de sus ventas y gestionar los reembolsos que correspondan, de acuerdo con la ley aplicable. Los compradores también pueden contactar a Mundo Sonoro para recibir ayuda con su reclamo. Esto no limita los derechos de los consumidores ni las obligaciones legales de la plataforma.",
});
Object.assign(translations.en, {
  legalContactBody: "Mundo Sonoro is operated by {entity}, tax ID (CUIT) 20-44896809-0, at Uruguay 1367, Pilar, Buenos Aires, Argentina. For questions, privacy requests or complaints, email the address below.",
  producerRefundTitle: "Producer complaints and refunds",
  producerRefundTerms: "Each producer must handle cancellation and refund requests for their sales and arrange refunds where required by applicable law. Buyers may also contact Mundo Sonoro for help with a complaint. This does not limit consumer rights or the platform's legal obligations.",
});
Object.assign(translations.pt, {
  legalContactBody: "Mundo Sonoro é operado por {entity}, CUIT 20-44896809-0, com domicílio em Uruguay 1367, Pilar, Buenos Aires, Argentina. Para dúvidas, solicitações de privacidade ou reclamações, escreva para o endereço abaixo.",
  producerRefundTitle: "Reclamações e reembolsos dos produtores",
  producerRefundTerms: "Cada produtor deve atender aos pedidos de cancelamento e reembolso de suas vendas e providenciar os reembolsos exigidos pela lei aplicável. Compradores também podem entrar em contato com Mundo Sonoro para obter ajuda com uma reclamação. Isso não limita os direitos dos consumidores nem as obrigações legais da plataforma.",
});
Object.assign(translations.it, {
  legalContactBody: "Mundo Sonoro è gestito da {entity}, codice fiscale (CUIT) 20-44896809-0, con domicilio in Uruguay 1367, Pilar, Buenos Aires, Argentina. Per domande, richieste sulla privacy o reclami, scrivi all'indirizzo indicato.",
  producerRefundTitle: "Reclami e rimborsi dei produttori",
  producerRefundTerms: "Ogni produttore deve gestire le richieste di cancellazione e rimborso relative alle proprie vendite e provvedere ai rimborsi previsti dalla legge applicabile. Gli acquirenti possono anche contattare Mundo Sonoro per assistenza con un reclamo. Ciò non limita i diritti dei consumatori né gli obblighi legali della piattaforma.",
});
Object.assign(translations.de, {
  legalContactBody: "Mundo Sonoro wird von {entity}, Steuernummer (CUIT) 20-44896809-0, Uruguay 1367, Pilar, Buenos Aires, Argentinien, betrieben. Für Fragen, Datenschutzanfragen oder Beschwerden schreiben Sie an die angegebene E-Mail-Adresse.",
  producerRefundTitle: "Beschwerden und Rückerstattungen der Produzenten",
  producerRefundTerms: "Jeder Produzent bearbeitet Stornierungs- und Rückerstattungsanfragen für seine Verkäufe und veranlasst die nach geltendem Recht erforderlichen Rückerstattungen. Käufer können sich bei Beschwerden auch an Mundo Sonoro wenden. Verbraucherrechte und gesetzliche Pflichten der Plattform bleiben unberührt.",
});
Object.assign(translations.fr, {
  legalContactBody: "Mundo Sonoro est exploité par {entity}, identifiant fiscal (CUIT) 20-44896809-0, domicilié au Uruguay 1367, Pilar, Buenos Aires, Argentine. Pour toute question, demande relative à la confidentialité ou réclamation, écrivez à l'adresse indiquée.",
  producerRefundTitle: "Réclamations et remboursements des producteurs",
  producerRefundTerms: "Chaque producteur traite les demandes d'annulation et de remboursement liées à ses ventes et effectue les remboursements prévus par la loi applicable. Les acheteurs peuvent aussi contacter Mundo Sonoro pour obtenir de l'aide concernant une réclamation. Cela ne limite pas les droits des consommateurs ni les obligations légales de la plateforme.",
});

Object.assign(translations.es, { savedSearchSyncError: 'No se pudieron sincronizar las búsquedas guardadas.', saveCurrentSearchHint: 'Guardá tu búsqueda actual para volver a usarla.' });
Object.assign(translations.en, { savedSearchSyncError: 'Could not sync saved searches.', saveCurrentSearchHint: 'Save your current search to use it again.' });
Object.assign(translations.pt, { savedSearchSyncError: 'Não foi possível sincronizar as buscas salvas.', saveCurrentSearchHint: 'Salve sua busca atual para usá-la novamente.' });
Object.assign(translations.it, { savedSearchSyncError: 'Impossibile sincronizzare le ricerche salvate.', saveCurrentSearchHint: 'Salva la ricerca attuale per usarla di nuovo.' });
Object.assign(translations.de, { savedSearchSyncError: 'Gespeicherte Suchen konnten nicht synchronisiert werden.', saveCurrentSearchHint: 'Speichere deine Suche, um sie erneut zu verwenden.' });
Object.assign(translations.fr, { savedSearchSyncError: 'Impossible de synchroniser les recherches enregistrées.', saveCurrentSearchHint: 'Enregistrez votre recherche pour la réutiliser.' });
Object.assign(translations.es, { resetForgot: '¿Olvidaste tu contraseña?', resetNewPassword: 'Nueva contraseña', resetSubmit: 'Restablecer contraseña' });
Object.assign(translations.en, { resetForgot: 'Forgot your password?', resetNewPassword: 'New password', resetSubmit: 'Reset password' });
Object.assign(translations.pt, { resetForgot: 'Esqueceu sua senha?', resetNewPassword: 'Nova senha', resetSubmit: 'Redefinir senha' });
Object.assign(translations.it, { resetForgot: 'Hai dimenticato la password?', resetNewPassword: 'Nuova password', resetSubmit: 'Reimposta password' });
Object.assign(translations.de, { resetForgot: 'Passwort vergessen?', resetNewPassword: 'Neues Passwort', resetSubmit: 'Passwort zurücksetzen' });
Object.assign(translations.fr, { resetForgot: 'Mot de passe oublié ?', resetNewPassword: 'Nouveau mot de passe', resetSubmit: 'Réinitialiser le mot de passe' });
Object.assign(translations.es, { kitContract: 'Ver contrato' });
Object.assign(translations.en, { kitContract: 'View contract' });
Object.assign(translations.pt, { kitContract: 'Ver contrato' });
Object.assign(translations.it, { kitContract: 'Vedi contratto' });
Object.assign(translations.de, { kitContract: 'Vertrag ansehen' });
Object.assign(translations.fr, { kitContract: 'Voir le contrat' });

export function LanguageProvider({ children, initialLanguage }: { children: ReactNode; initialLanguage: Language }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const changeLanguage = useCallback((next: Language) => {
    setLanguage(next);
    document.cookie = `mundo-sonoro-language=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("mundo-sonoro-language", next);
    } catch {
      // The cookie still stores the preference when local storage is unavailable.
    }
  }, []);
  const value = useMemo(
    () => ({
      language,
      setLanguage: changeLanguage,
      t: (key: string, fallback?: string) => resolveTranslation(language, key, fallback),
    }),
    [changeLanguage, language],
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
      <span className="sr-only">{t("language",)}</span>
      <select
        aria-label={t("language",)}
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

Object.assign(translations.es, {
  "simpleBuyingSteps": "Escuchá el preview → elegí una licencia → pagá y descargá tus archivos.",
  "advancedDiscovery": "Más filtros y recomendaciones",
  "simpleDiscovery": "Volver a la búsqueda simple"
});

Object.assign(translations.en, {
  "simpleBuyingSteps": "Listen to the preview → choose a license → pay and download your files.",
  "advancedDiscovery": "More filters and recommendations",
  "simpleDiscovery": "Back to simple search"
});

Object.assign(translations.pt, {
  "simpleBuyingSteps": "Ouça a prévia → escolha uma licença → pague e baixe seus arquivos.",
  "advancedDiscovery": "Mais filtros e recomendações",
  "simpleDiscovery": "Voltar à busca simples"
});

Object.assign(translations.it, {
  "simpleBuyingSteps": "Ascolta l’anteprima → scegli una licenza → paga e scarica i file.",
  "advancedDiscovery": "Altri filtri e consigli",
  "simpleDiscovery": "Torna alla ricerca semplice"
});

Object.assign(translations.de, {
  "simpleBuyingSteps": "Hör dir die Vorschau an → wähle eine Lizenz → bezahle und lade deine Dateien herunter.",
  "advancedDiscovery": "Weitere Filter und Empfehlungen",
  "simpleDiscovery": "Zur einfachen Suche"
});

Object.assign(translations.fr, {
  "simpleBuyingSteps": "Écoutez l’aperçu → choisissez une licence → payez et téléchargez vos fichiers.",
  "advancedDiscovery": "Plus de filtres et de recommandations",
  "simpleDiscovery": "Revenir à la recherche simple"
});

Object.assign(translations.es, {"acceptRightsBeforeContinue": "Aceptá el resumen de derechos antes de continuar."});

Object.assign(translations.en, {"acceptRightsBeforeContinue": "Accept the rights summary before continuing."});

Object.assign(translations.pt, {"acceptRightsBeforeContinue": "Aceite o resumo de direitos antes de continuar."});

Object.assign(translations.it, {"acceptRightsBeforeContinue": "Accetta il riepilogo dei diritti prima di continuare."});

Object.assign(translations.de, {"acceptRightsBeforeContinue": "Akzeptiere die Rechteübersicht, bevor du fortfährst."});

Object.assign(translations.fr, {"acceptRightsBeforeContinue": "Acceptez le résumé des droits avant de continuer."});

Object.assign(translations.es, {"purchasePaymentPending": "El pago todavía no está aprobado. Los archivos se habilitan después de la confirmación.", "purchasePaymentFailed": "El pago fue rechazado o cancelado. Esta compra no habilita descargas.", "purchasePaymentRefunded": "El pago fue reembolsado o revertido. Las descargas están deshabilitadas.", "purchaseRecheckPayment": "Consultar el estado del pago"});

Object.assign(translations.en, {"purchasePaymentPending": "Payment has not been approved yet. Files become available after confirmation.", "purchasePaymentFailed": "Payment was rejected or cancelled. Downloads are not available for this purchase.", "purchasePaymentRefunded": "Payment was refunded or reversed. Downloads are disabled.", "purchaseRecheckPayment": "Check payment status"});

Object.assign(translations.pt, {"purchasePaymentPending": "O pagamento ainda não foi aprovado. Os arquivos ficam disponíveis após a confirmação.", "purchasePaymentFailed": "O pagamento foi rejeitado ou cancelado. Esta compra não libera downloads.", "purchasePaymentRefunded": "O pagamento foi reembolsado ou revertido. Os downloads estão desativados.", "purchaseRecheckPayment": "Consultar status do pagamento"});

Object.assign(translations.it, {"purchasePaymentPending": "Il pagamento non è ancora approvato. I file saranno disponibili dopo la conferma.", "purchasePaymentFailed": "Il pagamento è stato rifiutato o annullato. I download non sono disponibili.", "purchasePaymentRefunded": "Il pagamento è stato rimborsato o stornato. I download sono disabilitati.", "purchaseRecheckPayment": "Controlla lo stato del pagamento"});

Object.assign(translations.de, {"purchasePaymentPending": "Die Zahlung wurde noch nicht bestätigt. Die Dateien werden nach der Bestätigung freigeschaltet.", "purchasePaymentFailed": "Die Zahlung wurde abgelehnt oder storniert. Für diesen Kauf sind keine Downloads verfügbar.", "purchasePaymentRefunded": "Die Zahlung wurde erstattet oder zurückgebucht. Downloads sind deaktiviert.", "purchaseRecheckPayment": "Zahlungsstatus prüfen"});

Object.assign(translations.fr, {"purchasePaymentPending": "Le paiement n’est pas encore approuvé. Les fichiers seront disponibles après confirmation.", "purchasePaymentFailed": "Le paiement a été refusé ou annulé. Les téléchargements ne sont pas disponibles.", "purchasePaymentRefunded": "Le paiement a été remboursé ou annulé. Les téléchargements sont désactivés.", "purchaseRecheckPayment": "Vérifier le paiement"});

Object.assign(translations.es, {"coverFor": "Portada de"});

Object.assign(translations.en, {"coverFor": "Cover for"});

Object.assign(translations.pt, {"coverFor": "Capa de"});

Object.assign(translations.it, {"coverFor": "Copertina di"});

Object.assign(translations.de, {"coverFor": "Cover für"});

Object.assign(translations.fr, {"coverFor": "Pochette de"});

Object.assign(translations.es, {
  "digitalFilesFormat": "ZIP / archivos digitales",
  "customServiceLicense": "Servicio personalizado",
  "privateServiceDelivery": "Entrega privada dentro de Mundo Sonoro",
  "futureParticipationSummary": "Participación futura: {profit}% de ganancias y {publishing}% de publishing.",
  "royaltyFreeSummary": "Licencia royalty-free: sin participación futura.",
  "temporarilyUnavailable": "No pudimos cargar esta página. Intentá nuevamente.",
  "retryPage": "Reintentar"
});

Object.assign(translations.en, {
  "digitalFilesFormat": "ZIP / digital files",
  "customServiceLicense": "Custom service",
  "privateServiceDelivery": "Private delivery within Mundo Sonoro",
  "futureParticipationSummary": "Future participation: {profit}% profit share and {publishing}% publishing share.",
  "royaltyFreeSummary": "Royalty-free license: no future participation.",
  "temporarilyUnavailable": "We could not load this page. Please try again.",
  "retryPage": "Try again"
});

Object.assign(translations.pt, {
  "digitalFilesFormat": "ZIP / arquivos digitais",
  "customServiceLicense": "Serviço personalizado",
  "privateServiceDelivery": "Entrega privada no Mundo Sonoro",
  "futureParticipationSummary": "Participação futura: {profit}% dos lucros e {publishing}% de publishing.",
  "royaltyFreeSummary": "Licença royalty-free: sem participação futura.",
  "temporarilyUnavailable": "Não foi possível carregar esta página. Tente novamente.",
  "retryPage": "Tentar novamente"
});

Object.assign(translations.it, {
  "digitalFilesFormat": "ZIP / file digitali",
  "customServiceLicense": "Servizio personalizzato",
  "privateServiceDelivery": "Consegna privata su Mundo Sonoro",
  "futureParticipationSummary": "Partecipazione futura: {profit}% degli utili e {publishing}% di publishing.",
  "royaltyFreeSummary": "Licenza royalty-free: nessuna partecipazione futura.",
  "temporarilyUnavailable": "Impossibile caricare questa pagina. Riprova.",
  "retryPage": "Riprova"
});

Object.assign(translations.de, {
  "digitalFilesFormat": "ZIP / digitale Dateien",
  "customServiceLicense": "Individueller Service",
  "privateServiceDelivery": "Private Lieferung über Mundo Sonoro",
  "futureParticipationSummary": "Zukünftige Beteiligung: {profit}% Gewinn und {publishing}% Publishing.",
  "royaltyFreeSummary": "Royalty-free-Lizenz: keine zukünftige Beteiligung.",
  "temporarilyUnavailable": "Diese Seite konnte nicht geladen werden. Versuche es erneut.",
  "retryPage": "Erneut versuchen"
});

Object.assign(translations.fr, {
  "digitalFilesFormat": "ZIP / fichiers numériques",
  "customServiceLicense": "Service personnalisé",
  "privateServiceDelivery": "Livraison privée sur Mundo Sonoro",
  "futureParticipationSummary": "Participation future : {profit}% des bénéfices et {publishing}% du publishing.",
  "royaltyFreeSummary": "Licence royalty-free : sans participation future.",
  "temporarilyUnavailable": "Impossible de charger cette page. Réessayez.",
  "retryPage": "Réessayer"
});

Object.assign(translations.es, {
  "apiRequestFailed": "No se pudo completar la operación. Intentá nuevamente.",
  "apiInvalidRequest": "Revisá los datos ingresados e intentá nuevamente.",
  "apiSessionExpired": "No pudimos verificar tu sesión o tus credenciales. Volvé a iniciar sesión.",
  "apiForbidden": "No tenés permisos para realizar esta operación.",
  "apiRateLimited": "Hay demasiadas solicitudes. Esperá un momento y volvé a intentar.",
  "apiPaymentVerifying": "Estamos verificando el pago. No vuelvas a pagar; consultá el estado de tu compra."
});

Object.assign(translations.en, {
  "apiRequestFailed": "The operation could not be completed. Please try again.",
  "apiInvalidRequest": "Check the information you entered and try again.",
  "apiSessionExpired": "We could not verify your session or credentials. Please sign in again.",
  "apiForbidden": "You do not have permission to perform this action.",
  "apiRateLimited": "Too many requests. Please wait a moment and try again.",
  "apiPaymentVerifying": "We are verifying your payment. Do not pay again; check your purchase status."
});

Object.assign(translations.pt, {
  "apiRequestFailed": "Não foi possível concluir a operação. Tente novamente.",
  "apiInvalidRequest": "Confira os dados informados e tente novamente.",
  "apiSessionExpired": "Não foi possível verificar sua sessão ou credenciais. Entre novamente.",
  "apiForbidden": "Você não tem permissão para realizar esta ação.",
  "apiRateLimited": "Muitas solicitações. Aguarde um momento e tente novamente.",
  "apiPaymentVerifying": "Estamos verificando seu pagamento. Não pague novamente; consulte o estado da compra."
});

Object.assign(translations.it, {
  "apiRequestFailed": "Impossibile completare l’operazione. Riprova.",
  "apiInvalidRequest": "Controlla i dati inseriti e riprova.",
  "apiSessionExpired": "Impossibile verificare la sessione o le credenziali. Accedi nuovamente.",
  "apiForbidden": "Non hai il permesso di eseguire questa operazione.",
  "apiRateLimited": "Troppe richieste. Attendi un momento e riprova.",
  "apiPaymentVerifying": "Stiamo verificando il pagamento. Non pagare di nuovo; controlla lo stato dell’acquisto."
});

Object.assign(translations.de, {
  "apiRequestFailed": "Der Vorgang konnte nicht abgeschlossen werden. Versuche es erneut.",
  "apiInvalidRequest": "Prüfe deine Angaben und versuche es erneut.",
  "apiSessionExpired": "Sitzung oder Zugangsdaten konnten nicht bestätigt werden. Melde dich erneut an.",
  "apiForbidden": "Du hast keine Berechtigung für diese Aktion.",
  "apiRateLimited": "Zu viele Anfragen. Warte einen Moment und versuche es erneut.",
  "apiPaymentVerifying": "Wir prüfen deine Zahlung. Bezahle nicht erneut; prüfe den Status deines Kaufs."
});

Object.assign(translations.fr, {
  "apiRequestFailed": "Impossible de terminer l’opération. Réessayez.",
  "apiInvalidRequest": "Vérifiez les informations saisies et réessayez.",
  "apiSessionExpired": "Impossible de vérifier votre session ou vos identifiants. Reconnectez-vous.",
  "apiForbidden": "Vous n’avez pas l’autorisation d’effectuer cette action.",
  "apiRateLimited": "Trop de demandes. Patientez un instant et réessayez.",
  "apiPaymentVerifying": "Nous vérifions votre paiement. Ne payez pas à nouveau ; consultez l’état de votre achat."
});

Object.assign(translations.es, { launchKicker: "Próximo lanzamiento", launchTitle: "Mundo Sonoro sale el 20 de diciembre.", launchDescription: "Dejá tu email para recibir el aviso y confirmar que querés tus 6 meses gratis como productor. La beta tendrá lugar para las primeras 500 cuentas.", launchCountdown: "Cuenta regresiva para el lanzamiento", launchDays: "días", launchHours: "horas", launchMinutes: "minutos", launchSeconds: "segundos", launchBetaLimit: "Beta limitada a {count} cuentas", launchFormEyebrow: "Sumate a la lista", launchFormTitle: "Sé de los primeros en entrar.", launchFormDescription: "Elegí tu perfil y te avisaremos cuando la plataforma esté disponible.", launchEmailPlaceholder: "tu@email.com", launchUserType: "Soy", launchNotifyButton: "Notificame cuando salga", launchSubmitting: "Guardando…", launchSuccess: "Listo: te avisaremos cuando Mundo Sonoro salga.", launchSuccessProducer: "Listo: revisá tu email. Te enviamos el aviso y tu código de 6 meses gratis.", launchSuccessBuyer: "Listo: revisá tu email. Te avisaremos cuando la plataforma esté por salir y cuando esté disponible.", launchDuplicate: "Este email ya está en la lista de espera.", launchDuplicateProducer: "Este email ya está en la lista. Reenviamos tu confirmación y tu código de 6 meses.", launchDuplicateBuyer: "Este email ya está en la lista. Reenviamos la confirmación.", launchEmailError: "Guardamos tu email, pero no pudimos enviar la confirmación. Intentá nuevamente.", launchError: "No pudimos guardar tu email. Intentá nuevamente." });
Object.assign(translations.en, { launchKicker: "Upcoming launch", launchTitle: "Mundo Sonoro launches on December 20.", launchDescription: "Leave your email to get the launch notice and confirm that you want 6 free months as a producer. The beta has room for the first 500 accounts.", launchCountdown: "Launch countdown", launchDays: "days", launchHours: "hours", launchMinutes: "minutes", launchSeconds: "seconds", launchBetaLimit: "Beta limited to {count} accounts", launchFormEyebrow: "Join the list", launchFormTitle: "Be among the first to join.", launchFormDescription: "Choose your profile and we will let you know when the platform is available.", launchEmailPlaceholder: "you@email.com", launchUserType: "I am a", launchNotifyButton: "Notify me at launch", launchSubmitting: "Saving…", launchSuccess: "Done: we will let you know when Mundo Sonoro launches.", launchSuccessProducer: "Done: check your email for the notice and your 6-month free code.", launchSuccessBuyer: "Done: check your email. We will let you know before launch and when the platform is live.", launchDuplicate: "This email is already on the waitlist.", launchDuplicateProducer: "This email is already on the list. We resent your confirmation and 6-month code.", launchDuplicateBuyer: "This email is already on the list. We resent the confirmation.", launchEmailError: "We saved your email, but could not send the confirmation. Please try again.", launchError: "We could not save your email. Please try again." });
Object.assign(translations.pt, { launchKicker: "Próximo lançamento", launchTitle: "O Mundo Sonoro chega em 20 de dezembro.", launchDescription: "Deixe seu email para receber o aviso e confirmar que deseja 6 meses grátis como produtor. A beta terá espaço para as primeiras 500 contas.", launchCountdown: "Contagem regressiva para o lançamento", launchDays: "dias", launchHours: "horas", launchMinutes: "minutos", launchSeconds: "segundos", launchBetaLimit: "Beta limitada a {count} contas", launchFormEyebrow: "Entre na lista", launchFormTitle: "Esteja entre as primeiras pessoas.", launchFormDescription: "Escolha seu perfil e avisaremos quando a plataforma estiver disponível.", launchEmailPlaceholder: "seu@email.com", launchUserType: "Eu sou", launchNotifyButton: "Avise-me no lançamento", launchSubmitting: "Salvando…", launchSuccess: "Pronto: avisaremos quando o Mundo Sonoro for lançado.", launchSuccessProducer: "Pronto: verifique seu email. Enviamos o aviso e seu código de 6 meses grátis.", launchSuccessBuyer: "Pronto: verifique seu email. Avisaremos antes do lançamento e quando a plataforma estiver disponível.", launchDuplicate: "Este email já está na lista de espera.", launchDuplicateProducer: "Este email já está na lista. Reenviamos a confirmação e o código de 6 meses.", launchDuplicateBuyer: "Este email já está na lista. Reenviamos a confirmação.", launchEmailError: "Salvamos seu email, mas não foi possível enviar a confirmação. Tente novamente.", launchError: "Não foi possível salvar seu email. Tente novamente." });
Object.assign(translations.it, { launchKicker: "Prossimo lancio", launchTitle: "Mundo Sonoro arriva il 20 dicembre.", launchDescription: "Lascia la tua email per ricevere l’avviso e confermare che vuoi 6 mesi gratuiti come produttore. La beta accoglierà i primi 500 account.", launchCountdown: "Conto alla rovescia del lancio", launchDays: "giorni", launchHours: "ore", launchMinutes: "minuti", launchSeconds: "secondi", launchBetaLimit: "Beta limitata a {count} account", launchFormEyebrow: "Entra nella lista", launchFormTitle: "Sii tra i primi a entrare.", launchFormDescription: "Scegli il tuo profilo e ti avviseremo quando la piattaforma sarà disponibile.", launchEmailPlaceholder: "tu@email.com", launchUserType: "Sono", launchNotifyButton: "Avvisami al lancio", launchSubmitting: "Salvataggio…", launchSuccess: "Fatto: ti avviseremo quando Mundo Sonoro sarà lanciato.", launchSuccessProducer: "Fatto: controlla la tua email. Abbiamo inviato l’avviso e il codice per 6 mesi gratis.", launchSuccessBuyer: "Fatto: controlla la tua email. Ti avviseremo prima del lancio e quando la piattaforma sarà disponibile.", launchDuplicate: "Questa email è già nella lista d’attesa.", launchDuplicateProducer: "Questa email è già nella lista. Abbiamo reinviato la conferma e il codice di 6 mesi.", launchDuplicateBuyer: "Questa email è già nella lista. Abbiamo reinviato la conferma.", launchEmailError: "Abbiamo salvato la tua email, ma non è stato possibile inviare la conferma. Riprova.", launchError: "Non è stato possibile salvare la tua email. Riprova." });
Object.assign(translations.de, { launchKicker: "Nächster Start", launchTitle: "Mundo Sonoro startet am 20. Dezember.", launchDescription: "Hinterlasse deine E-Mail, um über den Start informiert zu werden und 6 kostenlose Monate als Produzent zu bestätigen. Die Beta ist für die ersten 500 Konten offen.", launchCountdown: "Countdown bis zum Start", launchDays: "Tage", launchHours: "Stunden", launchMinutes: "Minuten", launchSeconds: "Sekunden", launchBetaLimit: "Beta auf {count} Konten begrenzt", launchFormEyebrow: "Auf die Liste setzen", launchFormTitle: "Sei von Anfang an dabei.", launchFormDescription: "Wähle dein Profil und wir informieren dich, sobald die Plattform verfügbar ist.", launchEmailPlaceholder: "du@email.com", launchUserType: "Ich bin", launchNotifyButton: "Beim Start benachrichtigen", launchSubmitting: "Wird gespeichert…", launchSuccess: "Fertig: Wir informieren dich zum Start von Mundo Sonoro.", launchSuccessProducer: "Fertig: Prüfe deine E-Mail. Wir haben dir den Hinweis und deinen Code für 6 kostenlose Monate gesendet.", launchSuccessBuyer: "Fertig: Prüfe deine E-Mail. Wir informieren dich vor dem Start und sobald die Plattform verfügbar ist.", launchDuplicate: "Diese E-Mail steht bereits auf der Warteliste.", launchDuplicateProducer: "Diese E-Mail steht bereits auf der Liste. Wir haben die Bestätigung und den 6-Monats-Code erneut gesendet.", launchDuplicateBuyer: "Diese E-Mail steht bereits auf der Liste. Wir haben die Bestätigung erneut gesendet.", launchEmailError: "Wir haben deine E-Mail gespeichert, konnten aber die Bestätigung nicht senden. Bitte versuche es erneut.", launchError: "Deine E-Mail konnte nicht gespeichert werden. Bitte versuche es erneut." });
Object.assign(translations.fr, { launchKicker: "Prochain lancement", launchTitle: "Mundo Sonoro arrive le 20 décembre.", launchDescription: "Laissez votre email pour recevoir l’avis de lancement et confirmer vos 6 mois gratuits en tant que producteur. La bêta accueillera les 500 premiers comptes.", launchCountdown: "Compte à rebours du lancement", launchDays: "jours", launchHours: "heures", launchMinutes: "minutes", launchSeconds: "secondes", launchBetaLimit: "Bêta limitée à {count} comptes", launchFormEyebrow: "Rejoignez la liste", launchFormTitle: "Faites partie des premiers.", launchFormDescription: "Choisissez votre profil et nous vous préviendrons dès que la plateforme sera disponible.", launchEmailPlaceholder: "vous@email.com", launchUserType: "Je suis", launchNotifyButton: "Prévenez-moi au lancement", launchSubmitting: "Enregistrement…", launchSuccess: "C’est fait : nous vous préviendrons au lancement de Mundo Sonoro.", launchSuccessProducer: "C’est fait : consultez votre email. Nous avons envoyé l’avis et votre code pour 6 mois gratuits.", launchSuccessBuyer: "C’est fait : consultez votre email. Nous vous préviendrons avant le lancement et quand la plateforme sera disponible.", launchDuplicate: "Cet email figure déjà sur la liste d’attente.", launchDuplicateProducer: "Cet email figure déjà sur la liste. Nous avons renvoyé la confirmation et le code de 6 mois.", launchDuplicateBuyer: "Cet email figure déjà sur la liste. Nous avons renvoyé la confirmation.", launchEmailError: "Votre email a été enregistré, mais la confirmation n’a pas pu être envoyée. Réessayez.", launchError: "Impossible d’enregistrer votre email. Réessayez." });
