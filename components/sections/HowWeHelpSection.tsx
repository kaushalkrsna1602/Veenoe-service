"use client";

import { motion } from "motion/react";

const steps = [
  {
    title: "We identify your audience first",
    description:
      "Before we design or build anything, we understand who you are selling to, what they care about, and what they need to trust you faster.",
  },
  {
    title: "We find the real reason your site is underperforming",
    description:
      "We look at slow pages, unclear messaging, weak structure, and technical gaps so we can fix the root cause instead of applying surface-level changes.",
  },
  {
    title: "We build around your business, not a copied template",
    description:
      "Your website, app, or workflow is shaped around your service, content, and market rather than reusing the same structure that works for unrelated brands.",
  },
  {
    title: "We adapt the experience for your audience",
    description:
      "We tailor the language, flow, and visual direction to feel familiar and credible for the users you want to attract, including Indian market context where it matters.",
  },
];

export function HowWeHelpSection() {
  return (
    <section className="px-6 py-24 md:px-20 md:py-32" id="how-we-help">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-3xl"
        >
          <p className="mb-4 text-xs font-black uppercase tracking-[0.28em] text-primary">
            How We Help
          </p>
          <h2 className="font-serif text-4xl font-extrabold leading-tight text-indigo-charcoal dark:text-chai-cream md:text-6xl">
            One focused process to make your digital presence work harder
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary/70 dark:text-chai-cream/70 md:text-lg">
            We keep the journey simple: understand your business, fix the bottlenecks, and build a sharper experience that feels relevant to your audience and easier for your team to maintain.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.75, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[2rem] border border-indigo-charcoal/10 bg-white/40 p-7 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_28px_80px_-40px_rgba(214,166,72,0.35)] dark:border-white/10 dark:bg-white/5"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary/12 text-sm font-black tracking-wide text-primary">
                0{index + 1}
              </div>
              <h3 className="mb-3 font-serif text-2xl font-bold text-indigo-charcoal dark:text-chai-cream">
                {step.title}
              </h3>
              <p className="leading-relaxed text-secondary/70 dark:text-chai-cream/70">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
