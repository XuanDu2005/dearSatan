import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

interface BrandLogoProps {
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({ showTagline = false, className = '' }: BrandLogoProps) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-start gap-2.5 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${className}`}
      aria-label="Trang chủ Dear Santa"
    >
      <Mail
        className="mt-1 h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-hover:scale-105"
        strokeWidth={1.6}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-medium tracking-wide text-cream sm:text-[1.35rem]">
          Dear Santa
        </span>
        {showTagline && (
          <span className="mt-1.5 font-serif text-sm italic text-cream/65">
            Một lá thư nhỏ, gói trọn yêu thương.
          </span>
        )}
      </span>
    </Link>
  );
}
