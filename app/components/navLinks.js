// Main navigation, shared by the desktop header and the mobile menu.
export const navLinks = [
    { label: "Design", href: "/design-prototyping" },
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
    { label: "Blog", href: "/blog" },
];
