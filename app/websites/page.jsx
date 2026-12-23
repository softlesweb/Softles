import { Code2, ShoppingBag, PenTool, Smartphone, Search, Gauge, BarChart3, Accessibility, ShieldCheck, GraduationCap, LifeBuoy, Layers, BadgeCheck, MessageCircle, Clock, MapPin } from "lucide-react";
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
  title: "Website Design & Development — Custom, Shopify & WordPress | SoftLes",
  description:
    "Fast, conversion-focused websites built three ways: custom-coded with Next.js, Shopify stores, and WordPress sites. We help you pick the right platform, then design, build and support it.",
  alternates: { canonical: "/websites" },
  openGraph: {
    title: "Website Design & Development — SoftLes",
    description:
      "Custom-coded sites, Shopify stores and WordPress builds — fast, SEO-ready and easy for your team to run.",
    url: "https://softles.in/websites",
  },
};

const i20 = { size: 20, strokeWidth: 2 };
const i22 = { size: 22, strokeWidth: 2 };

// What a website does for a business: the page is built around this.
const presence = [
  { icon: <Search {...i20} />, title: "Found when people search", desc: "Customers look you up before they call. A fast, well-structured site puts you in Google results for what you do and where you are." },
  { icon: <BadgeCheck {...i20} />, title: "A first impression that builds trust", desc: "Your website is often the first thing people see. A professional one tells them you're established before you say a word." },
  { icon: <MessageCircle {...i20} />, title: "Enquiries, not just visits", desc: "Clear calls to action, quick forms and WhatsApp buttons turn interest into leads you can follow up." },
  { icon: <Clock {...i20} />, title: "Open when you're not", desc: "Your website answers questions, shows your work and takes enquiries at any hour, every day of the year." },
  { icon: <MapPin {...i20} />, title: "One place you control", desc: "Services, work, reviews and contact details in one place that's yours, not scattered across social profiles you don't own." },
  { icon: <Smartphone {...i20} />, title: "Right on every screen", desc: "Most people will find you on their phone. Your presence has to look and work just as well there as on a laptop." },
];

const builds = [
  {
    href: "/custom-website-development",
    icon: <Code2 {...i22} />,
    tag: "Most flexible",
    title: "Custom Website Development",
    desc: "Hand-built with Next.js and a headless CMS. For brands that need a unique design, top-tier speed and room to grow into a product.",
    bullets: ["Any design, no theme limits", "90+ performance scores", "Headless CMS your team can edit"],
    cta: "Explore custom builds",
  },
  {
    href: "/shopify-development",
    icon: <ShoppingBag {...i22} />,
    tag: "E-commerce",
    title: "Shopify Development",
    desc: "Stores that sell. Custom themes, Shopify Plus, subscriptions and headless commerce, built around conversion.",
    bullets: ["Custom themes & sections", "Payments, shipping & apps set up", "Built for mobile checkout"],
    cta: "Explore Shopify",
  },
  {
    href: "/wordpress-development",
    icon: <PenTool {...i22} />,
    tag: "Content-led",
    title: "WordPress Development",
    desc: "Content-rich sites your team can update without a developer. Custom themes, Gutenberg blocks and WooCommerce.",
    bullets: ["Easy editing for your team", "Strong blogging & SEO", "Huge plugin ecosystem"],
    cta: "Explore WordPress",
  },
];

const compareColumns = [
  { title: "Custom (Next.js)", href: "/custom-website-development" },
  { title: "Shopify", href: "/shopify-development" },
  { title: "WordPress", href: "/wordpress-development" },
];

