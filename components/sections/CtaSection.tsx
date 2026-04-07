"use client";

import { motion } from "motion/react";
import Link from "next/link";

export function CtaSection() {
  return (
    <section className="px-6 py-32 md:py-40 text-center max-w-5xl mx-auto overflow-hidden relative" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="font-serif text-5xl md:text-7xl mb-8 md:mb-10 font-extrabold tracking-tighter text-indigo-charcoal dark:text-chai-cream">
          Ready to update your digital presence?
        </h2>
        <p className="text-secondary/60 dark:text-chai-cream/60 mb-12 md:mb-16 text-xs font-black tracking-[0.4em] uppercase">
          Start the conversation directly on WhatsApp
        </p>

        <div className="p-[1.5px] rounded-[2rem] md:rounded-[3rem] bg-gradient-to-br from-primary/30 via-secondary/10 dark:via-white/50 to-indigo-charcoal/10 shadow-soft-layer">
          <div className="bg-white/40 dark:bg-white/5 backdrop-blur-3xl rounded-[1.95rem] md:rounded-[2.95rem] p-8 md:p-20 shadow-pressed border border-white/60 dark:border-white/10">
            <div className="mx-auto max-w-2xl">
              <Link
                href="https://wa.me/917461810464?text=Hi%2C%20I%20want%20to%20create%20a%20website%20or%20update%20my%20existing%20website."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-primary px-10 py-5 text-xs font-extrabold uppercase tracking-widest text-indigo-charcoal shadow-xl shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-2xl"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
