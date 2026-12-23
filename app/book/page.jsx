import { MessageCircle, Mail, Phone, CheckCircle2 } from "lucide-react";
import Footer from "../components/Footer";
import BookForm from "./BookForm";

export const metadata = {
  title: "Book a Call — Send Us Your Query | SoftLes",
  description:
    "Tell us about your website, web app or automation project. Send a quick query and we'll reply on WhatsApp.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Book a Call with SoftLes",
    description: "Send a quick query about your project. We'll reply on WhatsApp.",
    url: "https://softles.in/book",
  },
};

const steps = [
  { title: "Send your query", desc: "Your name, WhatsApp number and a line or two about what you need." },
  { title: "We reply on WhatsApp", desc: "You'll get a message from us straight away, and a real reply from the team soon after." },
  { title: "A short discovery call", desc: "We talk through your goals and recommend an approach, free and with no obligation." },
];

const contacts = [
  { icon: Phone, label: "+91 89540 00202", href: "tel:+918954000202" },
  { icon: Mail, label: "info@softles.in", href: "mailto:info@softles.in" },
];

export default function BookPage() {
  return (
    <>
      <main className="softles-section-primary min-h-[80vh]">
        <div className="service-page-container">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-16">
            <div>
              <div className="softles-eyebrow mb-3">
                <span className="softles-eyebrow-line" />
                <span className="softles-eyebrow-text">Book a Call</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.05]">
                Let&apos;s talk about your project.
              </h1>
              <p className="softles-section-copy mt-5 max-w-xl">
                Websites, web apps or automation: tell us what you need and we&apos;ll get back to you on WhatsApp.
              </p>

              <ol className="mt-10 flex flex-col gap-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-brand/10 text-sm font-bold text-brand">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{s.title}</p>
                      <p className="mt-1 text-sm text-mute leading-relaxed">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 flex flex-col gap-3 border-t border-line pt-8 text-sm">
                {contacts.map(({ icon: Icon, label, href }) => (
                  <a key={href} href={href} className="flex w-fit items-center gap-2 text-mute transition-colors hover:text-brand">
                    <Icon className="h-4 w-4 text-brand" /> {label}
                  </a>
                ))}
                <p className="flex items-center gap-2 text-mute">
                  <MessageCircle className="h-4 w-4 text-brand" /> Or reply to our WhatsApp message any time
                </p>
              </div>
            </div>

            <div className="lg:sticky lg:top-28">
              <BookForm />
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-dim">
                <CheckCircle2 className="h-3.5 w-3.5" /> No spam. We only use your number to reply to this query.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
