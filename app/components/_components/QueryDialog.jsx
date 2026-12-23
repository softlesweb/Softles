"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

// Quick-query pop-up. Mounted once in the root layout and opened by:
//   - openQueryForm() from any button (header, mobile menu)
//   - a link with ?query in the URL, e.g. https://softles.in/?query or the
//     short https://softles.in/query (redirects here), handy for QR codes.
//     Add ?src=<label> to tag where the visitor came from (e.g. /query?src=qr).

const OPEN_EVENT = "softles:open-query";
const URL_PARAMS = ["query", "src"];

export function openQueryForm(source = "Header button") {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { source } }));
}

const fieldClass =
    "w-full bg-page border border-line hover:border-line-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15 transition-colors duration-200 text-ink placeholder-dim rounded-lg px-4 py-3 text-sm";

const emptyForm = { name: "", phone: "", organization: "", message: "", website: "" };

export default function QueryDialog() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [source, setSource] = useState("Header button");
    const [form, setForm] = useState(emptyForm);
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error
    const [error, setError] = useState("");

    const show = useCallback((src) => {
        setSource(src);
        setStatus((s) => (s === "sent" ? "idle" : s));
        setOpen(true);
    }, []);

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
        if (status === "sent") setForm(emptyForm);
    };

    const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        setError("");
        try {
            const res = await fetch("/api/query", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, source }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
            setStatus("sent");
        } catch (err) {
            setError(err.message);
            setStatus("error");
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

                    {status === "sent" ? (
                        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-brand/40 bg-brand/12 text-brand">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 6 9 17l-5-5" />
                                </svg>
                            </div>
                            <Dialog.Title className="text-xl font-bold text-ink">Thanks, {form.name.split(" ")[0]}!</Dialog.Title>
                            <Dialog.Description className="max-w-sm text-sm text-mute">
                                We&apos;ve got your query. Check WhatsApp for a message from us — we&apos;ll get back to you shortly.
                            </Dialog.Description>
                            <Dialog.Close className="softles-secondary-button mt-3 !py-2.5 !text-sm">Close</Dialog.Close>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="pr-10">
                                <Dialog.Title className="text-xl sm:text-2xl font-bold text-ink">Send us a query</Dialog.Title>
                                <Dialog.Description className="mt-1.5 text-sm text-mute">
                                    Tell us what you need. We&apos;ll reply on WhatsApp.
                                </Dialog.Description>
                            </div>

                            <label className="sr-only" htmlFor="q-name">Name</label>
                            <input id="q-name" type="text" autoComplete="name" placeholder="Your name *" required maxLength={100}
                                value={form.name} onChange={update("name")} className={fieldClass} />

                            <label className="sr-only" htmlFor="q-phone">WhatsApp number</label>
                            <input id="q-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="WhatsApp number *" required maxLength={30}
                                pattern="[0-9+()\-\s]{10,}" title="Enter a valid phone number, with country code if outside India"
                                value={form.phone} onChange={update("phone")} className={fieldClass} />

                            <label className="sr-only" htmlFor="q-org">Organization</label>
                            <input id="q-org" type="text" autoComplete="organization" placeholder="Organization" maxLength={150}
                                value={form.organization} onChange={update("organization")} className={fieldClass} />

                            <label className="sr-only" htmlFor="q-message">Your query</label>
                            <textarea id="q-message" placeholder="Your query *" rows={4} required maxLength={2000}
                                value={form.message} onChange={update("message")} className={`${fieldClass} resize-none`} />

                            {/* Honeypot for bots — hidden from people and screen readers. */}
                            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                                value={form.website} onChange={update("website")} className="absolute -left-[9999px] h-0 w-0 opacity-0" />

                            <button type="submit" disabled={status === "sending"}
                                className="softles-primary-button mt-1 w-full justify-center disabled:cursor-not-allowed disabled:opacity-80 disabled:hover:translate-y-0">
                                {status === "sending" ? "Sending…" : "Send query"}
                            </button>
                            {status === "error" && (
                                <p role="alert" className="text-center text-xs text-brand">{error}</p>
                            )}
                            <p className="text-center text-xs text-dim">
                                By sending, you agree to receive a WhatsApp reply from SoftLes about your query.
                            </p>
                        </form>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
