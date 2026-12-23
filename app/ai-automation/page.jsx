import { Bot, MessageCircle, Workflow, FileSearch, Inbox, Clock, Repeat, MessagesSquare, UserCheck, Lock, Wallet, Activity, ShieldCheck, Gauge, Plug, Code2, AppWindow } from "lucide-react";
import { SiOpenai, SiClaude, SiGooglegemini, SiLangchain, SiPython, SiNodedotjs, SiWhatsapp, SiZapier, SiMake, SiGooglesheets, SiHubspot, SiSupabase } from "react-icons/si";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import EditorialHero from "../components/_components/EditorialHero";
import {
  FeatureListSection,
  ServicesSection,
  TechSection,
  ProcessSection,
  ProjectsSection,
  BenefitsSection,
  LinkCardsSection,
  FaqBlock,
} from "../components/service/sections";

export const metadata = {
  title: "AI Automation Services — Chatbots, WhatsApp & Workflows | SoftLes",
  description:
    "AI chatbots trained on your business, WhatsApp automation, AI-powered workflows and document processing. Built with guardrails and human review, so AI saves your team hours without making mistakes in front of customers.",
  alternates: { canonical: "/ai-automation" },
  openGraph: {
    title: "AI Automation Services — SoftLes",
    description:
      "AI chatbots, WhatsApp automation, smart workflows and document processing, built with guardrails and human review.",
    url: "https://softles.in/ai-automation",
  },
};

const i20 = { size: 20, strokeWidth: 2 };
const i26 = { size: 26, strokeWidth: 2 };

const symptoms = [
  { icon: <Inbox {...i20} />, title: "The same questions, all day", desc: "Prices, timings, order status, \"is this available?\" Your team answers the same twenty questions on WhatsApp and email, and real work waits." },
  { icon: <Clock {...i20} />, title: "Leads go cold overnight", desc: "Enquiries arrive at 11pm and get a reply at 11am. By then the customer has already messaged someone else." },
  { icon: <Repeat {...i20} />, title: "Reading and retyping documents", desc: "Invoices, forms, resumes and purchase orders get read by a person and typed into another system, one field at a time." },
  { icon: <MessagesSquare {...i20} />, title: "You've tried ChatGPT, but it doesn't know your business", desc: "It writes well, but it doesn't know your products, prices or policies, and it isn't connected to anything your team uses." },
];

const services = [
  {
    icon: <Bot {...i26} />,
    title: "AI Chatbots & Assistants",
    desc: "An assistant trained on your website, catalogue and policies that answers customers accurately and hands over to a human when it should.",
    badge: "Most requested",
    bullets: ["Trained on your content", "Website & WhatsApp", "Lead capture", "Human handover"],
  },
  {
    icon: <MessageCircle {...i26} />,
    title: "WhatsApp Automation",
    desc: "Instant replies, follow-ups, reminders and broadcasts on WhatsApp Business, powered by our own platform, SandeshSetu.",
    bullets: ["Approved message templates", "Auto-replies & follow-ups", "Payment & due reminders", "Shared team inbox"],
  },
  {
    icon: <Workflow {...i26} />,
    title: "AI-Powered Workflows",
    desc: "Automations that read, decide and act: qualify a lead, draft a reply, update the CRM and notify the right person, without anyone copy-pasting.",
    bullets: ["Lead scoring & routing", "Email drafting & triage", "CRM & sheet updates", "n8n, Make & Zapier"],
  },
  {
    icon: <FileSearch {...i26} />,
    title: "Document & Data Extraction",
    desc: "Turn invoices, forms, PDFs and images into clean, structured data in your systems, with a person checking anything uncertain.",
    bullets: ["Invoices & receipts", "Forms & applications", "Resume screening", "Excel & ERP export"],
  },
];

