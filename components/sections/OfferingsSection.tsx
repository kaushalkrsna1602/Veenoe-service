"use client";

import { motion } from "motion/react";
import { Bot, Brain, Gauge, Mic, Smartphone, WandSparkles } from "lucide-react";

const offerings = [
  {
    icon: Brain,
    title: "AI implementation for your business",
    points: [
      "Find repetitive work across sales, support, operations, or internal coordination.",
      "Introduce AI where it creates real time savings instead of adding noise.",
      "Turn manual workflows into more reliable systems your team can actually use.",
    ],
  },
  {
    icon: Gauge,
    title: "Performance and maintenance improvement",
    points: [
      "Improve site speed, experience, and code quality for your existing website or app.",
      "Target 25% to 50% lower maintenance effort by simplifying what slows your team down.",
      "Create a cleaner foundation that is easier to update and scale over time.",
    ],
  },
  {
    icon: Smartphone,
    title: "Android and iOS app builds",
    points: [
      "Build focused mobile products for customers, field teams, or internal operations.",
      "Design around real business usage instead of bloated feature lists.",
      "Keep the experience clear, fast, and easy for people to adopt.",
    ],
  },
  {
    icon: Bot,
    title: "AI agents and automation",
    points: [
      "Set up AI agents to support enquiry handling, internal tasks, or process automation.",
      "Connect tools and business logic so work moves with less manual follow-up.",
      "Reduce turnaround time while keeping control over how automation behaves.",
    ],
  },
  {
    icon: Mic,
    title: "Voice AI and conversational workflows",
    points: [
      "Explore voice-led experiences for support, lead capture, or internal operations.",
      "Make interactions easier for users who prefer speaking over filling long forms.",
      "Use conversational interfaces where they genuinely improve access and speed.",
    ],
  },
  {
    icon: WandSparkles,
    title: "AI services tailored to your workflow",
    points: [
      "Build custom AI-powered helpers around your actual documents, processes, and goals.",
      "Combine automation, prompts, and product design into one usable system.",
      "Focus on business impact, not trend-driven features.",
    ],
  },
];

export function OfferingsSection() {
  return (
    <section className="px-6 py-24 md:px-20 md:py-32" id="services">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-3xl"
        >
          <p className="mb-4 text-xs font-black uppercase tracking-[0.28em] text-primary">
            Offerings
          </p>
          <h2 className="font-serif text-4xl font-extrabold leading-tight text-indigo-charcoal dark:text-chai-cream md:text-6xl">
            What we can build and improve for you
          </h2>
          <p className="mt-6 text-base leading-relaxed text-secondary/70 dark:text-chai-cream/70 md:text-lg">
            Clear services, clear outcomes, and a format that helps people quickly understand where Veenoe can support their business.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {offerings.map((offering, index) => {
            const Icon = offering.icon;

            return (
              <motion.article
                key={offering.title}
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.75, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-[2rem] border border-indigo-charcoal/10 bg-white/40 p-7 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:border-primary/30 hover:bg-white/55 hover:shadow-[0_28px_80px_-40px_rgba(214,166,72,0.35)] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-6 w-6 text-primary" strokeWidth={2.2} />
                </div>
                <h3 className="mb-5 font-serif text-2xl font-bold text-indigo-charcoal dark:text-chai-cream">
                  {offering.title}
                </h3>
                <ul className="space-y-3">
                  {offering.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 leading-relaxed text-secondary/70 dark:text-chai-cream/70"
                    >
                      <span className="mt-2 h-2 w-2 rounded-full bg-primary/80" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
