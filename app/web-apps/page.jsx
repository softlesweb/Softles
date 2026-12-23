import { Rocket, LayoutDashboard, Wrench, Store, Target, Eye, FileCode2, Wallet, ShieldCheck, Smartphone, Gauge, Plug, Sparkles, Bot, Workflow, Contact, ClipboardList, FileSpreadsheet, Users, Inbox, Puzzle, Layers, TrendingUp } from "lucide-react";
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiPostgresql, SiMongodb, SiSupabase, SiPrisma, SiStripe, SiRazorpay, SiDocker, SiVercel } from "react-icons/si";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import EditorialHero from "../components/_components/EditorialHero";
import {
  ServicesSection,
  FeatureListSection,
  ProjectsSection,
  ProcessSection,
  TechSection,
  BenefitsSection,
  LinkCardsSection,
  FaqBlock,
} from "../components/service/sections";

export const metadata = {
  title: "Web App Development — SaaS, Portals & Internal Tools | SoftLes",
  description:
    "Custom web applications built with React, Next.js and Node.js: SaaS products and MVPs, customer portals, dashboards and internal tools. Fixed-scope sprints, weekly demos, and code you own.",
  alternates: { canonical: "/web-apps" },
  openGraph: {
    title: "Web App Development — SoftLes",
    description:
      "SaaS products, portals, dashboards and internal tools, built in fixed-scope sprints with weekly demos.",
    url: "https://softles.in/web-apps",
  },
};

const i20 = { size: 20, strokeWidth: 2 };
const i26 = { size: 26, strokeWidth: 2 };

// Signs a business has outgrown its tools: the page is built around scaling.
const scaleSigns = [
  { icon: <FileSpreadsheet {...i20} />, title: "Spreadsheets are holding you back", desc: "Shared sheets break, versions multiply and nobody trusts the numbers. An app gives you one source of truth." },
  { icon: <Users {...i20} />, title: "Growth means hiring for admin", desc: "If every new customer adds manual work, a web app lets you grow without growing the team at the same pace." },
  { icon: <Inbox {...i20} />, title: "Customers keep asking for updates", desc: "A portal where customers log in to see orders, bookings or invoices answers those questions for you." },
  { icon: <Puzzle {...i20} />, title: "Off-the-shelf tools don't fit", desc: "When you're bending your process around someone else's software, it's time for software built around yours." },
  { icon: <Layers {...i20} />, title: "Data spread across too many tools", desc: "Bring sales, operations and customers into one system, so reports take minutes instead of days." },
  { icon: <TrendingUp {...i20} />, title: "Ready to sell software itself", desc: "Turn what you know into a SaaS product others pay for, built to handle growth from the first release." },
];

const services = [
  {
    icon: <Contact {...i26} />,
    title: "CRM",
    desc: "Leads, follow-ups, quotes and WhatsApp chats in one place, set up around how your team sells.",
    badge: "Sales",
    bullets: ["Lead capture from your website", "Follow-up reminders", "Quotes & invoices", "WhatsApp conversations"],
  },
  {
    icon: <ClipboardList {...i26} />,
    title: "HRMS",
    desc: "Attendance, leave, payroll and staff records without spreadsheets, so HR work doesn't grow with every hire.",
    badge: "Teams",
    bullets: ["Attendance & shifts", "Leave requests & approvals", "Payroll & payslips", "Staff records & documents"],
  },
  {
    icon: <Rocket {...i26} />,
    title: "SaaS Products & MVPs",
    desc: "Go from idea to a working product people can sign up for and pay for, with the core features first and nothing that slows the launch.",
    badge: "Startups",
    bullets: ["Auth & user accounts", "Subscriptions & billing", "Admin panel", "Analytics from day one"],
  },
  {
    icon: <LayoutDashboard {...i26} />,
    title: "Custom Portals & Dashboards",
    desc: "Booking, school, member and customer portals where people log in, track orders, download invoices, raise requests and see their data, without emailing your team.",
    bullets: ["Role-based access", "Reports & charts", "File uploads & downloads", "Notifications"],
  },
  {
    icon: <Wrench {...i26} />,
    title: "Internal Tools & Admin Panels",
    desc: "Replace the spreadsheets and copy-paste with one tool built around how your team actually works.",
    bullets: ["CRM & operations tools", "Approval workflows", "Inventory & bookings", "Excel import & export"],
  },
  {
    icon: <Store {...i26} />,
    title: "Marketplaces & Booking Platforms",
    desc: "Multi-sided platforms that match customers with providers, take bookings and handle payments and payouts.",
    bullets: ["Listings & search", "Calendars & slots", "Payments & payouts", "Reviews & ratings"],
  },
];