const compareRows = [
  {
    label: "Best for",
    values: [
      "Brands, startups and companies that want a one-of-a-kind site or plan to add app features later",
      "Online stores of any size, from a first product launch to Shopify Plus",
      "Businesses that publish a lot: blogs, services, resources and landing pages",
    ],
  },
  {
    label: "Design freedom",
    values: ["Unlimited, every pixel is built for you", "High, with a custom theme", "High, with a custom theme and blocks"],
  },
  {
    label: "Editing content",
    values: ["Headless CMS (e.g. Sanity) with live preview", "Shopify admin, very easy", "WordPress editor, very easy"],
  },
  {
    label: "Selling online",
    values: ["Possible via Stripe, Razorpay or headless Shopify", "Built in and best in class", "Via WooCommerce"],
  },
  {
    label: "Speed ceiling",
    values: ["Highest", "High", "Good to high, depends on build quality"],
  },
  {
    label: "Running costs",
    values: ["Low hosting; no platform fee", "Monthly Shopify plan + apps", "Hosting + any premium plugins"],
  },
  {
    label: "Typical timeline",
    values: ["4–10 weeks", "3–8 weeks", "3–8 weeks"],
  },
];

const included = [
  { icon: <Smartphone {...i20} />, title: "Mobile-first, responsive design", desc: "Designed for the phone first, because that's where most of your visitors arrive, then scaled up to tablet and desktop." },
  { icon: <Search {...i20} />, title: "SEO foundations built in", desc: "Clean URLs, meta tags, schema markup, sitemaps and redirects from your old site, so you keep the rankings you've earned." },
  { icon: <Gauge {...i20} />, title: "Fast by default", desc: "Optimised images, lean code and caching, measured against Core Web Vitals before launch, not after complaints." },
  { icon: <BarChart3 {...i20} />, title: "Analytics & conversion tracking", desc: "Google Analytics, Search Console and goal tracking set up, so you can see which pages bring enquiries and sales." },
  { icon: <Accessibility {...i20} />, title: "Accessible to everyone", desc: "Readable contrast, keyboard navigation and screen-reader labels, following WCAG guidelines." },
  { icon: <ShieldCheck {...i20} />, title: "Secure and backed up", desc: "SSL, security hardening, spam protection on forms and automatic backups, so one bad day doesn't take the site down." },
  { icon: <GraduationCap {...i20} />, title: "Training & handover", desc: "A walkthrough recording and written notes, so your team can add pages, products and posts with confidence." },
  { icon: <LifeBuoy {...i20} />, title: "Support after launch", desc: "Every launch includes a support window, with monthly care plans available for updates, fixes and new features." },
];

const steps = [
  { num: "01", title: "Discovery", desc: "We learn your business, audience and goals, then recommend the right platform for them." },
  { num: "02", title: "Structure & Content", desc: "Sitemap, page wireframes and messaging, so the site is planned before it's designed." },
  { num: "03", title: "Design", desc: "High-fidelity designs for desktop and mobile, reviewed with you screen by screen." },
  { num: "04", title: "Build & Test", desc: "Development on a staging link, tested across devices, browsers and speeds." },
  { num: "05", title: "Launch & Grow", desc: "Go-live, tracking checks, training, and ongoing improvements once real data comes in." },
];

const benefits = [
  { big: true, stat: "One team, every platform", icon: <Layers {...i20} />, title: "Platform-neutral advice", desc: "We build on Next.js, Shopify and WordPress, so we recommend the one that fits your business, not the one we happen to sell." },
  { icon: <PenTool {...i20} />, title: "Design and code in-house", desc: "The people who design your site are the people who build it. Nothing gets lost in a handoff." },
  { icon: <Gauge {...i20} />, title: "Performance as a baseline", desc: "Speed and Core Web Vitals are part of the brief on every project, not an upsell." },
  { icon: <ShieldCheck {...i20} />, title: "You own everything", desc: "Domain, hosting, code and content are in your name. No lock-in, ever." },
  { big: true, stat: "Live, real client sites", icon: <BarChart3 {...i20} />, title: "Built to bring in business", desc: "Clear calls to action, fast forms and WhatsApp integration, so visitors turn into enquiries, orders and bookings." },
];