const guardrails = [
  { icon: <UserCheck {...i20} />, title: "A human stays in the loop", desc: "For anything that matters, like refunds, quotes and sensitive replies, the AI drafts and a person approves. You decide where that line sits." },
  { icon: <ShieldCheck {...i20} />, title: "Answers only from your knowledge", desc: "Assistants answer from your approved content and say \"let me connect you to the team\" instead of guessing." },
  { icon: <Lock {...i20} />, title: "Your data stays yours", desc: "We use business-grade AI APIs that don't train on your data, keep access to the minimum needed, and log what the AI sees and does." },
  { icon: <Wallet {...i20} />, title: "Costs you can see", desc: "We estimate the monthly AI and tool costs up front, set usage limits, and pick the cheapest model that does the job well." },
];

const techs = [
  { icon: <SiOpenai className="w-6 h-6" />, color: "#FFFFFF", name: "OpenAI", desc: "GPT Models" },
  { icon: <SiClaude className="w-6 h-6" />, color: "#D97757", name: "Claude", desc: "Anthropic Models" },
  { icon: <SiGooglegemini className="w-6 h-6" />, color: "#8E75B2", name: "Gemini", desc: "Google Models" },
  { icon: <SiLangchain className="w-6 h-6" />, color: "#FFFFFF", name: "LangChain", desc: "AI Orchestration" },
  { icon: <SiPython className="w-6 h-6" />, color: "#3776AB", name: "Python", desc: "AI & Data" },
  { icon: <SiNodedotjs className="w-6 h-6" />, color: "#5FA04E", name: "Node.js", desc: "APIs & Bots" },
  { icon: <SiWhatsapp className="w-6 h-6" />, color: "#25D366", name: "WhatsApp", desc: "Business API" },
  { icon: <SiZapier className="w-6 h-6" />, color: "#FF4F00", name: "Zapier", desc: "Automation" },
  { icon: <SiMake className="w-6 h-6" />, color: "#A259FF", name: "Make", desc: "Automation" },
  { icon: <SiGooglesheets className="w-6 h-6" />, color: "#34A853", name: "Google Sheets", desc: "Data" },
  { icon: <SiHubspot className="w-6 h-6" />, color: "#FF7A59", name: "HubSpot", desc: "CRM" },
  { icon: <SiSupabase className="w-6 h-6" />, color: "#3FCF8E", name: "Supabase", desc: "Vector Database" },
];

const steps = [
  { num: "01", title: "Automation Audit", desc: "We map the repetitive work, estimate the hours saved, and pick the best first win." },
  { num: "02", title: "Prototype on Real Data", desc: "A working prototype tested on your actual messages, documents or leads." },
  { num: "03", title: "Build with Guardrails", desc: "Approval steps, fallbacks to humans, usage limits and logging built in." },
  { num: "04", title: "Launch Alongside Your Team", desc: "Run in review mode first, then switch on autonomy as accuracy is proven." },
  { num: "05", title: "Monitor & Improve", desc: "Monthly accuracy and cost reports, with tuning as your business changes." },
];

const benefits = [
  { big: true, stat: "Our own WhatsApp platform", icon: <MessageCircle {...i20} />, title: "We run automation in production", desc: "SandeshSetu, our WhatsApp Business platform, sends campaigns, reminders and replies for real businesses every day. We build your automations on the same experience." },
  { icon: <Gauge {...i20} />, title: "Start small, prove value", desc: "We begin with one workflow that saves measurable hours, then expand once it's working." },
  { icon: <Activity {...i20} />, title: "Monitored, not forgotten", desc: "Failure alerts and accuracy checks, so you hear about problems from us, not from customers." },
  { icon: <Code2 {...i20} />, title: "Built by developers", desc: "When no-code tools hit their limits, we write the code, so you're never stuck." },
  { big: true, stat: "Website, app or WhatsApp", icon: <Plug {...i20} />, title: "Fits the tools you already use", desc: "AI is added to your existing website, app, inbox, CRM and spreadsheets. No new platform for your team to learn." },
];

const related = [
  { href: "/integrations-automation", icon: <Workflow size={22} strokeWidth={2} />, tag: "No AI needed", title: "Integrations & Automation", desc: "Not every automation needs AI. Connect your site, CRM, payments and ops tools with reliable rule-based workflows.", cta: "Explore integrations" },
  { href: "/web-apps", icon: <AppWindow size={22} strokeWidth={2} />, tag: "Build", title: "Web App Development", desc: "Need a dashboard, portal or internal tool with AI inside? We build the whole app.", cta: "Explore web apps" },
];

