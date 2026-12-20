import {
  DEFAULT_REFUND_POLICY,
  getCancellationHours,
  getClipExpiryMonths,
  getCompanyConfig,
  getRefundPolicy,
  getWithdrawalPeriodDays,
  isPaymentsEnabledByFlag,
  ONLINE_CANCEL_REQUIRED_IF_SUBSCRIPTION,
} from "@/lib/commerce";
import { getProduct } from "@/lib/products";
import { siteConfig } from "@/lib/utils";
import type { PrivacyCopy, TermsCopy } from "@/lib/legal";


function formatDkk(amount: number) {
  const formatted = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(amount);
  return `${formatted} DKK`;
}

export function getEnglishTermsCopy(): TermsCopy {
  const company = getCompanyConfig();
  const hours = getCancellationHours();
  const clipMonths = getClipExpiryMonths();
  const refundPolicy = getRefundPolicy();
  const withdrawalDays = getWithdrawalPeriodDays();
  const session = getProduct("session");
  const pack = getProduct("pack-5");
  const online = getProduct("online");

  const sessionPrice = session?.price ?? 450;
  const sessionMemberPrice = session?.memberPrice ?? 350;
  const packPrice = pack?.price ?? 1900;
  const packMemberPrice = pack?.memberPrice ?? 1600;
  const packPerSession =
    pack?.price != null && pack.sessions ? Math.round(pack.price / pack.sessions) : 380;
  const onlinePrice = online?.price ?? 799;
  const refund =
    refundPolicy === DEFAULT_REFUND_POLICY
      ? "Refunds are assessed from the customer's statutory rights and the agreed cancellation and clip-card terms."
      : refundPolicy;

  return {
    companyName: company.name,
    tradeName: "Personal training",
    cvr: company.cvr,
    address: company.address,
    email: company.email,
    phone: company.phone,
    trainingVenue: siteConfig.venue,
    trainingAddress: siteConfig.address,
    sessionPrice,
    sessionMemberPrice,
    packPrice,
    packMemberPrice,
    packPerSession,
    onlinePrice,
    paymentsEnabled: isPaymentsEnabledByFlag(),
    cancellationHours: hours,
    clipExpiryMonths: clipMonths,
    withdrawalDays,
    inquiryNotAgreement:
      "A booking enquiry is not a final agreement. The requested time is a request until I have confirmed it. Only when the time is confirmed — and payment is agreed or completed — does the time count as an agreed session.",
    prices: `A single personal training session costs ${formatDkk(sessionPrice)} (VFG member: ${formatDkk(sessionMemberPrice)}). Five sessions cost ${formatDkk(packPrice)} (${formatDkk(packPerSession)} per session; VFG member: ${formatDkk(packMemberPrice)}). Online Coaching costs ${formatDkk(onlinePrice)} per month. The price you see is the price that applies to the service. All prices are billed in Danish kroner (DKK).`,
    memberPrice:
      "The VFG member price requires an active membership at Viborg Fitness Gym. Membership is checked at payment. If membership cannot be confirmed, the standard price applies.",
    payment:
      "Payment can be made via Stripe. Stripe processes your payment details. The site does not store full card details. Relevant order and payment information may be stored for bookkeeping, documentation, and to deliver the service. For a single PT session, you pay via Stripe after I have confirmed the time. Clip cards can be paid directly.",
    booking:
      "Single PT: you request a time at Viborg Fitness Gym. A clip card for 5 sessions is sent without a time — times are booked once the card is active. Online Coaching is sent as an enquiry; the start is agreed later.",
    cancellation: `The ${hours}-hour cancellation rule applies only to confirmed times. Once a time is confirmed, you can cancel or move it free of charge up to ${hours} hours before the start. Write to ${company.email} or call ${company.phone}. An unconfirmed enquiry is not covered by the cancellation rule.`,
    lateCancel: `If you cancel a confirmed PT session with less than ${hours} hours' notice, the session is treated as used as a starting point. For a clip card, one clip is deducted. For a single paid session, payment is generally not refunded. This does not affect your mandatory consumer rights.`,
    noShow: `A no-show for a confirmed PT session is treated on the same starting point as a late cancellation: the session is treated as used. For a clip card, one clip is deducted. For a single paid session, payment is generally not refunded. This does not affect your mandatory consumer rights.`,
    clipCard:
      "When you buy 5 sessions, you receive a clip card with the corresponding balance. Each booked session deducts one clip. You can see how many sessions you have left when you book.",
    clipExpiry: `The clip card is valid for ${clipMonths} months from purchase.`,
    refund,
    withdrawal: `For online purchases of services, you generally have a ${withdrawalDays}-day right of withdrawal under the Danish Consumer Contracts Act. The right of withdrawal does not automatically lapse because the service begins. If you want a paid service to start before the withdrawal period ends, that must happen at your explicit request. Any consent and information about this is collected in the purchase flow if required — it is not assumed automatically. For card payment, we ask you to confirm the request for an early start before you go to payment. This is not a waiver of the right of withdrawal.`,
    online:
      "Online Coaching is currently sent as an enquiry. The programme is described as an ongoing monthly programme that is cancelled by the end of the month. Cancellation is done by writing or calling. No subscription with automatic renewal is sold on the site now. If an ongoing subscription is later sold online, the customer must have a real way to cancel online.",
    onlineCancelRequiredIfSubscription: ONLINE_CANCEL_REQUIRED_IF_SUBSCRIPTION,
    sessionDuration:
      "Sessions are 1:1 and usually last about 60 minutes. We start from your goals and level and work on technique, strength, and a clear plan going forward. I do not train with a stopwatch in my hand — if we are in the middle of an important lift or explanation, we finish it properly, even if we run a little over.",
    sessionNotAPromise:
      "This is not a promise of 75, 90 minutes, or any other free extra training.",
    healthDisclaimer:
      "Personal training and online coaching are not medical advice and do not replace examination or treatment by a doctor or other healthcare professional. Tell me about injuries, illness, or other health issues that may affect training, so I can adapt the programme. If you are unsure whether the activity is safe for you, ask a doctor or other relevant healthcare professional before you start. If you experience serious discomfort or pain, stop training and seek relevant help.",
    liability:
      "I may cancel due to illness or force majeure and will then offer a new time or restore the clip. This does not affect your mandatory consumer rights.",
  };
}

