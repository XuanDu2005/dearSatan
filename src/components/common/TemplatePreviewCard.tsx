import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Gift, Snowflake, Trees } from 'lucide-react';
import type { LetterTemplate } from '../../types/letter';

interface TemplatePreviewCardProps {
  template: LetterTemplate;
  onSelect: (templateId: LetterTemplate['id']) => void;
  index: number;
}

function getCardBackdropClass(id: LetterTemplate['id']): string {
  if (id === 'a-very-merry-letter') return 'burgundy-stripes';
  if (id === 'first-snow') return 'bg-winter-blue';
  return 'bg-forest';
}

function CardEmblem({ id, color }: { id: LetterTemplate['id']; color: string }) {
  if (id === 'a-very-merry-letter') {
    return <Gift className="h-3.5 w-3.5" style={{ color }} aria-hidden="true" />;
  }
  if (id === 'first-snow') {
    return <Snowflake className="h-3.5 w-3.5" style={{ color }} aria-hidden="true" />;
  }
  return <Trees className="h-3.5 w-3.5" style={{ color }} aria-hidden="true" />;
}

export function TemplatePreviewCard({
  template,
  onSelect,
  index,
}: TemplatePreviewCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.11, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReduced ? undefined : { y: -5 }}
      onClick={() => onSelect(template.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(template.id);
        }
      }}
      aria-label={`Chọn mẫu thư ${template.name}`}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-md border border-forest/10 bg-cream-soft shadow-[var(--shadow-card)] transition-all duration-300 hover:border-gold/80 hover:shadow-[var(--shadow-card-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
    >
      {/* Top Visual Preview Area */}
      <div
        className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden p-6 ${getCardBackdropClass(
          template.id,
        )}`}
      >
        {/* Subtle Decorative Speckles / Snowflakes */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-45"
          style={{
            backgroundImage:
              template.id === 'first-snow'
                ? 'radial-gradient(#FAF3EA 1.3px, transparent 1.3px)'
                : 'radial-gradient(#D8B978 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
          aria-hidden="true"
        />

        {/* Subtle Satin Sheen Sweep on Hover */}
        <div
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          aria-hidden="true"
        />

        {/* Centered Square Stationery Card */}
        <div
          className="relative flex aspect-square w-[64%] max-w-[190px] flex-col items-center justify-center border p-2.5 shadow-lg transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03] group-hover:rotate-[-1deg]"
          style={{
            backgroundColor: template.palette.paper,
            borderColor: `${template.palette.secondary}88`,
            color: template.palette.ink,
          }}
        >
          {/* Thin Inner Hairline Border */}
          <div
            className="flex h-full w-full flex-col items-center justify-center border px-3 py-4 text-center"
            style={{ borderColor: `${template.palette.ink}28` }}
          >
            <CardEmblem id={template.id} color={template.palette.primary} />

            <p className="mt-2.5 text-[7px] font-semibold uppercase tracking-[0.22em] opacity-65">
              ✦ {template.cardKicker}
            </p>

            <p className="mt-2 font-serif text-lg leading-snug font-medium italic sm:text-xl">
              {template.cardHeadline}
            </p>

            <div
              className="mt-3 h-px w-8 opacity-35 transition-all duration-300 group-hover:w-12"
              style={{ backgroundColor: template.palette.ink }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Bottom Metadata Row */}
      <div className="flex items-center justify-between gap-3 bg-cream-soft px-5 py-4">
        <div className="min-w-0">
          <h3 className="font-serif text-xl font-medium text-forest transition-colors group-hover:text-burgundy">
            {template.name}
          </h3>
          <p className="mt-0.5 truncate text-xs text-forest/60">
            {template.subtitle}
          </p>
        </div>

        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-forest/55 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-forest group-hover:text-gold"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </motion.article>
  );
}
