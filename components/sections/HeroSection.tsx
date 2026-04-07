"use client";

import { motion } from "motion/react";

export function HeroSection() {
  const scrollToHowWeHelp = () => {
    document.getElementById("how-we-help")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative px-6 md:px-20 py-12 lg:py-16 max-w-7xl mx-auto overflow-hidden min-h-[calc(100vh-100px)] flex items-center">
      <div className="absolute inset-0 mandala-bg pointer-events-none -z-10" />
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 w-full items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:gap-10 z-10"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 w-fit">
            <span className="material-symbols-outlined text-[14px] text-primary">flare</span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-primary">AI and Web Consulting</span>
          </div>

          <h1 className="font-serif text-[clamp(3.7rem,6.8vw,7.2rem)] text-indigo-charcoal dark:text-chai-cream leading-[0.9] tracking-tighter font-black drop-shadow-sm">
            Build a strong <br /> digital presence <br /> <span className="italic text-primary">with AI</span>
          </h1>

          <p className="text-secondary/70 dark:text-chai-cream/70 text-base md:text-lg leading-relaxed max-w-lg tracking-wide font-normal">
            Veenoe helps growing businesses launch credible websites, modernize existing platforms, and implement AI workflows that actually reduce manual effort.
            <br /><br />
            If your current site feels slow, expensive to maintain, or unable to support your next phase of growth, we redesign the experience, improve performance, and build systems that can scale with you.
          </p>

          <div className="flex flex-wrap gap-5 pt-6">
            <button
              type="button"
              onClick={scrollToHowWeHelp}
              className="bg-indigo-charcoal dark:bg-chai-cream text-white dark:text-indigo-charcoal px-10 py-5 rounded-2xl font-extrabold tracking-widest uppercase text-xs hover:bg-indigo-charcoal/95 dark:hover:bg-chai-cream/90 shadow-2xl transition-all hover:translate-y-[-2px]"
            >
              See How We Help
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center items-center w-full min-h-[350px] lg:min-h-[500px]"
        >
          <div className="absolute w-[120%] h-[120%] max-w-[600px] max-h-[600px] orb-glow animate-pulse-glow rounded-full"></div>
          
          <div className="relative w-full aspect-square max-w-[320px] lg:max-w-[480px] rounded-full flex items-center justify-center p-8 lg:p-14 bg-white/5 backdrop-blur-3xl border border-white/40 dark:border-white/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] dark:shadow-[0_40px_100px_-20px_rgba(255,255,255,0.03)] opacity-100 z-10 mx-auto">
            <div className="absolute inset-0 opacity-[0.03] mandala-bg scale-150 rotate-45 rounded-full pointer-events-none"></div>
            <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/10 via-white/40 dark:via-white/5 to-indigo-charcoal/5 dark:to-transparent flex items-center justify-center border border-white/30 dark:border-white/10 shadow-inner">
              <span className="material-symbols-outlined text-indigo-charcoal/80 dark:text-chai-cream/80 !text-[80px] lg:!text-[140px] font-thin drop-shadow-2xl select-none pt-4">rocket_launch</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
