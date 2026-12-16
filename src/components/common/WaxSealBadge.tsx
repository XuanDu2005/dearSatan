import { Snowflake, Sparkles, Trees } from 'lucide-react';
import type { SealColor, StampEmblem } from '../../types/letter';
import { SEAL_OPTIONS } from '../../services/templates';

interface WaxSealBadgeProps {
  sealColor: SealColor;
  stampEmblem: StampEmblem;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-10 w-10',
  md: 'h-14 w-14',
  lg: 'h-16 w-16',
};

const ICON_SIZES = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export function WaxSealBadge({
  sealColor,
  stampEmblem,
  size = 'md',
  className = '',
}: WaxSealBadgeProps) {
  const seal =
    SEAL_OPTIONS.find((item) => item.id === sealColor) ?? SEAL_OPTIONS[0];

  const renderEmblem = () => {
    const iconClass = `${ICON_SIZES[size]} text-gold`;
    if (stampEmblem === 'snowflake') {
      return <Snowflake className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
    }
    if (stampEmblem === 'star') {
      return <Sparkles className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
    }
    return <Trees className={iconClass} strokeWidth={1.7} aria-hidden="true" />;
  };

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full shadow-lg ${SIZE_CLASSES[size]} ${className}`}
      style={{
        backgroundColor: seal.hex,
        border: `2px solid ${seal.ringHex}`,
      }}
      aria-hidden="true"
    >
      <span className="flex h-[76%] w-[76%] items-center justify-center rounded-full border border-gold/55">
        {renderEmblem()}
      </span>
    </span>
  );
}
