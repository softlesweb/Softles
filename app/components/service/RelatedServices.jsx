import { Code2, ShoppingBag, PenTool, LayoutGrid, Bot, AppWindow, Workflow } from "lucide-react";
import { LinkCardsSection } from "./sections";

const icon = { size: 22, strokeWidth: 2 };

const CARDS = {
  custom: { href: "/custom-website-development", icon: <Code2 {...icon} />, tag: "Most flexible", title: "Custom Website Development", desc: "Hand-coded with Next.js and a headless CMS, for a unique design and top-tier speed.", cta: "Explore custom builds" },
  shopify: { href: "/shopify-development", icon: <ShoppingBag {...icon} />, tag: "E-commerce", title: "Shopify Development", desc: "Selling products online? Shopify gives you checkout, payments and inventory out of the box.", cta: "Explore Shopify" },
  wordpress: { href: "/wordpress-development", icon: <PenTool {...icon} />, tag: "Content-led", title: "WordPress Development", desc: "Publishing lots of content with a team of editors? WordPress keeps it simple.", cta: "Explore WordPress" },
  compare: { href: "/websites#compare", icon: <LayoutGrid {...icon} />, tag: "Not sure?", title: "Compare all three", desc: "Custom, Shopify and WordPress side by side: cost, speed, editing and timelines.", cta: "Compare platforms" },
  ai: { href: "/ai-automation", icon: <Bot {...icon} />, tag: "Add AI", title: "AI Automations", desc: "Chatbots, WhatsApp automation and AI workflows that read, decide and act.", cta: "Explore AI automations" },
  webapps: { href: "/web-apps", icon: <AppWindow {...icon} />, tag: "Build", title: "Web App Development", desc: "Portals, dashboards and internal tools, built around how your team works.", cta: "Explore web apps" },
  integrations: { href: "/integrations-automation", icon: <Workflow {...icon} />, tag: "Connect", title: "Integrations & Automation", desc: "Connect your site, CRM, payments and ops tools, and automate the handoffs.", cta: "Explore integrations" },
};

/** "Other services" cards for the bottom of a service page. `show` lists CARDS keys. */
export default function RelatedServices({ show, tone = "primary", eyebrow = "Other Website Services", title = "Explore other ways we build", copy }) {
  return (
    <LinkCardsSection
      tone={tone}
      eyebrow={eyebrow}
      title={title}
      copy={copy}
      cards={show.map((k) => CARDS[k])}
    />
  );
}
