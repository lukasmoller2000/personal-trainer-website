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
import { ENGLISH_ONLINE_COACHING_PRICE_USD } from "@/lib/i18n/catalog";
import type { PrivacyCopy, TermsCopy } from "@/lib/legal";

function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getEnglishTermsCopy(): TermsCopy {
  const company = getCompanyConfig();
  const hours = getCancellationHours();
  const clipMonths = getClipExpiryMonths();
  const refundPolicy = getRefundPolicy();
  const withdrawalDays = getWithdrawalPeriodDays();
  const onlinePrice = ENGLISH_ONLINE_COACHING_PRICE_USD;
  const refund =
    refundPolicy === DEFAULT_REFUND_POLICY
      ? "Refunds are assessed from the customer's statutory rights and the agreed cancellation terms."
      : refundPolicy;

  return {
    companyName: company.name,
    tradeName: "Online Coaching",
    cvr: company.cvr,
    address: company.address,
    email: company.email,
    phone: company.phone,
    trainingVenue: "Online",
    trainingAddress: "Worldwide",
    sessionPrice: onlinePrice,
    sessionMemberPrice: onlinePrice,
    packPrice: onlinePrice,
    packMemberPrice: onlinePrice,
    packPerSession: onlinePrice,
    onlinePrice,
    paymentsEnabled: isPaymentsEnabledByFlag(),
    cancellationHours: hours,
    clipExpiryMonths: clipMonths,
    withdrawalDays,
    inquiryNotAgreement:
      "An application is not a final agreement. The start is agreed only after I have confirmed it.",
    prices: `1:1 Online Coaching costs ${formatUsd(onlinePrice)} per month. The price you see is the price that applies to the service. Prices on the English site are shown in US dollars (USD).`,
    memberPrice:
      "The English offer is 1:1 Online Coaching only. There is no gym-member price on this version of the site.",
    payment:
      "Online Coaching is currently an application. We agree the start and payment details when I get back to you. If card payment is used, Stripe processes the payment details. The site does not store full card details.",
    booking:
      "Online Coaching is sent as an application. You do not pick a gym time — the start is agreed later.",
    cancellation: `Online Coaching is cancelled by the end of the month. Write to ${company.email} or call ${company.phone}. An unconfirmed application is not a started programme.`,
    lateCancel:
      "If you cancel Online Coaching, the programme ends at the end of the current month unless we agree otherwise. This does not affect your mandatory consumer rights.",
    noShow:
      "Missed check-ins do not by themselves end the programme. Write to me if you need to move a check-in. This does not affect your mandatory consumer rights.",
    clipCard:
      "Online Coaching does not use clip cards. Access is the ongoing monthly programme after we agree a start.",
    clipExpiry: "The programme runs month to month.",
    refund,
    withdrawal: `For online purchases of services, you generally have a ${withdrawalDays}-day right of withdrawal under the Danish Consumer Contracts Act. The right of withdrawal does not automatically lapse because the service begins. If you want a paid service to start before the withdrawal period ends, that must happen at your explicit request. Any consent and information about this is collected in the purchase flow if required — it is not assumed automatically. This is not a waiver of the right of withdrawal.`,
    online:
      "Online Coaching is currently sent as an application. The programme is described as an ongoing monthly programme that is cancelled by the end of the month. Cancellation is done by writing or calling. No subscription with automatic renewal is sold on the site now. If an ongoing subscription is later sold online, the customer must have a real way to cancel online.",
    onlineCancelRequiredIfSubscription: ONLINE_CANCEL_REQUIRED_IF_SUBSCRIPTION,
    sessionDuration:
      "Online Coaching is 1:1 and ongoing. We start from your goals and level and work on technique, strength, and a clear plan going forward.",
    sessionNotAPromise: "This is not a promise of a specific physique or timeline.",
    healthDisclaimer:
      "Online coaching is not medical advice and does not replace examination or treatment by a doctor or other healthcare professional. Tell me about injuries, illness, or other health issues that may affect training, so I can adapt the programme. If you are unsure whether the activity is safe for you, ask a doctor or other relevant healthcare professional before you start. If you experience serious discomfort or pain, stop training and seek relevant help.",
    liability:
      "I may pause coaching due to illness or force majeure and will then offer a fair continuation. This does not affect your mandatory consumer rights.",
  };
}

