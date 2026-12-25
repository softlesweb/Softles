"use client";

import { useCallback, useRef, useState } from "react";

// The enquiry form on the /book page. The query is one line, since it's quoted
// back in the WhatsApp acknowledgement; longer detail goes in Notes, which only
// the team sees (in the email). It sends to /api/query, which emails the team and replies to the
// person on WhatsApp through SandeshSetu.

const fieldClass =
    "w-full bg-page border border-line hover:border-line-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15 transition-colors duration-200 text-ink placeholder-dim rounded-lg px-4 py-3 text-sm";

// Country codes for the WhatsApp number. India first and selected by default;
// the rest are where enquiries most often come from. A number from anywhere
// else can be typed with its own +code, which then takes priority.
export const COUNTRY_CODES = [
    { code: "+91", flag: "🇮🇳", name: "India" },
    { code: "+971", flag: "🇦🇪", name: "United Arab Emirates" },
    { code: "+966", flag: "🇸🇦", name: "Saudi Arabia" },
    { code: "+974", flag: "🇶🇦", name: "Qatar" },
    { code: "+968", flag: "🇴🇲", name: "Oman" },
    { code: "+965", flag: "🇰🇼", name: "Kuwait" },
    { code: "+973", flag: "🇧🇭", name: "Bahrain" },
    { code: "+1", flag: "🇺🇸", name: "United States / Canada" },
    { code: "+44", flag: "🇬🇧", name: "United Kingdom" },
    { code: "+61", flag: "🇦🇺", name: "Australia" },
    { code: "+64", flag: "🇳🇿", name: "New Zealand" },
    { code: "+65", flag: "🇸🇬", name: "Singapore" },
    { code: "+60", flag: "🇲🇾", name: "Malaysia" },
    { code: "+49", flag: "🇩🇪", name: "Germany" },
    { code: "+33", flag: "🇫🇷", name: "France" },
    { code: "+31", flag: "🇳🇱", name: "Netherlands" },
    { code: "+353", flag: "🇮🇪", name: "Ireland" },
    { code: "+27", flag: "🇿🇦", name: "South Africa" },
    { code: "+243", flag: "🇨🇩", name: "DR Congo" },
    { code: "+254", flag: "🇰🇪", name: "Kenya" },
    { code: "+234", flag: "🇳🇬", name: "Nigeria" },
    { code: "+977", flag: "🇳🇵", name: "Nepal" },
    { code: "+880", flag: "🇧🇩", name: "Bangladesh" },
    { code: "+94", flag: "🇱🇰", name: "Sri Lanka" },
];

const emptyForm = { name: "", countryCode: "+91", phone: "", organization: "", message: "", notes: "", website: "" };

/** Joins the picked country code and the typed number, e.g. "+91 9876543210". */
function fullPhone({ countryCode, phone }) {
    const typed = phone.trim();
    if (typed.startsWith("+")) return typed; // the person typed their own code
    let local = typed.replace(/\D/g, "").replace(/^0+/, ""); // drop a leading trunk 0, e.g. 098765… → 98765…
    // The code typed again without "+", e.g. 919876543210 with +91 picked. Local
    // numbers are at least 9 digits after the code, so a real number isn't cut.
    const cc = countryCode.slice(1);
    if (local.startsWith(cc) && local.length >= cc.length + 9) local = local.slice(cc.length);
    return `${countryCode} ${local}`;
}

/** Form state and submit. Kept in the parent so the pop-up remembers what was typed between opens. */
export function useQueryForm() {
    const [form, setForm] = useState(emptyForm);
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error
    const [error, setError] = useState("");
    const statusRef = useRef(status);
    statusRef.current = status;

    const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const submit = async (source) => {
        setStatus("sending");
        setError("");
        try {
            const res = await fetch("/api/query", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, phone: fullPhone(form), source }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
            setStatus("sent");
        } catch (err) {
            setError(err.message);
            setStatus("error");
        }
    };

    // After a successful send, start the next query from a blank form.
    const reset = useCallback(() => {
        if (statusRef.current !== "sent") return;
        setForm(emptyForm);
        setStatus("idle");
    }, []);

    return { form, update, status, error, submit, reset };
}