const faqs = [
  { q: "What can AI automation actually do for a small or mid-sized business?", a: "The biggest wins are usually: answering common customer questions instantly on your website or WhatsApp, replying to and qualifying leads within seconds, pulling data out of documents like invoices and forms, and drafting emails and reports for your team to review. We start with an audit to find where AI saves the most hours for you." },
  { q: "Will an AI chatbot give wrong answers to my customers?", a: "We build assistants to answer only from your approved content, such as your website, product list and policies, and to hand over to a person when they're unsure. For sensitive topics we keep a human approval step. We also test on your real questions before launch and review conversations afterwards." },
  { q: "Can the chatbot work on WhatsApp?", a: "Yes. We connect assistants to the official WhatsApp Business API, through our own platform SandeshSetu or your existing provider. It can answer questions, capture leads, send approved templates and pass the chat to your team." },
  { q: "Is my business data safe?", a: "We use the business tiers of AI providers like OpenAI, Anthropic and Google, which don't use your data to train their models. Access is limited to what each automation needs, credentials are stored securely, and we can sign an NDA." },
  { q: "How much does AI automation cost to run?", a: "There are two parts: the one-time build, and monthly running costs for AI usage and tools. For most businesses the running cost is modest, often a fraction of the hours saved. We estimate both before you commit and set usage limits so there are no surprises." },
  { q: "What's the difference between this and your Integrations & Automation service?", a: "Integrations & Automation connects your tools with fixed rules: when X happens, do Y. AI automation adds judgement: reading a message, understanding intent, extracting data from a document or writing a reply. Many projects use both, and we'll recommend the simplest option that works." },
];

export default function AIAutomation() {
  return (
    <main className="bg-page overflow-x-hidden">
      <EditorialHero
        variant="ai"
        eyebrow="AI Automations"
        thin="Put"
        name="AI to work"
        mid="on your"
        fillWord="busywork."
        sub="AI chatbots, WhatsApp automation, smart workflows and document processing, built with guardrails and human review so AI saves hours without embarrassing mistakes."
        projectsLabel="See it in action"
      />
      <ProjectsSection
        tone="primary"
        eyebrow="Automation in Production"
        title="Automation we run every day"
        copy="SandeshSetu powers WhatsApp campaigns, reminders and replies; LibrarySetu automates fee reminders and OTPs for libraries."
        slugs={["sandeshsetu", "arttech-lms", "librarysetu"]}
      />
      <FeatureListSection
        tone="secondary"
        id="symptoms"
        eyebrow="Sound Familiar?"
        title="Where your team's hours are going"
        copy="AI is most useful on the repetitive work that eats your team's day. Here's where we usually start."
        items={symptoms}
      />
      <ServicesSection
        tone="primary"
        title="AI Automation Services"
        copy="Practical AI that plugs into the channels and tools you already use: your website, WhatsApp, email, CRM and spreadsheets."
        services={services}
      />
      <TechSection
        tone="secondary"
        copy="We pick the right model and tools for each job, not the newest or the most expensive."
        techs={techs}
      />
      <FeatureListSection
        tone="primary"
        id="guardrails"
        eyebrow="Built Responsibly"
        title="AI with guardrails"
        copy="AI that talks to your customers needs rules. These are built into every automation we ship."
        items={guardrails}
      />
      <ProcessSection
        tone="secondary"
        title="How we automate your work"
        copy="Prove it on real data first, then switch it on, then keep it accurate."
        steps={steps}
      />
      <BenefitsSection
        tone="primary"
        title="Why automate with SoftLes"
        copy="We're developers who build and run automation for our own products, not just consultants with a slide deck."
        items={benefits}
      />
      <LinkCardsSection
        tone="secondary"
        eyebrow="Related Services"
        title="Need something simpler, or bigger?"
        copy="Sometimes a plain integration is enough. Sometimes you need a whole app around the AI."
        cards={related}
      />
      <FaqBlock copy="Straight answers about what AI can and can't do for your business." faqs={faqs} />
      <ContactSection />      <Footer />
    </main>
  );
}
