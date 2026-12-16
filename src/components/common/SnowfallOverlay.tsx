import { motion, useReducedMotion } from 'framer-motion';

interface Flake {
  id: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  sway: number;
  blur: number;
  isCrystal: boolean;
}

const SNOWFLAKES: Flake[] = Array.from({ length: 42 }, (_, index) => {
  const isCrystal = index % 7 === 0;
  const isSoftLarge = index % 5 === 0 && !isCrystal;
  return {
    id: index,
    leftPercent: ((index * 29 + 7) % 97) + 1.5,
    size: isCrystal ? 11 : isSoftLarge ? 6 + (index % 3) : 2.5 + (index % 3),
    duration: 9 + (index % 7) * 1.8,
    delay: -((index * 1.3) % 12),
    opacity: isCrystal ? 0.45 : isSoftLarge ? 0.32 : 0.38 + (index % 4) * 0.11,
    sway: (index % 2 === 0 ? 1 : -1) * (14 + (index % 4) * 8),
    blur: isSoftLarge ? 1.2 : 0,
    isCrystal,
  };
});

interface SnowfallOverlayProps {
  enabled: boolean;
}

export function SnowfallOverlay({ enabled }: SnowfallOverlayProps) {
  const prefersReduced = useReducedMotion();

  if (!enabled || prefersReduced) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake) => (
        <motion.span
          key={flake.id}
          initial={{ y: '-6vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['-6vh', '106vh'],
            x: [0, flake.sway, -flake.sway * 0.6, flake.sway * 0.4, 0],
            rotate: flake.isCrystal ? [0, 180, 360] : 0,
            opacity: [0, flake.opacity, flake.opacity, 0],
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: `${flake.leftPercent}%`,
            width: flake.isCrystal ? undefined : `${flake.size}px`,
            height: flake.isCrystal ? undefined : `${flake.size}px`,
            filter: flake.blur ? `blur(${flake.blur}px)` : undefined,
          }}
          className={
            flake.isCrystal
              ? 'absolute -top-4 select-none text-[11px] leading-none text-cream drop-shadow-[0_1px_3px_rgba(16,45,37,0.35)]'
              : 'absolute -top-4 rounded-full bg-cream shadow-[0_0_6px_rgba(255,253,249,0.55)]'
          }
        >
          {flake.isCrystal ? '❄' : null}
        </motion.span>
      ))}
    </div>
  );
}