const faqs = [
  { q: "Why does my business need a website?", a: "Because it's your online presence: the place people check before they call, visit or buy. Social profiles and marketplace listings help, but you don't control them. A website you own puts your services, work, reviews and contact details in one trusted place, shows up on Google, and takes enquiries around the clock." },
  { q: "Which platform should I choose: custom, Shopify or WordPress?", a: "If you mainly sell products online, Shopify is usually the best choice. If you publish a lot of content and want the easiest editing, WordPress fits well. If you need a unique design, the fastest possible site, or plan to add app-like features later, a custom Next.js build is the right call. On a discovery call we'll look at your goals, budget and team, and recommend one, with reasons." },
  { q: "How much does a website cost?", a: "It depends on the number of pages, custom features, integrations and content. A focused marketing site costs far less than a large store or a custom build with a CMS. After a short call we send a fixed quote with a clear scope, so there are no surprises later." },
  { q: "How long does it take to build a website?", a: "Most websites take 3–8 weeks from kickoff to launch. Custom builds with more features take 4–10 weeks. The biggest factor is usually how quickly content and feedback come back, and we plan the timeline around that with you." },
  { q: "Can I update the website myself after launch?", a: "Yes. Every site we build comes with an editor your team can use: the Shopify admin, the WordPress editor, or a headless CMS like Sanity for custom builds. We also give you a recorded walkthrough and written notes." },
  { q: "Will I lose my Google rankings if I redesign my site?", a: "Not if the move is handled properly. We map every old URL to its new page with redirects, keep or improve your titles and meta descriptions, and check Search Console after launch to catch anything that slipped." },
  { q: "Do you offer hosting and maintenance?", a: "Yes. We can set up and manage hosting, and offer monthly care plans that cover updates, backups, security monitoring, small changes and priority support." },
];

export default function WebsitesPage() {
  return (
    <main className="bg-page overflow-x-hidden">
      <EditorialHero
        variant="websites"
        eyebrow="Websites · For your online presence"
        thin="We build"
        name="websites"
        mid="for your"
        fillWord="online presence."
        sub="Your website is where customers find you, trust you and get in touch. Custom-coded sites, Shopify stores and WordPress builds: fast, SEO-ready, and easy for your team to run."
        projectsLabel="See our websites"
      />
      <ProjectsSection
        tone="primary"
        eyebrow="Featured Work"
        title="Online presence we've built"
        copy="Live sites for businesses in healthcare, travel, wellness, e-commerce and education. Switch between desktop and mobile, and flip through the pages."
        slugs={["ssf-global", "the-unstable-table", "cocomiles", "brunswick-fur-food", "soul-wellness", "arttech-institute"]}
      />
      <FeatureListSection
        tone="secondary"
        id="online-presence"
        eyebrow="Why a Website"
        title="Your website is your online presence"
        copy="It's where customers find you, check you out and decide to get in touch. Here's what a good one does for your business."
        items={presence}
      />
      <LinkCardsSection
        tone="primary"
        id="services"
        eyebrow="Three Ways We Build"
        title="Three ways to build your online presence"
        copy="Every business needs something different from its website. These are the three platforms we build on every day."
        cards={builds}
      />
      <ComparisonSection
        tone="secondary"
        eyebrow="Compare Platforms"
        title="Which one is right for you?"
        copy="A quick side-by-side. Not sure yet? That's what the discovery call is for."
        columns={compareColumns}
        rows={compareRows}
      />
      <FeatureListSection
        tone="primary"
        id="included"
        eyebrow="Included Every Time"
        title="Everything your online presence needs"
        copy="Whichever platform you choose, these come as standard."
        items={included}
      />
      <ProcessSection
        tone="secondary"
        title="How we build your website"
        copy="A clear, five-step process, with something you can see and review at every stage."
        steps={steps}
      />
      <BenefitsSection
        tone="primary"
        title="Why build with SoftLes"
        copy="We combine design, development and platform know-how, so your online presence looks right, works fast and brings in business."
        items={benefits}
      />
      <FaqBlock tone="secondary" copy="Answers to what most people ask before starting a website project." faqs={faqs} />
      <ContactSection />      <Footer />
    </main>
  );
}
