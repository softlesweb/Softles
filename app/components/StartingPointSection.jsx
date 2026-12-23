"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import WordReveal from "./_components/WordReveal";
import { enter, EASE } from "./_components/motion-presets";

const MotionLink = motion.create(Link);

// "Which one are you?": four common starting points, each sending the visitor
// to the service page that fits.
const situations = [
  {
    num: "01",
    title: "Not online yet",
    desc: "Get found on Google with a website and business profile.",
    href: "/websites",
    cta: "See websites",
  },
  {
    num: "02",
    title: "Website needs a refresh",
    desc: "A faster site that brings you enquiries.",
    href: "/custom-website-development",
    cta: "See custom websites",
  },
  {
    num: "03",
    title: "Want to sell online",
    desc: "A Shopify or custom store for your catalogue.",
    href: "/shopify-development",
    cta: "See online stores",
  },
  {
    num: "04",
    title: "Outgrown your spreadsheets",
    desc: "A CRM, HRMS or portal built around the way you work.",
    href: "/web-apps",
    cta: "See web apps",
  },
  {
    num: "05",
    title: "Too much manual work",
    desc: "Automate replies, reminders and records on WhatsApp.",
    href: "/automations",
    cta: "See automations",
  },
];

export default function StartingPointSection() {
  return (
    <section id="starting-point" className="w-full py-12 md:pt-20 md:pb-24 overflow-x-clip border-t border-line bg-panel">
      <div className="service-page-container mx-auto w-full flex flex-col">
        <div className="flex flex-col">
          <motion.div {...enter(0)} className="softles-eyebrow mb-2">
            <span className="softles-eyebrow-line" />
            <span className="softles-eyebrow-text">Where to start</span>
          </motion.div>
          <WordReveal as="span" className="mt-2 mb-2 lg:mb-0 service-section-heading text-ink">
            Which one are you?
          </WordReveal>
          <motion.span {...enter(2)} className="text-sm sm:text-base text-mute mt-2 max-w-2xl leading-relaxed">
            Pick the one that sounds like your business and we&apos;ll show you where to begin.
          </motion.span>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {situations.map((s, idx) => (
            <MotionLink
              key={s.num}
              href={s.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 + idx * 0.08, ease: EASE } }}
              viewport={{ once: true, margin: "-50px" }}
              className={`group relative flex flex-col rounded-2xl border border-line bg-page p-6 md:p-8 transition-colors duration-300 hover:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${situations.length % 2 && idx === situations.length - 1 ? "md:col-span-2" : ""}`}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-sm font-bold text-brand">{s.num}</span>
                <h3 className="text-xl md:text-2xl font-bold text-ink leading-tight">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm md:text-base text-mute leading-relaxed">{s.desc}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand">
                {s.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </MotionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
