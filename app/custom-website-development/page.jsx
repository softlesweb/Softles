import { Building2, Layers, Rocket, RefreshCw, Gauge, Paintbrush, TrendingUp, Puzzle, Search, Lock, Code2, ShoppingBag, PenTool, LayoutGrid } from "lucide-react";
import { SiNextdotjs, SiReact, SiTypescript, SiTailwindcss, SiSanity, SiFramer, SiVercel, SiFigma } from "react-icons/si";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import EditorialHero from "../components/_components/EditorialHero";
import {
  FeatureListSection,
  ServicesSection,
  ProjectsSection,
  ProcessSection,
  TechSection,
  BenefitsSection,
  LinkCardsSection,
  FaqBlock,
} from "../components/service/sections";

export const metadata = {
  title: "Custom Website Development — Next.js & Headless CMS | SoftLes",
  description:
    "Hand-coded websites built with Next.js, React and a headless CMS. Unique design, near-perfect performance scores, strong SEO, and an editor your team will actually enjoy using.",
  alternates: { canonical: "/custom-website-development" },
  openGraph: {
    title: "Custom Website Development — SoftLes",
    description:
      "Next.js websites with a headless CMS: unique design, top-tier speed and SEO, no theme limits.",
    url: "https://softles.in/custom-website-development",
  },
};

const i20 = { size: 20, strokeWidth: 2 };
const i26 = { size: 26, strokeWidth: 2 };

const whenCustom = [
  { icon: <Paintbrush {...i20} />, title: "Your brand doesn't fit a theme", desc: "You've tried templates and they all look like everyone else's. You want a site that looks and moves exactly the way your brand does." },
  { icon: <Gauge {...i20} />, title: "Speed is costing you", desc: "Your current site scores poorly on PageSpeed, ads cost more because of it, and visitors leave before the page finishes loading." },
  { icon: <Puzzle {...i20} />, title: "You need things plugins can't do", desc: "Calculators, configurators, member areas, multi-language content, custom integrations: features that a stack of plugins turns fragile." },
  { icon: <TrendingUp {...i20} />, title: "The website will grow into a product", desc: "Today it's a marketing site. Next year it needs logins, dashboards or an app. A custom codebase grows with you instead of being rebuilt." },
];

const services = [
  {
    icon: <Building2 {...i26} />,
    title: "Corporate & Brand Websites",
    desc: "Multi-page sites for companies that need to look established, explain what they do clearly and turn visitors into enquiries.",
    badge: "Most requested",
    bullets: ["Custom design system", "Animations & micro-interactions", "Multi-language support", "Lead capture & CRM sync"],
  },
  {
    icon: <Layers {...i26} />,
    title: "Headless CMS Websites",
    desc: "Your content lives in a modern CMS like Sanity, your site is a fast Next.js front end, and your team edits with live preview.",
    bullets: ["Sanity / Strapi / Contentful", "Live preview & drafts", "Reusable page blocks", "Role-based editing"],
  },
  {
    icon: <Rocket {...i26} />,
    title: "Landing Pages & Microsites",
    desc: "High-converting pages for launches, ad campaigns and events, built quickly and tracked properly from day one.",
    bullets: ["Built for ad campaigns", "A/B-test ready", "Pixel & GA4 tracking", "Fast turnaround"],
  },
  {
    icon: <RefreshCw {...i26} />,
    title: "Rebuilds & Migrations",
    desc: "Move off a slow or outdated site without losing traffic: same URLs or proper redirects, content migrated, rankings protected.",
    bullets: ["From WordPress, Wix, Webflow", "Full content migration", "301 redirect mapping", "SEO-safe launch"],
  },
];

const steps = [
  { num: "01", title: "Discovery & Scope", desc: "Goals, audience, pages and features agreed, with a fixed quote and timeline." },
  { num: "02", title: "Content & Wireframes", desc: "Sitemap and wireframes plan every page's structure and message before design starts." },
  { num: "03", title: "Visual Design", desc: "A custom design system and high-fidelity screens in Figma, reviewed with you." },
  { num: "04", title: "Development & CMS", desc: "Built in Next.js with a headless CMS, on a live staging link you can click through." },
  { num: "05", title: "Launch & Optimise", desc: "Performance, SEO and accessibility checks, go-live, training and ongoing support." },
];

const techs = [
  { icon: <SiNextdotjs className="w-6 h-6" />, color: "#FFFFFF", name: "Next.js", desc: "React Framework" },
  { icon: <SiReact className="w-6 h-6" />, color: "#61DAFB", name: "React", desc: "UI Library" },
  { icon: <SiTypescript className="w-6 h-6" />, color: "#3178C6", name: "TypeScript", desc: "Typed JavaScript" },
  { icon: <SiTailwindcss className="w-6 h-6" />, color: "#38BDF8", name: "Tailwind CSS", desc: "Styling" },
  { icon: <SiSanity className="w-6 h-6" />, color: "#F03E2F", name: "Sanity", desc: "Headless CMS" },
  { icon: <SiFramer className="w-6 h-6" />, color: "#FFFFFF", name: "Framer Motion", desc: "Animation" },
  { icon: <SiVercel className="w-6 h-6" />, color: "#FFFFFF", name: "Vercel", desc: "Hosting & Edge" },
  { icon: <SiFigma className="w-6 h-6" />, color: "#F24E1E", name: "Figma", desc: "Design" },
];

