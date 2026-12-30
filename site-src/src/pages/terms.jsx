import LegalPage from "@/components/site/LegalPage";

const SECTIONS = [
  {
    heading: "1. Who we are",
    body: [
      "Hyper9 Media (\"Hyper9\", \"we\", \"us\") is an AI automation agency that designs, builds and maintains automation systems for business owners, starting with hardscape contractors.",
      "These Terms & Conditions govern your use of this website and any services we provide. By using this site or engaging us, you agree to them. If you do not agree, please do not use the site or our services.",
    ],
  },
  {
    heading: "2. What we do",
    body: [
      "We provide consulting, design and implementation services relating to AI automation, workflow integration, lead intake, estimating, documentation, invoicing and related business processes.",
      "Automation depends on third-party software and models. We design systems to be reliable, but we cannot guarantee that a third-party service will always be available, unchanged, or error-free.",
    ],
  },
  {
    heading: "3. Proposals, fees and payment",
    body: [
      "Any scope, timeline or price we discuss before a written proposal is an estimate, not an offer. Work begins only after you accept a written proposal.",
      "- Build fees are invoiced as stated in your proposal, typically in part before work begins and the balance on delivery.",
      "- Ongoing support, monitoring and tuning are billed monthly as described in your proposal.",
      "- Invoices are due within the period stated on the invoice. Late balances may pause active work or support.",
      "- Fees are exclusive of applicable taxes, which you are responsible for.",
    ],
  },
  {
    heading: "4. Your responsibilities",
    body: [
      "To build anything that works, we need accurate information from you: your pricing rules, service area, availability, and access to the accounts involved.",
      "- You are responsible for the accuracy of the business information, pricing and content you give us.",
      "- You are responsible for complying with the laws that apply to your business, including marketing, messaging, privacy and consumer protection rules.",
      "- You are responsible for maintaining your own accounts, credentials and backups, and for reviewing anything the automation sends on your behalf.",
      "- You must have the right to grant us access to any account, data or system you connect.",
    ],
  },
  {
    heading: "5. Third-party tools",
    body: [
      "Our systems connect to third-party platforms such as phone systems, calendars, CRMs, accounting tools and AI model providers. Your use of those platforms is governed by their own terms and privacy policies.",
      "We are not responsible for changes, outages, pricing changes, or discontinued features in third-party tools. If a dependency changes materially, we will tell you what it means and what it would take to adapt.",
    ],
  },
  {
    heading: "6. No guarantee of results",
    body: [
      "We build systems designed to save time and reduce missed opportunities. We do not guarantee any specific increase in revenue, number of leads, close rate, ranking, or time saved.",
      "Any example, illustration or calculator on this website is illustrative only. Your results depend on your market, your pricing, your team and how the system is used.",
    ],
  },
  {
    heading: "7. Intellectual property",
    body: [
      "You own your business data, your content, and the accounts connected to your systems.",
      "We own the underlying frameworks, templates, prompts and code libraries we use to build automations. On full payment, you receive a perpetual licence to use the specific configurations we built for you, for your own business.",
      "You may not resell, sublicense or redistribute our frameworks or templates as a competing service.",
    ],
  },
  {
    heading: "8. Confidentiality and data",
    body: [
      "Each of us may receive information the other treats as confidential. We will use your information only to deliver the services and will not disclose it except to service providers who need it to deliver those services, or where required by law.",
      "Our handling of personal information is described in our Privacy Policy.",
    ],
  },
  {
    heading: "9. Term, cancellation and termination",
    body: [
      "Project engagements run until the scope in the proposal is delivered. Monthly support continues month to month unless either party gives written notice before the next billing date.",
      "Either party may terminate for material breach that is not fixed within 14 days of written notice. On termination, you pay for work performed and costs committed up to that date.",
      "On request, we will hand over documentation and access instructions for the systems we built for you.",
    ],
  },
  {
    heading: "10. Limitation of liability",
    body: [
      "To the maximum extent permitted by law, Hyper9 Media is not liable for indirect, incidental, special, consequential or punitive damages, or for lost profits, lost revenue, lost data or business interruption.",
      "Our total liability arising out of or related to the services is limited to the fees you paid us in the three months before the event giving rise to the claim.",
      "Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    heading: "11. Website use",
    body: [
      "This website is provided as is. We may change, suspend or remove any part of it at any time.",
      "You agree not to misuse the site, attempt to gain unauthorised access, scrape it at scale, or submit false information through our forms.",
    ],
  },
  {
    heading: "12. Changes to these terms",
    body: [
      "We may update these terms from time to time. The version published on this page, with its date, is the current version. Material changes will apply to new engagements; work already underway is governed by the terms in place when it began.",
    ],
  },
  {
    heading: "13. Governing law",
    body: [
      "These terms are governed by the laws of the state in which Hyper9 Media is registered in the United States, without regard to conflict of law rules. Disputes will be handled in the courts of that state.",
      "If any provision is found unenforceable, the rest remains in effect.",
    ],
  },
  {
    // Keep in line with the RingCentral 10DLC registration.
    heading: "14. SMS terms of service",
    body: [
      "By giving Hyper9 Media LLC your mobile number and agreeing to receive texts (for example, when scheduling a call through us or through a booking page we operate on behalf of a loan officer client), you agree to receive SMS messages from Hyper9 Media LLC about that appointment: confirmations, reminders, and rescheduling notices. We do not send marketing or promotional texts.",
      "- Message frequency varies (typically 1–4 messages per scheduled appointment).",
      "- Message and data rates may apply.",
      "- To opt out at any time, text STOP. You will receive one final message confirming your opt-out.",
      "- For assistance, text HELP, email bryan@hyper9media.com, or visit our website at https://www.hyper9media.com.",
      "- Consent to receive texts is not a condition of any purchase or service. Carriers are not liable for delayed or undelivered messages.",
      "Visit https://hyper9media.com/privacy-policy for our Privacy Policy and https://hyper9media.com/terms-of-service for these Terms of Service.",
    ],
  },
  { heading: "Contact", body: [], email: "bryan@hyper9media.com" },
];

export const head = {
  title: "Terms & Conditions — Hyper9 Media",
  description:
    "The terms that govern use of the Hyper9 Media website and our AI automation services.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      updated="December 29, 2026"
      intro="These terms cover your use of the Hyper9 Media website and the automation services we provide. Plain language where we can manage it, precise language where it matters."
      sections={SECTIONS}
    />
  );
}