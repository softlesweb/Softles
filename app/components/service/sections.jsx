"use client";

// Data-driven versions of the sections every service page is built from
// (see app/shopify-development/components). Newer pages compose these with
// page-specific copy instead of copying each section file.

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import WordReveal from "../_components/WordReveal";
import SpotlightServiceCard from "../_components/SpotlightServiceCard";
import ProcessSteps from "../_components/ProcessSteps";
import TechMarquee from "../_components/TechMarquee";
import ProjectDeviceSlider from "../_components/ProjectDeviceSlider";
import FaqSection from "../_components/FaqSection";
import { enter } from "../_components/motion-presets";
import { projects as allProjects } from "../../work/projects";

const EASE = [0.22, 1, 0.36, 1];

const toneClass = (tone) =>
  tone === "secondary" ? "softles-section-secondary" : "softles-section-primary";

export function SectionIntro({ eyebrow, title, copy, center = false, className = "mb-10" }) {
  return (
    <div className={`${center ? "text-center" : "max-w-3xl"} ${className}`}>
      <motion.div {...enter(0)} className={`softles-eyebrow mb-2 ${center ? "justify-center" : ""}`}>
        <span className="softles-eyebrow-line" />
        <span className="softles-eyebrow-text">{eyebrow}</span>
      </motion.div>
      <WordReveal as="h2" className="service-section-heading text-ink">
        {title}
      </WordReveal>
      {copy && (
        <motion.p {...enter(2)} className={`softles-section-copy ${center ? "mx-auto" : "max-w-2xl"}`}>
          {copy}
        </motion.p>
      )}
    </div>
  );
}

