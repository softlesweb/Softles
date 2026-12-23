import { Bot, Workflow, UserPlus, CalendarClock, CreditCard, MessageCircle, FileText, BellRing, ShieldCheck, Eye, KeyRound, Wrench } from "lucide-react";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import EditorialHero from "../components/_components/EditorialHero";
import {
  LinkCardsSection,
  ComparisonSection,
  FeatureListSection,
  ProcessSection,
  ProjectsSection,
  BenefitsSection,
  FaqBlock,
} from "../components/service/sections";

export const metadata = {
  title: "Business Automation — AI Automations & Workflow Integrations | SoftLes",
  description:
    "Automate the work your team still does by hand: lead follow-ups, bookings, payments, invoices and WhatsApp replies. Rule-based workflows in n8n, Zapier and Make, plus AI where a step needs judgement.",
  alternates: { canonical: "/automations" },
  openGraph: {
    title: "Business Automation — SoftLes",
    description:
      "Workflow integrations and AI automations that connect your CRM, payments, email and WhatsApp, and keep running without anyone pushing them.",
    url: "https://softles.in/automations",
  },
};

const i20 = { size: 20, strokeWidth: 2 };
const i22 = { size: 22, strokeWidth: 2 };

const kinds = [
  {
    href: "/integrations-automation",
    icon: <Workflow {...i22} />,
    tag: "Rules-based",
    title: "Integrations & Automation",
    desc: "Connect your website, CRM, payments, email and WhatsApp, and let fixed rules move the work along. Built in n8n, Zapier, Make or custom code.",
    bullets: ["CRM, payment & messaging integrations", "Reminders, follow-ups & invoices on schedule", "Failure alerts from day one"],
    cta: "Explore integrations",
  },
  {
    href: "/ai-automation",
    icon: <Bot {...i22} />,
    tag: "Adds judgement",
    title: "AI Automations",
    desc: "For steps a rule can't handle: reading messages, answering questions, sorting leads and drafting replies, with a person in the loop where it matters.",
    bullets: ["Chatbots & WhatsApp assistants", "Lead qualification & document reading", "Human review on anything risky"],
    cta: "Explore AI automations",
  },
];

const compareColumns = [
  { title: "Integrations & Automation", href: "/integrations-automation" },
  { title: "AI Automations", href: "/ai-automation" },
];

const compareRows = [
  {
    label: "Best for",
    values: [
      "Repeatable steps with clear rules: when X happens, do Y",
      "Steps that need reading, writing or a judgement call",
    ],
  },
  {
    label: "Examples",
    values: [
      "New lead → CRM → WhatsApp confirmation → reminder 1 hour before the call",
      "Answering customer questions, sorting enquiries, pulling data out of documents",
    ],
  },
  {
    label: "Predictability",
    values: ["Does exactly the same thing every time", "Very good, with checks and human review where needed"],
  },
  {
    label: "Running costs",
    values: ["Low: tool plan or a small server", "Tool costs plus AI usage per request"],
  },
  {
    label: "Typical timeline",
    values: ["1–4 weeks", "2–6 weeks"],
  },
];

const automate = [
  { icon: <UserPlus {...i20} />, title: "Lead capture & CRM", desc: "Form, ad and WhatsApp leads land in your CRM, tagged and de-duplicated, with the right person notified." },
  { icon: <CalendarClock {...i20} />, title: "Bookings & reminders", desc: "Demo, trial and appointment bookings confirmed instantly, with reminders a day and an hour before." },
  { icon: <MessageCircle {...i20} />, title: "WhatsApp & email follow-ups", desc: "Approved WhatsApp templates and emails sent at the right step, and replies routed back to your team." },
  { icon: <CreditCard {...i20} />, title: "Payments & enrolment", desc: "Payment links, confirmations and onboarding steps that run the moment a payment clears." },
  { icon: <FileText {...i20} />, title: "Invoices & paperwork", desc: "GST invoices, receipts and documents generated and sent without anyone copying numbers across." },
  { icon: <BellRing {...i20} />, title: "Alerts & reports", desc: "Failed steps, stuck leads and daily numbers sent to the people who need them, where they already work." },
];

const steps = [
  { num: "01", title: "Map the process", desc: "We walk through how the work happens today, step by step, and mark what's repetitive, slow or error-prone." },
  { num: "02", title: "Design the flow", desc: "A clear diagram of triggers, rules, messages and hand-offs, agreed with you before anything is built." },
  { num: "03", title: "Build in staging", desc: "Workflows built against test data and test accounts, so nothing touches real customers until it's ready." },
  { num: "04", title: "Test every branch", desc: "Happy paths, missing data, duplicate submissions and failed payments, all tried on purpose." },
  { num: "05", title: "Launch & monitor", desc: "Go-live with error alerts and logs, then tuning once real traffic shows where it can be better." },
];

