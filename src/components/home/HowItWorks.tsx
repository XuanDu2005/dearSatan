import { motion, useReducedMotion } from 'framer-motion';
import { PenLine, Send, Sparkles } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../services/templates';

const STEP_ICONS = [PenLine, Sparkles, Send] as const;

export function HowItWorks() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative bg-cream py-20 text-forest sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            <span aria-hidden="true">✦</span>
            <span>Những Điều Nhỏ Bé</span>
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2.5 font-serif text-4xl font-medium tracking-tight text-forest sm:text-[2.75rem]"
          >
            Từ trái tim bạn đến hộp thư của họ
          </h2>
          <p className="mt-2.5 text-sm text-forest/65 sm:text-base">
            Một chút phép màu Giáng sinh, gửi trao qua ba bước giản dị.
          </p>
        </motion.div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          <div
            className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden border-t border-dashed border-gold-dark/35 md:block"
            aria-hidden="true"
          />

          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? PenLine;

            return (
              <motion.article
                key={step.stepNumber}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="group relative flex flex-col overflow-hidden rounded-md border border-forest/10 bg-cream-soft p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:border-gold/70 hover:shadow-[var(--shadow-card-hover)] sm:p-7"
              >
                <span
                  className="pointer-events-none absolute top-0 right-0 left-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-burgundy via-gold to-forest transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-burgundy/20 bg-burgundy/8 text-burgundy transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <span className="font-serif text-base italic text-forest/35 transition-colors group-hover:text-burgundy/65">
                    {step.stepNumber}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-medium text-forest">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-forest/70 sm:text-sm">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
