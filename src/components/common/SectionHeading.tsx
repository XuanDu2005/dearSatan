import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface FadeInProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
}

export function FadeIn({
  children,
  delay = 0,
  yOffset = 18,
  className = '',
  ...props
}: FadeInProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const eyebrowColor = tone === 'dark' ? 'text-burgundy' : 'text-gold';
  const titleColor = tone === 'dark' ? 'text-forest' : 'text-cream';
  const subtitleColor = tone === 'dark' ? 'text-forest/75' : 'text-cream/80';

  return (
    <FadeIn className={`max-w-2xl ${alignClass}`}>
      <p
        className={`mb-3 text-xs font-semibold uppercase tracking-[0.22em] ${eyebrowColor}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}
