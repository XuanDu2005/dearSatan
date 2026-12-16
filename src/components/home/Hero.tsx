import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ChristmasVillageIllustration } from '../common/ChristmasVillageIllustration';

interface HeroProps {
  onExploreTemplates: () => void;
}

export function Hero({ onExploreTemplates }: HeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex flex-1 items-center overflow-hidden bg-forest pt-24 pb-14 text-cream sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-winter-blue/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-gold/6 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 xl:px-16">
        {/* Left Column: Editorial Copy & CTAs */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            <motion.span
              animate={prefersReduced ? undefined : { opacity: [0.6, 1, 0.6], scale: [0.95, 1.1, 0.95] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              ✦
            </motion.span>
            <span>Bưu Điện Giáng Sinh</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-cream sm:text-6xl xl:text-[4.15rem]"
          >
            Biến Giáng Sinh Của Ai Đó{' '}
            <span className="block italic text-gold sm:whitespace-nowrap">
              Trở Nên Kỳ Diệu.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/75 sm:text-base lg:text-lg">
            Viết một lá thư Giáng sinh, khoác lên chút phép màu mùa lễ hội, và
            gửi bất ngờ đến người bạn thương chỉ bằng một đường link.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/create"
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-burgundy px-6 py-3 text-xs font-medium tracking-wide text-cream shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-light hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Viết Thư Của Bạn
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={onExploreTemplates}
              className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded border border-cream/25 bg-transparent px-6 py-3 text-xs font-medium tracking-wide text-cream/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/70 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Khám Phá Mẫu Thư
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="mt-6 font-serif text-sm italic text-cream/55">
            Một lá thư nhỏ, gói trọn yêu thương.{' '}
            <Link
              to="/letter/sample"
              className="ml-2 font-sans text-xs font-medium not-italic text-gold/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold"
            >
              Mở thử thư mẫu →
            </Link>
          </p>
        </motion.div>

        {/* Right Column: Christmas Village Illustration */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <ChristmasVillageIllustration />
        </motion.div>
      </div>
    </section>
  );
}
