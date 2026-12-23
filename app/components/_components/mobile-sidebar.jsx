import { Menu, ChevronDown, ArrowRight, MessageSquareText, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "../navLinks";

// Services get the big rows; the "More" menu's links join the small chips below.
const serviceLinks = navLinks.filter((l) => l.href);
const moreLinks = navLinks.filter((l) => !l.href).flatMap((l) => l.children);
import { openQueryForm } from "./QueryDialog";

import {
    Sheet,
    SheetContent,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet.jsx";

const inGroup = (link, pathname) => [link, ...(link.children || [])].some(({ href }) => pathname === href);

// Full-screen mobile menu: a left-aligned list where Websites and Automations
// expand in place to show their pages, with the two ways to get in touch
// pinned at the bottom.
export const MobileSidebar = () => {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    // The group holding the current page starts open.
    const [expanded, setExpanded] = useState(null);

    useEffect(() => {
        if (open) setExpanded(serviceLinks.find((l) => l.children && inGroup(l, pathname))?.label ?? null);
    }, [open, pathname]);

    const close = () => setOpen(false);

    const handleSectionClick = (e, sectionId) => {
        if (pathname === "/") {
            e.preventDefault();
            document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        }
        close();
    };

    const rowLink = (active) =>
        `flex-1 py-4 text-[1.35rem] font-semibold tracking-tight transition-colors focus-visible:outline-none focus-visible:text-brand ${active ? "text-brand" : "text-ink hover:text-brand"}`;

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="lg:hidden pr-4 hover:opacity-75 transition" aria-label="Open navigation menu">
                <Menu />
            </SheetTrigger>
            <SheetContent
                side="left"
                // Above the floating WhatsApp button (z-60), which otherwise covers the menu's buttons.
                className="z-[70] w-full sm:max-w-md h-full border-r border-line bg-page p-0 text-ink flex flex-col gap-0 [&>button:last-child]:right-4 [&>button:last-child]:top-4 [&>button:last-child]:flex [&>button:last-child]:h-10 [&>button:last-child]:w-10 [&>button:last-child]:items-center [&>button:last-child]:justify-center [&>button:last-child]:rounded-full [&>button:last-child]:border [&>button:last-child]:border-line [&>button:last-child]:bg-transparent [&>button:last-child]:opacity-100 [&>button:last-child]:text-mute [&>button:last-child]:ring-0 [&>button:last-child]:ring-offset-0"
            >
                <SheetTitle className="sr-only">Menu</SheetTitle>

                {/* Top bar */}
                <div className="flex h-[72px] shrink-0 items-center border-b border-line px-6">
                    <Link href="/" onClick={close}>
                        <span
                            className="select-none text-[24px] font-bold leading-none tracking-tight text-ink"
                            style={{ fontFamily: "var(--font-display), var(--font-body), sans-serif" }}
                        >
                            SoftLes<span className="text-brand">.</span>
                        </span>
                    </Link>
                </div>

                {/* Links */}
                <nav aria-label="Main" className="flex-1 overflow-y-auto px-6 pb-6">
                    <p className="pt-6 pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">Services</p>
                    <ul>
                        {serviceLinks.map((link) => {
                            const active = inGroup(link, pathname);
                            if (!link.children) {
                                return (
                                    <li key={link.href} className="flex items-center border-b border-line">
                                        <Link href={link.href} onClick={close} aria-current={pathname === link.href ? "page" : undefined} className={rowLink(active)}>
                                            {link.label}
                                        </Link>
                                        <ArrowRight className={`h-4 w-4 ${active ? "text-brand" : "text-dim"}`} />
                                    </li>
                                );
                            }
                            const isOpen = expanded === link.label;
                            const panelId = `m-nav-${link.label.toLowerCase()}`;
                            return (
                                <li key={link.href} className="border-b border-line">
                                    <div className="flex items-center">
                                        <Link href={link.href} onClick={close} aria-current={pathname === link.href ? "page" : undefined} className={rowLink(active)}>
                                            {link.label}
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => setExpanded(isOpen ? null : link.label)}
                                            aria-expanded={isOpen}
                                            aria-controls={panelId}
                                            aria-label={`${isOpen ? "Hide" : "Show"} ${link.label} pages`}
                                            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-mute transition-colors hover:bg-raise hover:text-ink"
                                        >
                                            <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                                        </button>
                                    </div>
                                    {/* grid-rows trick: animates to the panel's natural height */}
                                    <div
                                        id={panelId}
                                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                                    >
                                        <div className="overflow-hidden" aria-hidden={!isOpen}>
                                            {/* No box: the pages hang off an accent line that draws down
                                                as the group opens, and each one slides in after the last. */}
                                            <ul className="relative mb-4 ml-1 flex flex-col pl-5">
                                                <span
                                                    aria-hidden="true"
                                                    className={`absolute left-0 top-1 bottom-1 w-px origin-top bg-gradient-to-b from-brand via-brand-2 to-transparent transition-transform duration-500 ease-out ${isOpen ? "scale-y-100" : "scale-y-0"}`}
                                                />
                                                {link.children.map((child, i) => {
                                                    const childActive = pathname === child.href;
                                                    return (
                                                        <li
                                                            key={child.href}
                                                            className={`transition-[opacity,transform] duration-500 ease-out ${isOpen ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}
                                                            style={{ transitionDelay: isOpen ? `${120 + i * 70}ms` : "0ms" }}
                                                        >
                                                            <Link
                                                                href={child.href}
                                                                onClick={close}
                                                                tabIndex={isOpen ? 0 : -1}
                                                                aria-current={childActive ? "page" : undefined}
                                                                className="group/sub relative block py-2.5"
                                                            >
                                                                {/* Marker on the line for the current page */}
                                                                {childActive && <span aria-hidden="true" className="absolute -left-[23px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_4px_rgba(255,77,87,0.18)]" />}
                                                                <span className={`block text-[15px] font-semibold transition-colors ${childActive ? "text-brand" : "text-ink group-hover/sub:text-brand"}`}>{child.label}</span>
                                                                {child.desc && <span className="mt-0.5 block text-xs text-dim">{child.desc}</span>}
                                                            </Link>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    <p className="pt-8 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">More</p>
                    <ul className="flex flex-wrap gap-2">
                        {[
                            ...moreLinks.map(({ label, href }) => ({ label: label === "Design & Prototyping" ? "Design" : label, href })),
                            { label: "About us", href: "/#about", section: "about" },
                            { label: "Contact", href: "/#book-call", section: "book-call" },
                        ].map((l) => (
                            <li key={l.label}>
                                <Link
                                    href={l.href}
                                    onClick={(e) => (l.section ? handleSectionClick(e, l.section) : close())}
                                    className="inline-flex rounded-full border border-line px-4 py-2 text-sm font-medium text-mute transition-colors hover:border-brand hover:text-ink"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Get in touch, always in reach */}
                <div className="shrink-0 border-t border-line bg-panel px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                    <div className="flex flex-col gap-3">
                        <Link href="/#book-call" onClick={(e) => handleSectionClick(e, "book-call")} className="softles-primary-button w-full !py-3.5 !text-sm">
                            Book a Discovery Call
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <button
                            type="button"
                            onClick={() => {
                                close();
                                openQueryForm("Mobile menu");
                            }}
                            // Same spinning-border pill as the header's query button.
                            className="relative inline-flex h-[50px] w-full overflow-hidden rounded-full p-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                            <span className="inline-flex h-full w-full items-center justify-center gap-2 rounded-full bg-slate-950 text-sm font-semibold text-white backdrop-blur-3xl">
                                <MessageSquareText className="h-4 w-4" />
                                Send a Query
                            </span>
                        </button>
                    </div>
                    <div className="mt-4 flex items-center justify-center gap-5 text-xs text-mute">
                        <a href="tel:+918954000202" className="inline-flex items-center gap-1.5 hover:text-ink">
                            <Phone className="h-3.5 w-3.5 text-brand" /> +91 89540 00202
                        </a>
                        <a href="mailto:info@softles.in" className="inline-flex items-center gap-1.5 hover:text-ink">
                            <Mail className="h-3.5 w-3.5 text-brand" /> info@softles.in
                        </a>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
};
