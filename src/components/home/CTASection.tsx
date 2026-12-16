import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from '../common/SectionHeading';

const CTA_STARS = [
  { top: '18%', left: '14%', delay: 0 },
  { top: '32%', left: '84%', delay: 0.9 },
  { top: '72%', left: '22%', delay: 1.5 },
  { top: '68%', left: '78%', delay: 0.4 },
];

export function CTASection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-burgundy py-20 text-cream sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#D8B978 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
        aria-hidden="true"
      />

      {!prefersReduced &&
        CTA_STARS.map((star, index) => (
          <motion.span
            key={index}
            style={{ top: star.top, left: star.left }}
            animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.85, 1.15, 0.85] }}
            transition={{
              duration: 3.4,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute text-xs text-gold"
            aria-hidden="true"
          >
            ✦
          </motion.span>
        ))}

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <FadeIn>
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            <span aria-hidden="true">✦</span>
            <span>Từ Tận Đáy Lòng</span>
          </p>

          <h2
            id="cta-heading"
            className="mt-3 font-serif text-4xl font-medium leading-tight text-cream sm:text-5xl"
          >
            Gửi đi một chút phép màu Giáng sinh.
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-cream/80 sm:text-base">
            Trao cho người bạn thương một khoảnh khắc để mở ra, mỉm cười và lưu giữ mãi.
          </p>

          <div className="mt-7 flex justify-center">
            <Link
              to="/create"
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-gold px-7 py-3 text-xs font-semibold tracking-wide text-forest shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light hover:shadow-[0_10px_28px_-6px_rgba(216,185,120,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              Viết Thư Của Bạn
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