export function getEnglishPrivacyCopy(): PrivacyCopy {
  const company = getCompanyConfig();
  const clipMonths = getClipExpiryMonths();

  return {
    companyName: company.name,
    tradeName: "Personal training",
    cvr: company.cvr,
    address: company.address,
    email: company.email,
    phone: company.phone,
    trainingVenue: siteConfig.venue,
    trainingAddress: siteConfig.address,
    controller: `${company.name} (Personal training) is the data controller for the personal data you provide via the website, including the contact form, booking, and payment.`,
    venueNote: `Personal training takes place at ${siteConfig.venue}, ${siteConfig.address} (training venue — not necessarily the company's business address).`,
    processingIntro:
      "When you write, book, or pay via the site, we process the information needed to reply to you, arrange training, and complete the purchase.",
    contactAndBooking:
      "When you write via the contact form, we collect name, email, phone number, and your message. When you send a booking enquiry — including for online coaching — we collect name, email, phone number, your goal, and any notes. For single PT you can also request a date and time. That is a request, not a confirmed reservation.",
    healthData:
      "We do not collect CPR numbers and do not have dedicated health fields. You can write your goal and any notes in booking and a free message in the contact form. If you write about injuries, illness, medication, weight, diet, or other health matters, that may be health information (special categories of personal data).",
    healthGate:
      "An automatic keyword check is only an extra safeguard. It is not a complete classification of health information and does not replace consent, guidance, or minimisation. The check catches obvious health and medical terms (for example injury, illness, medication, diagnosis, and pain) and a few clinical weight/diet terms. Ordinary training goals such as weight loss, losing fat, or getting in shape are not treated as special categories by the automatic check. You are still asked not to write health information without consent.",
    healthUse:
      "Such information is used only if it is necessary to adapt training or coaching, and only if you have given separate, explicit consent in the form. Consent is voluntary and is not tied to terms of sale, the right of withdrawal, or marketing. We do not use it for marketing, profiling, or other purposes. Year of birth is collected only if it is enabled for VAT reasons.",
    hosting:
      "Enquiries are sent with Resend as email so Lukas can reply. Notifications land in the Gmail inbox set as the contact email. The website is hosted by Vercel, which may process technical information (for example IP address and server logs) needed to show the site. If a database is connected, enquiries, bookings, contact messages, and order information may also be stored in PostgreSQL at Neon. Without a database, enquiries are sent only as email.",
    payment:
      "Payment can be made via Stripe. Stripe processes your payment details. The site does not store full card details. Relevant order and payment information may be stored for bookkeeping, documentation, and to deliver the service.",
    membership:
      "If you may be eligible for the VFG member price, we check whether you have an active membership at Viborg Fitness Gym. The check is server-to-server. We first use your email and may use your phone number as a fallback. We send a request to Viborg Fitness Gym and only receive the answer of whether you are eligible or not. We do not receive the full membership profile. The purpose is only to set the correct price. If the check cannot be completed, the standard price is used.",
    purpose:
      "The information is used to answer your enquiry, follow up on booking, and deliver personal training or online coaching. If a database is connected, it is used to keep track of enquiries, orders and — for an active clip card — balance and a booking link tied to your email. We do not use the information for newsletters unless you ask for that yourself.",
    purposePayment:
      "The information is also used to complete purchases, send confirmation, document payment, and set the correct price if the VFG member price may be relevant.",
    legalBasis:
      "Ordinary personal data is processed to fulfil or prepare an agreement with you (GDPR art. 6(1)(b)) and for bookkeeping where the law requires it (art. 6(1)(c)). Health information you write yourself is processed only to adapt training or coaching — not for other purposes. The special basis is your explicit consent (GDPR art. 9(2)(a)). Consent is voluntary, shown as a separate checkbox, and is not tied to terms of sale, the right of withdrawal, or marketing.",
    processors:
      "The website is hosted by Vercel. Email is sent with Resend and lands in Gmail so the enquiry can be answered. The database (if connected) is PostgreSQL at Neon. Payment is processed by Stripe. If the member price may be relevant, your email — and if needed your phone number — is sent to Viborg Fitness Gym so it can be checked whether you are eligible. Vercel, Resend, Google, and Stripe are providers outside or with processing outside the EU/EEA. They offer data processing agreements.",
    processorItems: [
      "Vercel hosts the website and may process technical information such as IP address and server logs needed to show the site.",
      "Resend sends emails from the site (booking and contact messages). This may include name, email, phone, and your message or booking. Notifications land in the Gmail inbox set as the contact email so Lukas can reply. Google may therefore process the same correspondence.",
      "If a database is connected, enquiries, bookings, contact messages, orders, and clip cards are stored in PostgreSQL at Neon. Without a database, enquiries are sent only as email.",
      "Stripe processes payment. Stripe may process name, email, amount, and payment details. The site does not store full card details — only the order and payment references needed to deliver the service and for bookkeeping.",
      "If the VFG member price may be relevant, we send a server-to-server request to Viborg Fitness Gym. We first use your email and may use your phone number as a fallback. We only receive the answer of whether you are eligible or not — not the full membership profile.",
      "Vercel, Resend, Google, and Stripe may process data outside or with processing outside the EU/EEA. They offer data processing agreements.",
    ],
    noSale:
      "We do not sell your data. We only share it if it is necessary to deliver the training, set the price, or we are required to by law.",
    retention:
      "Information is kept only as long as needed to reply, deliver the service, or comply with the law. There is no automatic deletion on the site today; deletion happens on request or in ordinary clean-up.",
    retentionItems: [
      "Contact messages (name, email, phone, and your message) are sent as email. If the database is connected, the message may also be stored there. They are kept as long as needed to reply and follow up, and deleted when there is no longer a practical need, or if you ask.",
      "Booking information (name, email, phone, goal, notes, requested time, and status) is kept as long as needed to arrange, deliver, and administer the training, and until it is no longer needed after the latest session.",
      `Clip cards (name, email, phone, balance, and booking link) are kept while the card is active. The card is valid for ${clipMonths} months from purchase. After expiry or use-up, the information is kept only as long as needed to document balance and bookings.`,
      "Health information you have written yourself is not kept longer than necessary to adapt training or coaching. There is no automatic deletion period for health information on the site.",
      "Order and payment information needed for bookkeeping (for example name, amount, service, payment status, and payment references) may be kept for 5 years after the end of the financial year they relate to, cf. the Danish Bookkeeping Act. The site does not store full card details.",
      "Technical information at Vercel (for example IP address and server logs) is kept only as long as needed for operation and security at the hosting provider. Emails in the inbox are kept as long as needed for the correspondence.",
      `When there is no longer a practical or legal need, the information is deleted on request or in ordinary clean-up. Write to ${company.email} for access or deletion.`,
    ],
    cookies:
      "The site does not use analytics, advertising, or tracking cookies. There are no Instagram embeds. Internal button events (for example that a booking has started) happen as a first-party CustomEvent in your browser and are not sent to advertising or analytics companies. The hosting provider may set technically necessary cookies. Admin login uses an httpOnly cookie that is only set if someone is logged in as admin. Stripe may set cookies on their payment page. Your language choice is stored in localStorage and a first-party cookie so the site can remember Danish or English.",
    rights: `You can request access, rectification, deletion, restriction, data portability, and object. Write to ${company.email}. You can also complain to the Danish Data Protection Agency`,
    healthWithdrawal: `You can withdraw your explicit consent to process health information by writing to ${company.email}. When consent is withdrawn, future processing that relies only on that consent stops. Withdrawal does not affect the lawfulness of processing that took place before consent was withdrawn. The health information is deleted or anonymised when there is no longer another lawful need to keep it. There is no automatic deletion function on the site; write to us so we can handle the request.`,
  };
}
