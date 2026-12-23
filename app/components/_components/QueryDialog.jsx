"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import QueryForm, { useQueryForm } from "./QueryForm";

// Quick-query pop-up. Mounted once in the root layout and opened by:
//   - openQueryForm() from any button (header, mobile menu)
//   - a link with ?query in the URL, e.g. https://softles.in/?query or the
//     short https://softles.in/query (redirects here), handy for QR codes.
//     Add ?src=<label> to tag where the visitor came from (e.g. /query?src=qr).
// The same form also lives on its own page at /book.

const OPEN_EVENT = "softles:open-query";
const URL_PARAMS = ["query", "src"];

export function openQueryForm(source = "Header button") {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { source } }));
}

export default function QueryDialog() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [source, setSource] = useState("Header button");
    const q = useQueryForm();
    const { reset } = q;

    const show = useCallback(
        (src) => {
            setSource(src);
            reset();
            setOpen(true);
        },
        [reset]
    );

    // Open from buttons anywhere on the site.
    useEffect(() => {
        const onOpen = (e) => show(e.detail?.source || "Header button");
        window.addEventListener(OPEN_EVENT, onOpen);
        return () => window.removeEventListener(OPEN_EVENT, onOpen);
    }, [show]);

    // Open from a direct link / QR code: any page with ?query in the URL.
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (!params.has("query")) return;
        const src = params.get("src") || params.get("query");
        show(src && src !== "1" ? `Link (${src})` : "Direct link");
    }, [pathname, show]);

    const handleOpenChange = (next) => {
        setOpen(next);
        if (next) return;
        // Drop ?query so a refresh or shared URL doesn't reopen the form.
        const url = new URL(window.location.href);
        if (URL_PARAMS.some((p) => url.searchParams.has(p))) {
            URL_PARAMS.forEach((p) => url.searchParams.delete(p));
            window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
        }
    };

    return (
        <Dialog.Root open={open} onOpenChange={handleOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm" />
                <Dialog.Content
                    className="fixed left-1/2 top-1/2 z-[61] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-line bg-panel p-6 sm:p-8 text-ink shadow-[0_24px_80px_rgba(0,0,0,0.5)] focus:outline-none"
                >
                    <Dialog.Close
                        aria-label="Close"
                        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-brand hover:text-brand"
                    >
                        <X size={16} />
                    </Dialog.Close>

                    <QueryForm
                        q={q}
                        source={source}
                        Title={Dialog.Title}
                        Description={Dialog.Description}
                        headerClassName="pr-10"
                        doneAction={<Dialog.Close className="softles-secondary-button mt-3 !py-2.5 !text-sm">Close</Dialog.Close>}
                    />
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