/**
 * The form itself. `Title` and `Description` let the pop-up pass Radix's
 * accessible dialog parts; the page uses plain headings. `doneAction` is the
 * button shown after sending (Close in the pop-up, Send another on the page).
 */
export default function QueryForm({
    q,
    source,
    idPrefix = "q",
    Title = "h2",
    Description = "p",
    title = "Send us a query",
    description = "Tell us what you need. We'll reply on WhatsApp.",
    titleClassName = "text-xl sm:text-2xl font-bold text-ink",
    headerClassName = "",
    doneAction = null,
}) {
    const { form, update, status, error, submit } = q;

    if (status === "sent") {
        return (
            <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-brand/40 bg-brand/12 text-brand">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                    </svg>
                </div>
                <Title className="text-xl font-bold text-ink">Thanks, {form.name.split(" ")[0]}!</Title>
                <Description className="max-w-sm text-sm text-mute">
                    We&apos;ve got your query. Check WhatsApp for a message from us — we&apos;ll get back to you shortly.
                </Description>
                {doneAction}
            </div>
        );
    }

    const id = (name) => `${idPrefix}-${name}`;

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                submit(source);
            }}
            className="flex flex-col gap-4"
        >
            <div className={headerClassName}>
                <Title className={titleClassName}>{title}</Title>
                <Description className="mt-1.5 text-sm text-mute">{description}</Description>
            </div>

            <label className="sr-only" htmlFor={id("name")}>Name</label>
            <input id={id("name")} type="text" autoComplete="name" placeholder="Your name *" required maxLength={100}
                value={form.name} onChange={update("name")} className={fieldClass} />

            <div className="flex gap-2">
                <label className="sr-only" htmlFor={id("code")}>Country code</label>
                {/* Own arrow instead of the browser's, so it sits inside the padding. */}
                <div className="relative shrink-0">
                    <select id={id("code")} autoComplete="tel-country-code" value={form.countryCode} onChange={update("countryCode")}
                        className={`${fieldClass} !w-auto cursor-pointer appearance-none !pr-10`}>
                        {COUNTRY_CODES.map((c) => (
                            <option key={c.code + c.name} value={c.code} title={c.name}>
                                {c.flag} {c.code}
                            </option>
                        ))}
                    </select>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mute">
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </div>
                <label className="sr-only" htmlFor={id("phone")}>WhatsApp number</label>
                <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="WhatsApp number *" required maxLength={30}
                    pattern="[0-9+()\-\s]{6,}" title="Enter a valid phone number"
                    value={form.phone} onChange={update("phone")} className={`${fieldClass} min-w-0`} />
            </div>

            <label className="sr-only" htmlFor={id("org")}>Organization</label>
            <input id={id("org")} type="text" autoComplete="organization" placeholder="Organization" maxLength={150}
                value={form.organization} onChange={update("organization")} className={fieldClass} />

            {/* One line: it's quoted in the WhatsApp reply ("We've noted your interest in …"). */}
            <label className="sr-only" htmlFor={id("message")}>Your query</label>
            <input id={id("message")} type="text" placeholder="Your query *" required maxLength={120}
                value={form.message} onChange={update("message")} className={fieldClass} />

            {/* Only the team sees notes; they are not part of the WhatsApp reply. */}
            <label className="sr-only" htmlFor={id("notes")}>Notes</label>
            <textarea id={id("notes")} placeholder="Notes (budget, timeline, links…)" rows={4} maxLength={2000}
                value={form.notes} onChange={update("notes")} className={`${fieldClass} resize-none`} />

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
    );
}
