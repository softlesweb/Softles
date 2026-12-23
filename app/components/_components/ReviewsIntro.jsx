"use client";

import { motion } from "framer-motion";
import WordReveal from "./WordReveal";
import { enter } from "./motion-presets";

export default function ReviewsIntro() {
  return (
    <div className="flex flex-col">
      <motion.div {...enter(0)} className="softles-eyebrow mb-2">
        <span className="softles-eyebrow-line" />
        <span className="softles-eyebrow-text">Google reviews</span>
      </motion.div>
      <WordReveal as="span" className="mt-2 mb-2 lg:mb-0 service-section-heading text-ink">
        What our clients say
      </WordReveal>
      <motion.span {...enter(2)} className="text-sm sm:text-base text-mute mt-2 max-w-2xl leading-relaxed">
        Reviews from our Google Business Profile, as clients left them.
      </motion.span>
    </div>
  );
}