/** Spotlight cards — the "Capabilities" block. */
export function ServicesSection({ id = "services", tone, eyebrow = "Capabilities", title, copy, services }) {
  const cols = services.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <section className={toneClass(tone)} id={id}>
      <div className="service-page-container">
        <SectionIntro eyebrow={eyebrow} title={title} copy={copy} />
        <div className={`grid grid-cols-1 md:grid-cols-2 ${cols} gap-5 items-stretch`}>
          {services.map((s, idx) => (
            <SpotlightServiceCard
              key={s.title}
              idx={idx}
              icon={s.icon}
              title={s.title}
              desc={s.desc}
              bullets={s.bullets}
              badge={s.badge}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Borderless two-column icon list — used for platform advantages, symptoms, guarantees. */
export function FeatureListSection({ id, tone = "secondary", eyebrow, title, copy, items, children }) {
  return (
    <section className={toneClass(tone)} id={id}>
      <div className="service-page-container">
        <SectionIntro eyebrow={eyebrow} title={title} copy={copy} className="mb-4" />
        {children}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-16">
          {items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
              className="group flex items-start gap-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand transition-all duration-300 group-hover:border-brand/60 group-hover:bg-brand/15">
                {item.icon}
              </span>
              <div>
                <h3 className="text-base font-bold text-ink leading-snug mb-2">{item.title}</h3>
                <p className="text-mute/75 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Linear-style bento — "Why SoftLes". Items with `big` span two columns and can carry a stat chip. */
export function BenefitsSection({ id = "why-softles", tone = "secondary", eyebrow = "Why SoftLes", title, copy, items }) {
  return (
    <section className={toneClass(tone)} id={id}>
      <div className="service-page-container">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-10">
          <div className="max-w-xl">
            <div className="softles-eyebrow mb-3">
              <span className="softles-eyebrow-line" />
              <span className="softles-eyebrow-text">{eyebrow}</span>
            </div>
            <WordReveal as="h2" className="service-section-heading text-ink mb-4">
              {title}
            </WordReveal>
            <p className="softles-section-copy max-w-lg">{copy}</p>
          </div>
          <Link href="/#book-call" className="softles-primary-button group w-full sm:w-auto shrink-0">
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
          {items.map((b, idx) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE }}
              className={`group relative overflow-hidden rounded-2xl border border-line/80 bg-gradient-to-b from-panel to-deep p-6 transition-colors duration-300 hover:border-brand/40 ${b.big ? "sm:col-span-2" : ""}`}
            >
              {b.big && (
                <div aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 bg-[radial-gradient(closest-side,rgba(255,77,87,0.12),transparent)]" />
              )}
              <div className="relative">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand transition-all duration-300 group-hover:border-brand/60">
                  {b.icon}
                </span>
                <h3 className="mt-4 text-base font-bold text-ink leading-snug">{b.title}</h3>
                <p className="mt-2 text-sm text-mute/75 leading-relaxed">{b.desc}</p>
                {b.stat && (
                  <span className="mt-4 inline-block rounded-lg border border-brand/30 bg-brand/[0.08] px-2.5 py-1.5 text-xs font-bold text-brand-2">
                    {b.stat}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection({ id = "process", tone, eyebrow = "How We Work", title, copy, steps }) {
  return (
    <section className={toneClass(tone)} id={id}>
      <div className="service-page-container">
        <SectionIntro eyebrow={eyebrow} title={title} copy={copy} center className="mb-12" />
        <ProcessSteps steps={steps} />
      </div>
    </section>
  );
}

export function TechSection({ id = "tech-stack", tone = "secondary", eyebrow = "Technology Stack", title = "Tools & Technologies", copy, techs }) {
  return (
    <section className={toneClass(tone)} id={id}>
      <div className="service-page-container">
        <SectionIntro eyebrow={eyebrow} title={title} copy={copy} center />
        <TechMarquee techs={techs} />
      </div>
    </section>
  );
}

/** Live work from app/work/projects.js, picked by slug. */
export function ProjectsSection({ id = "projects", tone, eyebrow = "Featured Work", title, copy, slugs }) {
  const shown = slugs.map((slug) => allProjects.find((p) => p.slug === slug)).filter(Boolean);
  return (
    <section className={toneClass(tone)} id={id}>
      <div className="service-page-container">
        <SectionIntro eyebrow={eyebrow} title={title} copy={copy} className="" />
      </div>
      <ProjectDeviceSlider projects={shown} />
    </section>
  );
}

/** Cards that link to other service pages (sub-services on a hub, related services elsewhere). */
export function LinkCardsSection({ id = "related", tone, eyebrow, title, copy, cards }) {
  const cols = cards.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <section className={toneClass(tone)} id={id}>
      <div className="service-page-container">
        <SectionIntro eyebrow={eyebrow} title={title} copy={copy} />
        <div className={`grid grid-cols-1 md:grid-cols-2 ${cols} gap-5 items-stretch`}>
          {cards.map((c, idx) => (
            <motion.div
              key={c.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
              className="h-full"
            >
              <Link
                href={c.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/80 bg-gradient-to-b from-panel to-deep p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50"
              >
                <div aria-hidden="true" className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 bg-[radial-gradient(closest-side,rgba(255,77,87,0.12),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                    {c.icon}
                  </span>
                  {c.tag && (
                    <span className="rounded-full border border-line px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-dim">
                      {c.tag}
                    </span>
                  )}
                </div>
                <h3 className="relative mt-5 text-lg font-bold text-ink leading-snug">{c.title}</h3>
                <p className="relative mt-2 text-sm text-mute/80 leading-relaxed">{c.desc}</p>
                {c.bullets && (
                  <ul className="relative mt-5 flex flex-col gap-2 text-sm text-mute">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <span className="relative mt-auto pt-6 inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors group-hover:text-brand">
                  {c.cta || "Explore"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Side-by-side comparison of options (e.g. which website platform fits). */
export function ComparisonSection({ id = "compare", tone, eyebrow, title, copy, columns, rows }) {
  return (
    <section className={toneClass(tone)} id={id}>
      <div className="service-page-container">
        <SectionIntro eyebrow={eyebrow} title={title} copy={copy} />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="overflow-x-auto rounded-2xl border border-line/80 bg-gradient-to-b from-panel to-deep"
        >
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[22%] px-5 py-4 text-xs font-bold uppercase tracking-[0.14em] text-dim" />
                {columns.map((c) => (
                  <th key={c.title} scope="col" className="px-5 py-4 align-bottom">
                    <Link href={c.href} className="group inline-flex items-center gap-1.5 text-base font-bold text-ink hover:text-brand transition-colors">
                      {c.title}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.label} className={i < rows.length - 1 ? "border-b border-line/60" : ""}>
                  <th scope="row" className="px-5 py-4 align-top text-xs font-bold uppercase tracking-[0.12em] text-dim">
                    {r.label}
                  </th>
                  {r.values.map((v, j) => (
                    <td key={j} className="px-5 py-4 align-top text-mute leading-relaxed">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

export function FaqBlock({ title = "Frequently asked questions", copy, faqs, tone }) {
  return <FaqSection title={title} copy={copy} faqs={faqs} tone={tone} />;
}

export function CTASection({ eyebrow = "Let's Build Together", title, copy, primaryLabel = "Book Discovery Call" }) {
  return (
    <section id="cta" className="softles-section-secondary">
      <div className="service-page-container">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-panel to-deep p-8 sm:p-12 lg:p-20 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_50px_rgba(0,0,0,0.35)]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(55%_100%_at_50%_0%,rgba(255,255,255,0.05),transparent_70%)]" />
          <div className="relative z-10">
            <div className="softles-eyebrow justify-center mb-2">
              <span className="softles-eyebrow-line" />
              <span className="softles-eyebrow-text">{eyebrow}</span>
            </div>
            <WordReveal as="h2" className="service-section-heading text-ink mb-4">
              {title}
            </WordReveal>
            <p className="text-mute/80 max-w-xl mx-auto mb-8 lg:mb-10 text-sm sm:text-base leading-relaxed">{copy}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/#book-call" className="softles-primary-button w-full sm:w-auto group">
                <span>{primaryLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0" />
              </Link>
              <a href="mailto:info@softles.in" className="softles-secondary-button w-full sm:w-auto">
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
