"use client";

import { useEffect } from "react";

// "Book a call" buttons across the site link to the homepage form (/#book-call).
// Service pages carry the same form at their foot, so on those pages the link
// scrolls to it instead of leaving the page. Pages without the form (blog, case
// studies) still go to the homepage as before.
export default function BookCallScroll() {
    useEffect(() => {
        const onClick = (e) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const link = e.target.closest?.("a[href]");
            if (!link || link.target === "_blank") return;
            const url = new URL(link.href, window.location.href);
            if (url.origin !== window.location.origin || url.pathname !== "/" || url.hash !== "#book-call") return;
            const section = document.getElementById("book-call");
            if (!section) return;
            // Capture phase, so this runs before Next's <Link> navigates away.
            e.preventDefault();
            e.stopPropagation();
            section.scrollIntoView({ behavior: "smooth" });
            window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}#book-call`);
        };
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);
    return null;
}
