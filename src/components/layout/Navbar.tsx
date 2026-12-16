import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, Snowflake, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useSnowPreference } from '../../hooks/useSnowPreference';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [snowEnabled, toggleSnow] = useSnowPreference();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionNavigation = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  const navBackgroundClass =
    isHome && !isScrolled && !mobileMenuOpen
      ? 'bg-forest/80 backdrop-blur-sm border-b border-cream/10'
      : 'bg-forest/95 backdrop-blur-md border-b border-cream/12 shadow-sm';

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${navBackgroundClass}`}
    >
      <nav
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12 xl:px-16"
        aria-label="Điều hướng chính"
      >
        <BrandLogo />

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            onClick={() => handleSectionNavigation('how-it-works')}
            className="cursor-pointer rounded px-1 py-0.5 text-xs font-medium tracking-wide text-cream/80 transition-colors hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Cách hoạt động
          </button>
          <button
            type="button"
            onClick={() => handleSectionNavigation('templates')}
            className="cursor-pointer rounded px-1 py-0.5 text-xs font-medium tracking-wide text-cream/80 transition-colors hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Mẫu thư
          </button>

          <button
            type="button"
            onClick={toggleSnow}
            aria-pressed={snowEnabled}
            aria-label={snowEnabled ? 'Tắt hiệu ứng tuyết rơi' : 'Bật hiệu ứng tuyết rơi'}
            title={snowEnabled ? 'Tuyết rơi: Bật' : 'Tuyết rơi: Tắt'}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1.5 text-[11px] font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              snowEnabled
                ? 'border-gold/45 bg-forest-light/70 text-gold'
                : 'border-cream/20 bg-transparent text-cream/55 hover:border-cream/35 hover:text-cream/80'
            }`}
          >
            <Snowflake
              className={`h-3.5 w-3.5 transition-transform duration-500 ${
                snowEnabled ? 'animate-[spin_12s_linear_infinite]' : ''
              }`}
              aria-hidden="true"
            />
            <span>Tuyết</span>
          </button>

          <Link
            to="/create"
            className="inline-flex items-center gap-1.5 rounded border border-cream/25 bg-forest-light/40 px-4 py-2 text-xs font-medium tracking-wide text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/70 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Viết thư ngay
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleSnow}
            aria-pressed={snowEnabled}
            aria-label={snowEnabled ? 'Tắt hiệu ứng tuyết rơi' : 'Bật hiệu ứng tuyết rơi'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded border transition-colors ${
              snowEnabled
                ? 'border-gold/50 bg-forest-light/70 text-gold'
                : 'border-cream/20 text-cream/60'
            }`}
          >
            <Snowflake className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-cream/20 text-cream transition-colors hover:bg-forest-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-cream/10 bg-forest px-5 pt-3 pb-5 shadow-xl md:hidden"
        >
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleSectionNavigation('how-it-works')}
              className="flex min-h-[44px] w-full items-center rounded px-3 py-2 text-left text-sm font-medium text-cream/90 transition-colors hover:bg-forest-light hover:text-gold"
            >
              Cách hoạt động
            </button>
            <button
              type="button"
              onClick={() => handleSectionNavigation('templates')}
              className="flex min-h-[44px] w-full items-center rounded px-3 py-2 text-left text-sm font-medium text-cream/90 transition-colors hover:bg-forest-light hover:text-gold"
            >
              Mẫu thư
            </button>
            <Link
              to="/create"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded border border-gold/50 bg-burgundy px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-burgundy-light"
            >
              Viết thư ngay
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
