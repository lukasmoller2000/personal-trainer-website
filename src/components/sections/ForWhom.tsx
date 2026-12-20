"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { useI18n } from "@/components/i18n/LocaleProvider";

export function ForWhom() {
  const { t } = useI18n();

  return (
    <AnimatedSection className="bg-ink text-cream">
      <div className="container-custom">
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-sage">
            {t.forWhom.eyebrow}
          </span>
          <h2 className="font-display text-4xl font-extrabold italic tracking-tight text-white text-balance sm:text-5xl md:text-6xl">
            {t.forWhom.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
            {t.forWhom.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {t.forWhom.items.map((item) => (
            <motion.article
              key={item.number}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="group rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-sage/40 md:p-8"
            >
              <div className="mb-5 h-px w-8 bg-sage transition-all duration-300 group-hover:w-14" />
              <p className="font-display text-sm font-semibold tracking-[0.18em] text-sage">
                {item.number}
              </p>
              <h3 className="mt-3 font-display text-2xl font-extrabold italic tracking-tight text-white uppercase md:text-[1.75rem]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/60">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
