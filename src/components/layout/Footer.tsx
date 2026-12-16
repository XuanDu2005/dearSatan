import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollTo = (sectionId: string) => {
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <footer className="bg-forest-dark text-cream">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <BrandLogo showTagline />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-cream/55">
              Những lá thư Giáng sinh cá nhân hóa, gói trọn hơi ấm kỷ niệm và
              nét cổ điển mùa đông.
            </p>
          </div>

          <nav
            aria-label="Điều hướng chân trang"
            className="flex flex-wrap items-center gap-6 text-xs text-cream/70"
          >
            <button
              type="button"
              onClick={() => handleScrollTo('how-it-works')}
              className="cursor-pointer transition-colors hover:text-gold"
            >
              Cách hoạt động
            </button>
            <button
              type="button"
              onClick={() => handleScrollTo('templates')}
              className="cursor-pointer transition-colors hover:text-gold"
            >
              Mẫu thư
            </button>
            <Link
              to="/create"
              className="inline-flex items-center gap-1 transition-colors hover:text-gold"
            >
              Viết thư ngay
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-[10px] tracking-[0.18em] text-cream/45 uppercase sm:flex-row sm:items-center">
          <p>© {currentYear} Dear Santa</p>
          <p>Gói trọn yêu thương cho mùa Giáng sinh ✦</p>
        </div>
      </div>
    </footer>
  );
}
