import { motion } from 'motion/react';
import { TRUST_PILLARS } from '../data/helixData';

export function CraftSection() {
  return (
    <section
      id="why"
      className="relative flex min-h-[82vh] items-center bg-[#efe6d4] px-6 py-24 text-[#1b231e] md:px-[6vw]"
    >
      <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-[5vw]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 text-[11px] font-medium tracking-[0.35em] text-[#6a5320] uppercase">
            The standard
          </p>
          <h2
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.04] tracking-[0.01em] text-[#1b231e]"
            style={{ textWrap: 'balance' }}
          >
            Built to be trusted.
          </h2>
          <p className="mt-5 mb-8 max-w-[440px] text-[15px] leading-[1.68] text-[#4b5348]">
            Every product is tested for fit, grip and drop protection. Every repair uses quality
            parts, and comes with a written warranty.
          </p>
          <a
            href="#shop"
            className="inline-block border border-[#6a5320] px-7 py-3 text-xs font-medium tracking-[0.2em] text-[#6a5320] uppercase transition-colors duration-200 hover:bg-[#6a5320] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6a5320]"
          >
            See what we stock
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TRUST_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="border border-[#c8a15a]/45 bg-white/40 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#6a5320]"
            >
              <h3 className="font-display text-[26px] font-medium leading-tight text-[#1b231e]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5348]">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
