import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/home/Hero';
import { Countdown } from '../components/home/Countdown';
import { HowItWorks } from '../components/home/HowItWorks';
import { Templates } from '../components/home/Templates';
import { CTASection } from '../components/home/CTASection';
import { SnowfallOverlay } from '../components/common/SnowfallOverlay';
import { useSnowPreference } from '../hooks/useSnowPreference';

export function Home() {
  const location = useLocation();
  const [snowEnabled] = useSnowPreference();

  useEffect(() => {
    if (!location.hash) return;
    const sectionId = location.hash.replace('#', '');
    const target = document.getElementById(sectionId);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [location.hash]);

  const scrollToTemplates = () => {
    const target = document.getElementById('templates');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-cream text-forest">
      <SnowfallOverlay enabled={snowEnabled} />
      <Navbar />
      <main className="flex-1">
        <div className="flex flex-col lg:min-h-screen">
          <Hero onExploreTemplates={scrollToTemplates} />
          <Countdown />
        </div>
        <HowItWorks />
        <Templates />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
