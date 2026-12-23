import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "../navLinks";

import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet.jsx";


export const MobileSidebar = () => {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const handleSectionClick = (e, sectionId) => {
        if (pathname === "/") {
            e.preventDefault();
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }
        setOpen(false);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="lg:hidden pr-4 hover:opacity-75 transition" aria-label="Open navigation menu">
                <Menu/>
            </SheetTrigger>
            <SheetContent side="left" className="w-full h-full bg-page text-ink flex flex-col items-center p-6">
                <Link href="/">
                    <span
                        className="select-none text-[26px] font-bold leading-none tracking-tight text-ink"
                        style={{ fontFamily: "var(--font-display), var(--font-body), sans-serif" }}
                    >
                        SoftLes<span className="text-brand">.</span>
                    </span>
                </Link>
                <div className="w-full flex flex-col items-center justify-start text-base leading-5 gap-10 mt-10 font-semibold flex-grow overflow-y-auto">
                    <ul className="flex flex-col items-center justify-start gap-6">
                        <li className="hover:text-brand transition-colors">
                            <Link href="/#about" onClick={e => handleSectionClick(e, "about")} tabIndex={0} className="focus-visible:ring-2 focus-visible:ring-brand rounded">About Us</Link>
                        </li>
                        <li className="hover:text-brand transition-colors">
                            <Link href="/#services" onClick={e => handleSectionClick(e, "services")} tabIndex={0} className="focus-visible:ring-2 focus-visible:ring-brand rounded">Services</Link>
                        </li>
                        {navLinks.map((link) => (
                            <li key={link.href} className="flex flex-col items-center gap-4">
                                <Link href={link.href} onClick={() => setOpen(false)} tabIndex={0} className={`hover:text-brand transition-colors focus-visible:ring-2 focus-visible:ring-brand rounded ${pathname === link.href ? "text-brand" : ""}`}>{link.label}</Link>
                                {link.children && (
                                    <ul className="flex flex-col items-center gap-3 text-sm font-medium text-mute">
                                        {link.children.map((child) => (
                                            <li key={child.href}>
                                                <Link href={child.href} onClick={() => setOpen(false)} tabIndex={0} className={`hover:text-brand transition-colors focus-visible:ring-2 focus-visible:ring-brand rounded ${pathname === child.href ? "text-brand" : ""}`}>{child.label}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-auto w-full flex justify-center">
                        <Link href="/#book-call" onClick={e => handleSectionClick(e, "book-call")} className="w-full max-w-xs">
                            <button className="relative inline-flex h-12 w-full overflow-hidden rounded-full p-[1px] focus:outline-none ">
                                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-[20px] py-[5px] text-sm font-medium text-white backdrop-blur-3xl">
                                    Book a Discovery Call
                                </span>
                            </button>
                        </Link>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}
