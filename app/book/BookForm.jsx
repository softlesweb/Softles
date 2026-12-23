"use client";

import { useEffect, useState } from "react";
import QueryForm, { useQueryForm } from "../components/_components/QueryForm";

// The enquiry form on its own page. Add ?src=<label> to tag where the visitor
// came from, e.g. https://softles.in/book?src=qr — it shows in the team email.
export default function BookForm() {
    const q = useQueryForm();
    const [source, setSource] = useState("Book page");

    useEffect(() => {
        const src = new URLSearchParams(window.location.search).get("src");
        if (src) setSource(`Book page (${src.slice(0, 40)})`);
    }, []);

    return (
        <div className="relative rounded-2xl border border-line bg-panel p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
            <QueryForm
                q={q}
                source={source}
                idPrefix="book"
                title="Tell us about your project"
                description="A few details is all we need. We'll reply on WhatsApp."
                doneAction={
                    <button type="button" onClick={q.reset} className="softles-secondary-button mt-3 !py-2.5 !text-sm">
                        Send another query
                    </button>
                }
            />
        </div>
    );
}