const benefits = [
  { big: true, stat: "90+ PageSpeed baseline", icon: <Gauge {...i20} />, title: "Fast enough to notice", desc: "Static generation, image optimisation and edge hosting give near-instant page loads, which helps SEO, ad costs and conversion." },
  { icon: <Search {...i20} />, title: "SEO from the code up", desc: "Semantic HTML, structured data, metadata per page and clean URLs are built in, not bolted on with a plugin." },
  { icon: <Lock {...i20} />, title: "Fewer things to break", desc: "No plugin stack to patch every week, and a much smaller attack surface than a typical CMS site." },
  { icon: <Code2 {...i20} />, title: "Clean, documented code", desc: "Modern, typed code in a Git repository you own, that any good developer can pick up after us." },
  { big: true, stat: "Grows into an app", icon: <TrendingUp {...i20} />, title: "Ready for what's next", desc: "Add logins, dashboards, payments or AI features on the same codebase when the business needs them, no rebuild required." },
];

const related = [
  { href: "/shopify-development", icon: <ShoppingBag size={22} strokeWidth={2} />, tag: "E-commerce", title: "Shopify Development", desc: "Selling products online? Shopify gives you checkout, payments and inventory out of the box.", cta: "Explore Shopify" },
  { href: "/wordpress-development", icon: <PenTool size={22} strokeWidth={2} />, tag: "Content-led", title: "WordPress Development", desc: "Publishing lots of content with a team of editors? WordPress keeps it simple.", cta: "Explore WordPress" },
  { href: "/websites#compare", icon: <LayoutGrid size={22} strokeWidth={2} />, tag: "Not sure?", title: "Compare all three", desc: "See custom, Shopify and WordPress side by side: cost, speed, editing and timelines.", cta: "Compare platforms" },
];

const faqs = [
  { q: "What is a custom website, and how is it different from a theme?", a: "A theme is a pre-built design that many sites share, adjusted with settings. A custom website is designed and coded specifically for your business, so there's no template to work around. You get exactly the layout, features and speed you need, and nothing you don't." },
  { q: "Will I be able to edit the content myself?", a: "Yes. We connect the site to a headless CMS, usually Sanity, where your team edits text, images, pages and blog posts with a live preview. You can even build new pages from ready-made blocks we design for you." },
  { q: "Is a custom website more expensive than WordPress or Shopify?", a: "The upfront build usually costs somewhat more, because everything is made for you. Running costs are often lower: there are no premium themes or plugin licences, hosting on Vercel is inexpensive, and there's less maintenance. We'll give you a fixed quote after the discovery call." },
  { q: "How fast will my website be?", a: "We aim for 90+ on Google PageSpeed for mobile and desktop on every custom build, and we test against Core Web Vitals before launch. Real-world speed also depends on your content, so we optimise images and video as part of the build." },
  { q: "Can you rebuild my existing website without losing SEO?", a: "Yes. We crawl your current site, migrate the content, keep URLs where possible and set up 301 redirects for anything that changes. After launch we monitor Search Console to make sure everything is indexed correctly." },
  { q: "Who owns the code and the website?", a: "You do. The code lives in a Git repository in your name, the CMS and hosting accounts are yours, and there's no licence fee to us. You're free to work with any developer in the future." },
];

export default function CustomWebsiteDevelopment() {
  return (
    <main className="bg-page overflow-x-hidden">
      <EditorialHero
        variant="custom-web"
        eyebrow="Custom Website Development"
        thin="Hand-coded"
        name="websites"
        mid="built to"
        fillWord="outperform."
        sub="Next.js websites with a headless CMS: a design that's only yours, near-perfect speed scores, and an editor your team will actually enjoy using."
        projectsLabel="See custom builds"
      />
      <ProjectsSection
        tone="primary"
        eyebrow="Custom Builds"
        title="Hand-built and live"
        copy="Custom-coded sites with headless content and bilingual pages. Switch between desktop and mobile, and flip through the pages."
        slugs={["the-unstable-table", "cocomiles", "soul-wellness", "arttech-institute", "ssf-global", "ayla-solutions"]}
      />
      <FeatureListSection
        tone="secondary"
        id="when-custom"
        eyebrow="Is Custom Right for You?"
        title="When a custom build is the right call"
        copy="Templates are great until they aren't. These are the signs you've outgrown them."
        items={whenCustom}
      />
      <ServicesSection
        tone="primary"
        title="Custom Website Services"
        copy="From a single high-converting landing page to a multi-language corporate site with a full CMS."
        services={services}
      />
      <ProcessSection
        tone="secondary"
        title="Our Custom Development Process"
        copy="Planned before it's designed, designed before it's built, and tested before it goes live."
        steps={steps}
      />
      <TechSection
        tone="primary"
        copy="A modern, proven stack chosen for speed, security and a great editing experience."
        techs={techs}
      />
      <BenefitsSection
        tone="secondary"
        title="Why go custom with SoftLes"
        copy="A custom site is only worth it if it's faster, easier to run and ready to grow. That's the standard we build to."
        items={benefits}
      />
      <LinkCardsSection
        tone="primary"
        eyebrow="Other Website Services"
        title="Maybe a platform fits better"
        copy="Custom isn't always the answer. We also build on Shopify and WordPress, and we'll tell you honestly which suits you."
        cards={related}
      />
      <FaqBlock copy="Everything you need to know before starting a custom website with us." faqs={faqs} />
      <ContactSection />      <Footer />
    </main>
  );
}