const howWeKeepItOnTrack = [
  { icon: <Target {...i20} />, title: "Fixed scope for the first release", desc: "We agree the smallest version that delivers real value, price it, and ship it. Everything else goes on a roadmap, not into the first invoice." },
  { icon: <Eye {...i20} />, title: "A demo every week", desc: "You see working software, not status reports, every week on a live staging link, so feedback lands while it's still cheap to act on." },
  { icon: <FileCode2 {...i20} />, title: "You own the code from day one", desc: "The repository, cloud accounts and database are in your name. If we part ways, everything keeps running." },
  { icon: <Wallet {...i20} />, title: "Running costs you can predict", desc: "We pick hosting and services that stay inexpensive at your scale, and tell you what the monthly bill looks like before you launch." },
];

const steps = [
  { num: "01", title: "Discovery & Scoping", desc: "Users, workflows and must-have features mapped into a fixed-scope first release." },
  { num: "02", title: "UX & Prototype", desc: "Clickable prototype of the key flows, tested with you before any code is written." },
  { num: "03", title: "Build in Sprints", desc: "Two-week sprints with weekly demos on a live staging link." },
  { num: "04", title: "QA & Launch", desc: "Testing, security checks, data migration and a monitored go-live." },
  { num: "05", title: "Iterate & Scale", desc: "Real usage data shapes the roadmap; we keep improving on a retainer." },
];

const techs = [
  { icon: <SiReact className="w-6 h-6" />, color: "#61DAFB", name: "React", desc: "Front End" },
  { icon: <SiNextdotjs className="w-6 h-6" />, color: "#FFFFFF", name: "Next.js", desc: "Full-stack Framework" },
  { icon: <SiTypescript className="w-6 h-6" />, color: "#3178C6", name: "TypeScript", desc: "Type Safety" },
  { icon: <SiNodedotjs className="w-6 h-6" />, color: "#5FA04E", name: "Node.js", desc: "Back End & APIs" },
  { icon: <SiPostgresql className="w-6 h-6" />, color: "#4169E1", name: "PostgreSQL", desc: "Relational Database" },
  { icon: <SiMongodb className="w-6 h-6" />, color: "#47A248", name: "MongoDB", desc: "Document Database" },
  { icon: <SiSupabase className="w-6 h-6" />, color: "#3FCF8E", name: "Supabase", desc: "Auth & Realtime" },
  { icon: <SiPrisma className="w-6 h-6" />, color: "#FFFFFF", name: "Prisma", desc: "ORM" },
  { icon: <SiStripe className="w-6 h-6" />, color: "#635BFF", name: "Stripe", desc: "Global Payments" },
  { icon: <SiRazorpay className="w-6 h-6" />, color: "#3395FF", name: "Razorpay", desc: "India Payments" },
  { icon: <SiDocker className="w-6 h-6" />, color: "#2496ED", name: "Docker", desc: "Containers" },
  { icon: <SiVercel className="w-6 h-6" />, color: "#FFFFFF", name: "Vercel", desc: "Hosting" },
];

const benefits = [
  { big: true, stat: "Products we build and run", icon: <Rocket {...i20} />, title: "We build our own products too", desc: "SandeshSetu and LibrarySetu are SaaS products we designed, built and run, so we know what it takes to keep software working after launch." },
  { icon: <ShieldCheck {...i20} />, title: "Secure by default", desc: "Proper authentication, role-based permissions, encrypted secrets and backups, built in from the first sprint." },
  { icon: <Smartphone {...i20} />, title: "Works on every device", desc: "Responsive, installable as a PWA where it helps, and fast on the mid-range phones your users actually have." },
  { icon: <Gauge {...i20} />, title: "Fast at real-world scale", desc: "Sensible database design, caching and background jobs, so the app stays quick as users and data grow." },
  { big: true, stat: "WhatsApp, payments, CRM", icon: <Plug {...i20} />, title: "Connected to your tools", desc: "Payment gateways, WhatsApp messaging, email, CRMs and spreadsheets, wired in so the app fits into how you already work." },
];

