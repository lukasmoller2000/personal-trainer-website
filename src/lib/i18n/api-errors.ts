import type { Locale } from "@/lib/i18n/config";

/** Public API errors stay Danish at the source; English is a display translation. */
const EN_API_ERRORS: Record<string, string> = {
  "For mange forsøg. Vent et øjeblik, og prøv igen.": "Too many attempts. Wait a moment and try again.",
  "Ugyldig forespørgsel": "Invalid request",
  "Udfyld alle påkrævede felter": "Please fill in all required fields",
  "Ugyldig email": "Invalid email",
  "Ugyldigt telefonnummer": "Invalid phone number",
  "Bemærkningen er for lang": "The note is too long",
  "Ukendt ydelse": "Unknown service",
  "Vælg dato og tidspunkt for din træning": "Choose a date and time for your session",
  "Tidspunktet er ikke ledigt": "That time is no longer available",
  "Kunne ikke sende booking. Prøv igen, eller skriv direkte.":
    "Could not send the booking. Try again, or write directly.",
  "Dato mangler": "Date is missing",
  "Kunne ikke starte betaling": "Could not start payment",
  "Betalingen er allerede gennemført": "This payment has already been completed",
  "Betaling er ikke aktiveret endnu": "Payment is not enabled yet",
  "Kunne ikke starte betaling. Prøv igen.": "Could not start payment. Please try again.",
  "Angiv fødselsår": "Enter your year of birth",
  "Ugyldigt klippekort": "Invalid clip card",
  "Klippekortet blev ikke fundet": "Clip card not found",
  "Kunne ikke booke. Prøv igen.": "Could not book. Please try again.",
  "Kunne ikke sende. Prøv igen, eller skriv direkte.":
    "Could not send. Try again, or write directly.",
  "Session mangler": "Session is missing",
  "Klippekortet er udløbet": "This clip card has expired",
  "Klippekortet er ikke aktivt": "This clip card is not active",
  "Ingen træninger tilbage": "No sessions remaining",
  "Hvis der er et aktivt klippekort på denne mail, sender vi et link til at booke.":
    "If there is an active clip card on this email, we will send a booking link.",
  "Denne ydelse kan ikke betales online endnu. Send en forespørgsel i stedet.":
    "This service cannot be paid online yet. Send an inquiry instead.",
  "Bekræft, at du ønsker at ydelsen kan begynde, før fortrydelsesfristen er udløbet.":
    "Confirm that you want the service to start before the withdrawal period ends.",
  "Hvis du skriver om helbred (fx skade, sygdom, medicin eller smerte), skal du enten sætte kryds i samtykket eller fjerne de oplysninger.":
    "If you write about health (for example injury, illness, medication, or pain), either tick the consent box or remove that information.",
  "Kun en bekræftet PT-session kan betales her": "Only a confirmed PT session can be paid here",
  "Tiden er ikke bekræftet endnu": "This time is not confirmed yet",
  "Denne træning er allerede betalt": "This session is already paid",
  "Betaling er allerede i gang. Prøv igen om et øjeblik.":
    "Payment is already in progress. Try again in a moment.",
  "Bookingen mangler dato og tid": "The booking is missing a date and time",
  "Denne tid er ikke længere tilgængelig": "This time is no longer available",
  "Betalingslinket mangler": "The payment link is missing",
  "Linket er ugyldigt.": "This link is invalid.",
  "Betalingslinket er udløbet. Skriv til mig, så sender jeg et nyt.":
    "The payment link has expired. Write to me and I will send a new one.",
  "Live Stripe-nøgler er afvist. Kun test-nøgler er tilladt.":
    "Live Stripe keys were rejected. Only test keys are allowed.",
  "Stripe test-nøgler er afvist i live-mode. Brug sk_live_ og pk_live_.":
    "Stripe test keys were rejected in live mode. Use sk_live_ and pk_live_.",
  "Stripe test-nøgler mangler": "Stripe test keys are missing",
  "Stripe live-nøgler mangler": "Stripe live keys are missing",
  "Stripe-nøglerne er ugyldige. Brug sk_test_ og pk_test_.":
    "The Stripe keys are invalid. Use sk_test_ and pk_test_.",
  "Stripe-nøglerne er ugyldige. Brug sk_live_ og pk_live_.":
    "The Stripe keys are invalid. Use sk_live_ and pk_live_.",
};

export function translateApiError(message: string, locale: Locale): string {
  if (locale !== "en") return message;
  if (EN_API_ERRORS[message]) return EN_API_ERRORS[message];

  const missingPrefix = "Betaling er ikke aktiveret endnu. Mangler: ";
  if (message.startsWith(missingPrefix)) {
    return `Payment is not enabled yet. Missing: ${message.slice(missingPrefix.length)}`;
  }

  const formDown = message.match(
    /^Formularen er midlertidigt ude af drift\. Skriv direkte til (.+)\.$/
  );
  if (formDown) {
    return `The form is temporarily unavailable. Write directly to ${formDown[1]}.`;
  }

  return message;
}