const benefits = [
  { big: true, stat: "Rules first, AI where it helps", icon: <Wrench {...i20} />, title: "The simplest thing that works", desc: "Most processes only need clear rules. We add AI only to the steps that actually need judgement, so the system stays cheap and predictable." },
  { icon: <Eye {...i20} />, title: "Nothing runs blind", desc: "Every workflow reports its own failures, so a broken step is noticed in minutes, not weeks." },
  { icon: <KeyRound {...i20} />, title: "Your accounts, your data", desc: "Workflows run in your accounts and tools. You own the setup and the data." },
  { icon: <ShieldCheck {...i20} />, title: "Safe for customers", desc: "Approved message templates, rate limits and duplicate checks, so customers never get spammed by a bug." },
  { big: true, stat: "Live client workflows", icon: <Workflow {...i20} />, title: "Built from real operations", desc: "Our automations run real enquiries, trials, payments and enrolments every day, not just demos." },
];

const faqs = [
  { q: "How much time can automation save?", a: "It depends on how often a task happens and how long it takes by hand. A five-minute task done forty times a day is over three hours of someone's day. When we map your process, we list each task with how often it runs, so you can see where the time goes before deciding what to automate." },
  { q: "What's the difference between automation and AI automation?", a: "Automation follows fixed rules: when a form is submitted, add it to the CRM and send a WhatsApp message. AI automation adds a step that reads or writes, like understanding a customer's question or sorting an enquiry. Most businesses start with rules and add AI only where it saves real time." },
  { q: "Which tools do you build with?", a: "Mostly n8n, Zapier and Make, plus custom code when a workflow needs it. We connect CRMs like Zoho and HubSpot, payment gateways like Razorpay and Stripe, Gmail and Outlook, Google Sheets, and WhatsApp through providers like AiSensy and SandeshSetu." },
  { q: "Can you automate WhatsApp messages?", a: "Yes. We use the official WhatsApp Business API through approved providers, with Meta-approved templates for outgoing messages, so your number stays in good standing." },
  { q: "What happens if a step fails?", a: "Every workflow we build sends an alert when something fails, with enough detail to fix it. Where it's safe, steps retry on their own first." },
  { q: "How much does automation cost?", a: "It depends on the number of steps, tools and edge cases. A single focused workflow costs far less than a full lead-to-payment pipeline. After mapping your process, we send a fixed quote." },
];

export default function AutomationsPage() {
  return (
    <main className="bg-page overflow-x-hidden">
      <EditorialHero
        variant="integrations"
        eyebrow="Automations · For saving time"
        thin="We build"
        name="automations"
        mid="that save you"
        fillWord="time."
        sub="Hand the repetitive work to software and get your team's hours back. Leads, bookings, reminders, payments, invoices and WhatsApp follow-ups, running on their own."
        projectsLabel="See our automations"
      />
      <ProjectsSection
        tone="primary"
        eyebrow="Featured Work"
        title="Automations saving time today"
        copy="Real workflows and products that handle enquiries, payments and messages every day, so nobody has to."
        slugs={["iwish-automation", "sandeshsetu", "arttech-lms"]}
      />
      <FeatureListSection
        tone="secondary"
        id="what-we-automate"
        eyebrow="Where the Time Goes"
        title="The work that shouldn't need a person"
        copy="Automations are for saving time. These are the repetitive hand-offs we take off teams' plates most often."
        items={automate}
      />
      <LinkCardsSection
        tone="primary"
        id="services"
        eyebrow="Two Ways We Automate"
        title="Rules, AI, or both"
        copy="Most processes need clear rules. Some steps need judgement. We'll tell you which is which."
        cards={kinds}
      />
      <ComparisonSection
        tone="secondary"
        eyebrow="Compare"
        title="Which kind of automation do you need?"
        copy="A quick side-by-side. Many projects use both: rules for the flow, AI for one or two steps."
        columns={compareColumns}
        rows={compareRows}
      />
      <ProcessSection
        tone="primary"
        title="How we automate a process"
        copy="Five steps, from mapping how the work happens today to a monitored workflow in production."
        steps={steps}
      />
      <BenefitsSection
        tone="secondary"
        title="Why automate with SoftLes"
        copy="Automation should save time without creating new problems. That's how we build it."
        items={benefits}
      />
      <FaqBlock copy="What most people ask before automating a process." faqs={faqs} />
      <ContactSection />      <Footer />
    </main>
  );
}
