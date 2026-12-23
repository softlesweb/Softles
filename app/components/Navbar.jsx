"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileSidebar } from "./_components/mobile-sidebar";
import { openQueryForm } from "./_components/QueryDialog";
import { useEffect, useState, useRef } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { navLinks } from "./navLinks";


function ThemeToggle({ className = "" }) {
    const [theme, setTheme] = useState("dark");

    useEffect(() => {
        setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    }, []);

    const toggle = () => {
        const next = theme === "dark" ? "light" : "dark";
        if (next === "light") {
            document.documentElement.dataset.theme = "light";
        } else {
            delete document.documentElement.dataset.theme;
        }
        try {
            localStorage.setItem("softles-theme", next);
        } catch {}
        setTheme(next);
    };

    return (
        <button
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-mute transition-all duration-300 hover:border-brand hover:text-brand ${className}`}
        >
            {theme === "dark" ? (
                /* Sun — shown in dark mode, click for light */
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
            ) : (
                /* Moon — shown in light mode, click for dark */
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            )}
        </button>
    );
}

export default function Navbar() {
    const [isVisible, setIsVisible] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const [pill, setPill] = useState({ x: 0, w: 0, visible: false });
    const lastScrollY = useRef(0);
    const listRef = useRef(null);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            if (typeof window !== "undefined") {
                const currentScrollY = window.scrollY;
                setIsVisible(currentScrollY < lastScrollY.current || currentScrollY < 88);
                setScrolled(currentScrollY > 16);
                lastScrollY.current = currentScrollY;
            }
        };

        if (typeof window !== "undefined") {
            handleScroll();
            window.addEventListener("scroll", handleScroll);
            return () => {
                window.removeEventListener("scroll", handleScroll);
            };
        }
    }, []);

    const handleSectionClick = (e, sectionId) => {
        if (pathname === "/") {
            e.preventDefault();
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    const isActive = (link) =>
        [link, ...(link.children || [])].some(
            ({ href }) => pathname === href || pathname?.startsWith(`${href}/`)
        );

    const moveHighlight = (e) => {
        const list = listRef.current;
        if (!list) return;
        const linkRect = e.currentTarget.getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        setPill({ x: linkRect.left - listRect.left, w: linkRect.width, visible: true });
    };

    const hideHighlight = () => setPill((p) => ({ ...p, visible: false }));

    // Ad landing pages (/lp/*) use their own minimal header — hide the global nav.
    if (pathname?.startsWith("/lp")) return null;

    return (
        <header
            className={`fixed top-0 w-full z-50 text-ink transition-all duration-500 ease-out
            ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
            ${scrolled
                ? "bg-page/75 backdrop-blur-xl shadow-[0_16px_44px_rgba(0,0,0,0.45)]"
                : "bg-transparent"}`}
        >
            {/* Gradient hairline along the bottom edge — appears on scroll */}
            <div
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ink/[0.14] to-transparent transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`}
            />

                {/* Bar content: logo left, menu centre, CTA right */}
                <div className="service-page-container flex items-center h-[60px] lg:h-[64px]">
                        <Link href="/" className="shrink-0 flex items-center">
                            <span
                                className="select-none text-[22px] font-bold leading-none tracking-tight text-ink"
                                style={{ fontFamily: "var(--font-display), var(--font-body), sans-serif" }}
                            >
                                SoftLes<span className="text-brand">.</span>
                            </span>
                        </Link>

                        {/* Nav links with sliding highlight, centred between logo and CTAs */}
                        <nav className="hidden lg:flex flex-1 justify-center mx-4">
                            <ul
                                ref={listRef}
                                onMouseLeave={hideHighlight}
                                className="relative flex items-center text-sm font-semibold"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-y-0 rounded-full pointer-events-none [transition:left_0.35s_cubic-bezier(0.34,1.4,0.4,1),width_0.35s_cubic-bezier(0.34,1.4,0.4,1),opacity_0.25s_ease]"
                                    style={{
                                        left: pill.x,
                                        width: pill.w,
                                        opacity: pill.visible ? 1 : 0,
                                        background:
                                            "radial-gradient(60% 55% at 50% 100%, rgba(255,77,87,0.22), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))",
                                        boxShadow:
                                            "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 0 0 1px rgba(255,255,255,0.06), 0 4px 14px rgba(0,0,0,0.25)",
                                    }}
                                />
                                {navLinks.map((link) => {
                                    const active = isActive(link);
                                    const linkClass = `relative flex items-center gap-1 whitespace-nowrap px-3 xl:px-4 py-2 rounded-full transition-colors duration-200
                                                ${active
                                                    ? "text-ink bg-ink/[0.08]"
                                                    : "text-mute hover:text-ink"}`;
                                    if (!link.children) {
                                        return (
                                            <li key={link.label} className="relative">
                                                <Link
                                                    href={link.href}
                                                    onMouseEnter={moveHighlight}
                                                    aria-current={active ? "page" : undefined}
                                                    className={linkClass}
                                                >
                                                    {link.label}
                                                </Link>
                                            </li>
                                        );
                                    }
                                    return (
                                        <li key={link.label} className="relative group/dd">
                                            {link.href ? (
                                                <Link
                                                    href={link.href}
                                                    onMouseEnter={moveHighlight}
                                                    aria-current={pathname === link.href ? "page" : undefined}
                                                    aria-haspopup="true"
                                                    className={linkClass}
                                                >
                                                    {link.label}
                                                    <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover/dd:rotate-180 group-focus-within/dd:rotate-180" />
                                                </Link>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onMouseEnter={moveHighlight}
                                                    aria-haspopup="true"
                                                    className={linkClass}
                                                >
                                                    {link.label}
                                                    <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover/dd:rotate-180 group-focus-within/dd:rotate-180" />
                                                </button>
                                            )}
                                            {/* Dropdown: opens on hover and on keyboard focus */}
                                            <div className="invisible absolute left-1/2 top-full z-10 -translate-x-1/2 pt-3 opacity-0 translate-y-1 transition-all duration-200 group-hover/dd:visible group-hover/dd:opacity-100 group-hover/dd:translate-y-0 group-focus-within/dd:visible group-focus-within/dd:opacity-100 group-focus-within/dd:translate-y-0">
                                                <div className="w-[330px] rounded-2xl border border-line bg-panel p-2 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                                                    <ul className="flex flex-col">
                                                        {link.children.map((child) => {
                                                            const childActive = pathname === child.href || (!link.href && pathname?.startsWith(`${child.href}/`));
                                                            return (
                                                                <li key={child.href}>
                                                                    <Link
                                                                        href={child.href}
                                                                        onClick={(e) => e.currentTarget.blur()}
                                                                        aria-current={childActive ? "page" : undefined}
                                                                        className={`group/item flex flex-col gap-0.5 rounded-xl px-4 py-3 transition-colors duration-200 ${childActive ? "bg-ink/[0.07]" : "hover:bg-ink/[0.05]"}`}
                                                                    >
                                                                        <span className={`text-sm font-semibold ${childActive ? "text-brand" : "text-ink group-hover/item:text-brand"} transition-colors`}>{child.label}</span>
                                                                        <span className="text-xs font-normal text-dim">{child.desc}</span>
                                                                    </Link>
                                                                </li>
                                                            );
                                                        })}
                                                    </ul>
                                                    {link.href && (
                                                        <Link
                                                            href={link.href}
                                                            onClick={(e) => e.currentTarget.blur()}
                                                            className="mt-1 flex items-center justify-between rounded-xl border-t border-line px-4 py-3 text-xs font-semibold text-mute transition-colors hover:text-ink"
                                                        >
                                                            {link.allLabel || `All ${link.label.toLowerCase()}`}
                                                            <ArrowRight className="h-3.5 w-3.5" />
                                                        </Link>
                                                    )}
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>

                        {/* Theme toggle + CTA pinned right */}
                        <ThemeToggle className="hidden lg:flex ml-auto mr-2 xl:mr-3" />
                        {/* Same spinning-border pill as "Book a Discovery Call" */}
                        <button
                            type="button"
                            onClick={() => openQueryForm("Header button")}
                            className="hidden lg:inline-flex relative h-10 shrink-0 mr-2 xl:mr-3 overflow-hidden rounded-full p-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-[14px] xl:px-[20px] py-[5px] text-sm font-medium text-white backdrop-blur-3xl whitespace-nowrap">
                                Send a Query
                            </span>
                        </button>
                        <Link
                            href="/#book-call"
                            onClick={(e) => handleSectionClick(e, "book-call")}
                            className="hidden lg:block shrink-0"
                        >
                            <button className="relative inline-flex h-10 overflow-hidden rounded-full p-[1px] focus:outline-none">
                                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-[14px] xl:px-[20px] py-[5px] text-sm font-medium text-white backdrop-blur-3xl whitespace-nowrap">
                                    Book a Discovery Call
                                </span>
                            </button>
                        </Link>

                    <div className="ml-auto lg:ml-0 flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => openQueryForm("Header button (mobile)")}
                            className="lg:hidden relative inline-flex h-9 shrink-0 overflow-hidden rounded-full p-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-4 text-xs font-medium text-white backdrop-blur-3xl whitespace-nowrap">
                                Query
                            </span>
                        </button>
                        <ThemeToggle className="lg:hidden" />
                        <MobileSidebar />
                    </div>
                </div>
        </header>
    );
}