const related = [
  { href: "/ai-automation", icon: <Bot size={22} strokeWidth={2} />, tag: "Add AI", title: "AI Automations", desc: "Add chatbots, document processing and smart workflows to your app.", cta: "Explore AI automations" },
  { href: "/integrations-automation", icon: <Workflow size={22} strokeWidth={2} />, tag: "Connect", title: "Integrations & Automation", desc: "Connect your app to CRMs, payments and ops tools, and automate the handoffs.", cta: "Explore integrations" },
  { href: "/design-prototyping", icon: <Sparkles size={22} strokeWidth={2} />, tag: "Validate first", title: "Design & Prototyping", desc: "Not ready to build? Start with a clickable prototype to test the idea with real users.", cta: "Explore design" },
];

const faqs = [
  { q: "When does my business need a web app?", a: "When growth starts creating more manual work than your team can handle: orders tracked in spreadsheets, customers chasing updates, the same data typed into three tools. A web app takes over that work, so you can serve more customers without hiring at the same pace." },
  { q: "What's the difference between a website and a web app?", a: "A website mainly presents information: pages people read. A web app is software people use: they log in, enter data, and get something done, such as booking, tracking, managing or paying. Many projects are a bit of both, and we build both." },
  { q: "How much does it cost to build a web app?", a: "It depends on the features, user roles and integrations. We start by scoping a focused first release, an MVP, and give you a fixed price for it. That keeps the first investment sensible and lets real users guide what you build next." },
  { q: "How long does it take to build an MVP?", a: "Most MVPs take 6–12 weeks from kickoff to launch. Simple internal tools can be faster; marketplaces and products with many roles take longer. You'll see working software in weekly demos throughout." },
  { q: "Will the app work on mobile phones?", a: "Yes. Every web app we build is responsive and works in any mobile browser. Where it helps, we make it a Progressive Web App (PWA) so users can install it on their home screen and get notifications, without an app store." },
  { q: "Who owns the source code?", a: "You do, fully. The code is in a Git repository in your name, along with the cloud, database and third-party accounts. There are no licence fees and no lock-in." },
  { q: "Do you support the app after launch?", a: "Yes. Most clients keep us on a monthly retainer for fixes, improvements, new features, monitoring and security updates. We can also train or hand over to your in-house team." },
];

export default function WebAppDevelopment() {
  return (
    <main className="bg-page overflow-x-hidden">
      <EditorialHero
        variant="web-apps"
        eyebrow="Web Apps · For scaling"
        thin="We build"
        name="web apps"
        mid="that help you"
        fillWord="scale."
        sub="When spreadsheets and off-the-shelf tools stop keeping up, a web app lets you serve more customers without adding more people. SaaS products, customer portals, dashboards and internal tools, with code you own."
        projectsLabel="See our apps"
      />
      <ProjectsSection
        tone="primary"
        eyebrow="Apps & Products"
        title="Software built to scale"
        copy="Products we've designed and built, from a movie discovery platform to SaaS tools for messaging and library management."
        slugs={["arttech-lms", "recobee", "librarysetu", "sandeshsetu"]}
      />
      <FeatureListSection
        tone="secondary"
        id="scaling"
        eyebrow="Built for Scaling"
        title="When it's time for a web app"
        copy="Websites bring customers in. Web apps let you handle more of them. These are the signs a business has outgrown its tools."
        items={scaleSigns}
      />
      <ServicesSection
        tone="primary"
        title="Software that lets you scale"
        copy="Custom software for the parts of your business that spreadsheets, off-the-shelf tools and plugins can't keep up with as you grow."
        services={services}
      />
      <FeatureListSection
        tone="secondary"
        id="approach"
        eyebrow="Our Approach"
        title="How we keep software projects on track"
        copy="Most software projects go over time and budget for the same few reasons. We've built our process around avoiding them."
        items={howWeKeepItOnTrack}
      />
      <TechSection
        tone="primary"
        copy="A modern, widely used stack, so your app is fast, secure and easy to hire for."
        techs={techs}
      />
      <ProcessSection
        tone="secondary"
        title="Our Web App Development Process"
        copy="From a fuzzy idea to software in users' hands, in clear, reviewable steps."
        steps={steps}
      />
      <BenefitsSection
        tone="primary"
        title="Built to scale with you"
        copy="A small senior team that designs, builds and runs software, and treats your product like it's our own."
        items={benefits}
      />
      <LinkCardsSection
        tone="secondary"
        eyebrow="Related Services"
        title="Make your app do more"
        copy="Web apps get more valuable when they're connected and smart."
        cards={related}
      />
      <FaqBlock copy="Answers to the questions founders and teams ask us most." faqs={faqs} />
      <ContactSection />      <Footer />
    </main>
  );
}
