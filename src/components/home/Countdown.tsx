import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useChristmasCountdown } from '../../hooks/useChristmasCountdown';

interface TimeBlockProps {
  value: number;
  label: string;
}

function TimeBlock({ value, label }: TimeBlockProps) {
  const padded = String(value).padStart(2, '0');
  const prefersReduced = useReducedMotion();

  return (
    <div className="group relative flex min-w-[68px] flex-col items-center overflow-hidden rounded border border-cream/15 bg-forest/75 px-3 py-2.5 transition-colors duration-300 hover:border-gold/45 sm:min-w-[82px] sm:px-4 sm:py-3">
      <span
        className="pointer-events-none absolute top-0 right-3 left-3 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
        aria-hidden="true"
      />
      <div className="relative h-8 overflow-hidden sm:h-9">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={prefersReduced ? { opacity: 1 } : { y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { y: 10, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="block font-serif text-2xl font-medium leading-8 tracking-tight text-cream tabular-nums sm:text-3xl sm:leading-9"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-cream/55 sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  const { days, hours, minutes, seconds, targetYear, isChristmasDay } =
    useChristmasCountdown();

  return (
    <section
      aria-label="Đếm ngược Giáng sinh"
      className="border-y border-cream/10 bg-forest-dark py-6 text-cream sm:py-7"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12 xl:px-16">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            <span aria-hidden="true">✦</span>
            <span>Đếm Ngược Mùa Lễ Hội</span>
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-cream sm:text-[1.85rem]">
            {isChristmasDay ? 'Giáng sinh đã về rồi' : 'Giáng sinh đang đến gần'}
          </h2>
          <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-cream/50">
            25 Tháng 12{targetYear !== new Date().getFullYear() ? ` · ${targetYear}` : ''}
          </p>
        </div>

        <div
          className="grid w-full grid-cols-4 gap-2.5 sm:w-auto sm:gap-3"
          aria-live="off"
          role="timer"
        >
          <TimeBlock value={days} label="Ngày" />
          <TimeBlock value={hours} label="Giờ" />
          <TimeBlock value={minutes} label="Phút" />
          <TimeBlock value={seconds} label="Giây" />
        </div>
      </div>
    </section>
  );
}
