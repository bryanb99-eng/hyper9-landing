import LegalPage from "@/components/site/LegalPage";

const SECTIONS = [
  {
    heading: "1. Overview",
    body: [
      "Hyper9 Media builds AI automation for business owners. This policy explains what information we collect through this website and in the course of providing our services, why we collect it, and what you can do about it.",
    ],
  },
  {
    heading: "2. Information you give us",
    body: [
      "When you request an audit or contact us, we collect what you enter in the form:",
      "- Your name, company name, email address and phone number.",
      "- Your trade and the business bottleneck you select.",
      "- Any message or detail you choose to share.",
      "Audit requests and contact messages are delivered to our business email inbox through Web3Forms, a form delivery service that also stores a copy for up to three years. Please do not submit account numbers or sensitive financial information through our forms.",
      "If you engage us, we may also receive business information you give us to build your systems, such as pricing rules, service areas and access to your business accounts.",
    ],
  },
  {
    heading: "3. Information collected automatically",
    body: [
      "Like most websites, our hosting and analytics providers may record technical information when you visit: pages viewed, approximate location derived from your IP address, browser and device type, referring page, and timestamps.",
      "This information is used in aggregate to understand what is working on the site. It is not used to identify you personally.",
    ],
  },
  {
    heading: "4. How we use your information",
    body: [
      "- To reply to your request and prepare your audit.",
      "- To deliver, support and improve the automation services you engage us for.",
      "- To send service messages about your project, and — only if you ask — occasional relevant updates.",
      "- To meet legal, accounting and tax obligations.",
      "We do not sell your personal information, and we do not share it with advertisers.",
    ],
  },
  {
    heading: "5. Who we share it with",
    body: [
      "We share information only with service providers that help us run the business, and only as needed:",
      "- Our website hosting and database provider.",
      "- Email and scheduling tools used to communicate with you.",
      "- The third-party platforms we connect to build your automations, when you have approved that connection.",
      "- Professional advisers and authorities, where required by law.",
    ],
  },
  {
    heading: "6. Cookies and similar technologies",
    body: [
      "The site may use cookies or local storage for basic functionality, such as remembering your form state or measuring aggregate traffic. You can block or clear cookies in your browser settings; parts of the site may behave differently if you do.",
      "We use Google's advertising tag to measure visits that come from our ads. Google may receive technical information such as your IP address and cookie identifiers when the page loads.",
    ],
  },
  {
    heading: "7. How long we keep it",
    body: [
      "Audit requests and correspondence are kept while we are in contact and for a reasonable period afterwards, so we can pick up the conversation if you come back. Records required for tax and accounting are kept as long as the law requires. When information is no longer needed, we delete or anonymise it.",
    ],
  },
  {
    heading: "8. Security",
    body: [
      "We use access controls, encrypted connections and reputable service providers to protect your information. No system is completely secure, so we cannot promise absolute security — but we will tell you promptly if a breach affects your information and we are required to.",
    ],
  },
  {
    heading: "9. Your choices",
    body: [
      "You can ask us to:",
      "- Confirm what personal information we hold about you.",
      "- Correct information that is wrong.",
      "- Delete your information, where we are not required to keep it.",
      "- Stop sending you non-essential email.",
      "Use the contact form on our website to make a request, and we will respond within a reasonable time. Depending on where you live, you may have additional rights under local law; we will honour those that apply.",
    ],
  },
  {
    heading: "10. Children",
    body: [
      "Our services are for businesses. This website is not directed to children, and we do not knowingly collect information from anyone under 16.",
    ],
  },
  {
    heading: "11. Changes to this policy",
    body: [
      "We may update this policy as our services change. The date at the top of this page shows when it was last revised.",
    ],
  },
  {
    // Keep in line with the RingCentral 10DLC registration.
    heading: "12. Text messaging (SMS)",
    body: [
      "If you give us your mobile number (for example, when scheduling a call through us or through a booking page we operate on behalf of a loan officer client) and agree to receive texts, Hyper9 Media LLC may send you text messages about that appointment, such as confirmations, reminders, and rescheduling notices. Message frequency varies, typically 1–4 messages per scheduled appointment. Message and data rates may apply.",
      "Reply STOP at any time to opt out, and you will receive one final message confirming your opt-out. Reply HELP for help, or contact us at bryan@hyper9media.com. Consent to receive texts is not a condition of any purchase or service. Carriers are not liable for delayed or undelivered messages.",
      "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. SMS consent is not shared with third parties. Text messaging originator opt-in data and consent will not be shared with any third parties or affiliates.",
    ],
  },
  { heading: "Contact", body: [], email: "bryan@hyper9media.com" },
];

export const head = {
  title: "Privacy Policy — Hyper9 Media",
  description:
    "What information Hyper9 Media collects, why we collect it, and the choices you have.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="December 29, 2026"
      intro="We collect very little, and only what we need to reply to you and do the work. Here is exactly what that means."
      sections={SECTIONS}
    />
  );
}