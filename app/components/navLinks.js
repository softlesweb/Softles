// Main navigation, shared by the desktop header and the mobile menu.
export const navLinks = [
    {
        label: "Websites",
        href: "/websites",
        allLabel: "All website services & comparison",
        children: [
            { label: "Custom Website Development", href: "/custom-website-development", desc: "Hand-coded with Next.js and a headless CMS" },
            { label: "Shopify Development", href: "/shopify-development", desc: "Online stores built to convert" },
            { label: "WordPress Development", href: "/wordpress-development", desc: "Content sites your team can run" },
        ],
    },
    { label: "Web Apps", href: "/web-apps" },
    {
        label: "Automations",
        href: "/automations",
        allLabel: "All automation services",
        children: [
            { label: "AI Automations", href: "/ai-automation", desc: "Chatbots and AI workflows that read, decide and act" },
            { label: "Integrations & Automation", href: "/integrations-automation", desc: "Connect your tools and automate the handoffs" },
        ],
    },
    {
        // No page of its own: a menu that only opens its links.
        label: "More",
        children: [
            { label: "Design & Prototyping", href: "/design-prototyping", desc: "Clickable, user-tested screens before you build" },
            { label: "Our work", href: "/work", desc: "Websites, apps and automations we've shipped" },
            { label: "Blog", href: "/blog", desc: "Guides and notes from our projects" },
        ],
    },
];