export function getEnglishPrivacyCopy(): PrivacyCopy {
  const company = getCompanyConfig();

  return {
    companyName: company.name,
    tradeName: "Online Coaching",
    cvr: company.cvr,
    address: company.address,
    email: company.email,
    phone: company.phone,
    trainingVenue: "Online",
    trainingAddress: "Worldwide",
    controller: `${company.name} (Online Coaching) is the data controller for the personal data you provide via the website, including the contact form and coaching application.`,
    venueNote: "1:1 Online Coaching is delivered online, worldwide.",
    processingIntro:
      "When you write or apply via the site, we process the information needed to reply to you and arrange coaching.",
    contactAndBooking:
      "When you write via the contact form, we collect name, email, phone number, and your message. When you send a coaching application, we collect name, email, phone number, your goal, and any notes. That is an application, not a confirmed start.",
    healthData:
      "We do not collect CPR numbers and do not have dedicated health fields. You can write your goal and any notes in the application and a free message in the contact form. If you write about injuries, illness, medication, weight, diet, or other health matters, that may be health information (special categories of personal data).",
    healthGate:
      "An automatic keyword check is only an extra safeguard. It is not a complete classification of health information and does not replace consent, guidance, or minimisation. The check catches obvious health and medical terms (for example injury, illness, medication, diagnosis, and pain) and a few clinical weight/diet terms. Ordinary training goals such as weight loss, losing fat, or getting in shape are not treated as special categories by the automatic check. You are still asked not to write health information without consent.",
    healthUse:
      "Such information is used only if it is necessary to adapt training or coaching, and only if you have given separate, explicit consent in the form. Consent is voluntary and is not tied to terms of sale, the right of withdrawal, or marketing. We do not use it for marketing, profiling, or other purposes. Year of birth is collected only if it is enabled for VAT reasons.",
    hosting:
      "Enquiries are sent with Resend as email so Lukas can reply. Notifications land in the Gmail inbox set as the contact email. The website is hosted by Vercel, which may process technical information (for example IP address and server logs) needed to show the site. If a database is connected, enquiries, applications, contact messages, and order information may also be stored in PostgreSQL at Neon. Without a database, enquiries are sent only as email.",
    payment:
      "If payment is collected, it can be made via Stripe. Stripe processes your payment details. The site does not store full card details. Relevant order and payment information may be stored for bookkeeping, documentation, and to deliver the service.",
    membership:
      "The English site does not check gym membership. Coaching applications do not use a member-price lookup.",
    purpose:
      "The information is used to answer your enquiry, follow up on the application, and deliver online coaching. If a database is connected, it is used to keep track of enquiries and applications. We do not use the information for newsletters unless you ask for that yourself.",
    purposePayment:
      "The information is also used to complete purchases, send confirmation, and document payment if a payment is collected.",
    legalBasis:
      "Ordinary personal data is processed to fulfil or prepare an agreement with you (GDPR art. 6(1)(b)) and for bookkeeping where the law requires it (art. 6(1)(c)). Health information you write yourself is processed only to adapt training or coaching — not for other purposes. The special basis is your explicit consent (GDPR art. 9(2)(a)). Consent is voluntary, shown as a separate checkbox, and is not tied to terms of sale, the right of withdrawal, or marketing.",
    processors:
      "The website is hosted by Vercel. Email is sent with Resend and lands in Gmail so the enquiry can be answered. The database (if connected) is PostgreSQL at Neon. Payment, if collected, is processed by Stripe. Vercel, Resend, Google, and Stripe are providers outside or with processing outside the EU/EEA. They offer data processing agreements.",
    processorItems: [
      "Vercel hosts the website and may process technical information such as IP address and server logs needed to show the site.",
      "Resend sends emails from the site (application and contact messages). This may include name, email, phone, and your message. Notifications land in the Gmail inbox set as the contact email so Lukas can reply. Google may therefore process the same correspondence.",
      "If a database is connected, enquiries, applications, contact messages, and orders are stored in PostgreSQL at Neon. Without a database, enquiries are sent only as email.",
      "Stripe processes payment if a payment is collected. Stripe may process name, email, amount, and payment details. The site does not store full card details — only the order and payment references needed to deliver the service and for bookkeeping.",
      "Vercel, Resend, Google, and Stripe may process data outside or with processing outside the EU/EEA. They offer data processing agreements.",
    ],
    noSale:
      "We do not sell your data. We only share it if it is necessary to deliver the coaching or we are required to by law.",
    retention:
      "Information is kept only as long as needed to reply, deliver the service, or comply with the law. There is no automatic deletion on the site today; deletion happens on request or in ordinary clean-up.",
    retentionItems: [
      "Contact messages (name, email, phone, and your message) are sent as email. If the database is connected, the message may also be stored there. They are kept as long as needed to reply and follow up, and deleted when there is no longer a practical need, or if you ask.",
      "Application information (name, email, phone, goal, notes, and status) is kept as long as needed to arrange, deliver, and administer the coaching, and until it is no longer needed after the programme ends.",
      "Health information you have written yourself is not kept longer than necessary to adapt training or coaching. There is no automatic deletion period for health information on the site.",
      "Order and payment information needed for bookkeeping (for example name, amount, service, payment status, and payment references) may be kept for 5 years after the end of the financial year they relate to, cf. the Danish Bookkeeping Act. The site does not store full card details.",
      "Technical information at Vercel (for example IP address and server logs) is kept only as long as needed for operation and security at the hosting provider. Emails in the inbox are kept as long as needed for the correspondence.",
      `When there is no longer a practical or legal need, the information is deleted on request or in ordinary clean-up. Write to ${company.email} for access or deletion.`,
    ],
    cookies:
      "The site does not use analytics, advertising, or tracking cookies. There are no Instagram embeds. Internal button events (for example that an application has started) happen as a first-party CustomEvent in your browser and are not sent to advertising or analytics companies. The hosting provider may set technically necessary cookies. Admin login uses an httpOnly cookie that is only set if someone is logged in as admin. Stripe may set cookies on their payment page. Your language choice is stored in localStorage and a first-party cookie so the site can remember Danish or English.",
    rights: `You can request access, rectification, deletion, restriction, data portability, and object. Write to ${company.email}. You can also complain to the Danish Data Protection Agency`,
    healthWithdrawal: `You can withdraw your explicit consent to process health information by writing to ${company.email}. When consent is withdrawn, future processing that relies only on that consent stops. Withdrawal does not affect the lawfulness of processing that took place before consent was withdrawn. The health information is deleted or anonymised when there is no longer another lawful need to keep it. There is no automatic deletion function on the site; write to us so we can handle the request.`,
  };
}
