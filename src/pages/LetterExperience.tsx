import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Feather, Loader2 } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SnowfallOverlay } from '../components/common/SnowfallOverlay';
import { SealedEnvelopeStage } from '../components/letter/SealedEnvelopeStage';
import { OpenedLetterCard } from '../components/letter/OpenedLetterCard';
import { TreeDecorateStage } from '../components/letter/TreeDecorateStage';
import { getLetterBySlug } from '../services/letterStorage';
import { LETTER_TEMPLATES } from '../services/templates';
import { christmasAudio } from '../services/christmasAudio';
import type { LetterData, TemplateId } from '../types/letter';

type ExperienceStage = 'sealed' | 'letter' | 'tree';

export function LetterExperience() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const templateParam = searchParams.get('template') as TemplateId | null;

  const [letter, setLetter] = useState<LetterData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [stage, setStage] = useState<ExperienceStage>('sealed');
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setLoadError(null);
    setStage('sealed');
    christmasAudio.stop();

    async function load() {
      if (!slug) {
        if (active) {
          setLetter(null);
          setIsLoading(false);
        }
        return;
      }

      try {
        const found = await getLetterBySlug(slug, templateParam, {
          trackView: true,
        });
        if (active) setLetter(found);
      } catch (error) {
        if (active) {
          setLetter(null);
          setLoadError(
            error instanceof Error ? error.message : 'Không thể tải lá thư.',
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
      christmasAudio.stop();
    };
  }, [slug, templateParam]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col bg-forest text-cream">
        <Navbar />
        <main className="flex flex-1 flex-col items-center justify-center px-5 pt-28 pb-20 text-center">
          <Loader2 className="h-7 w-7 animate-spin text-gold" aria-hidden="true" />
          <p className="mt-3 font-serif text-xl italic text-cream/80">
            Đang chuyển bưu thiếp Giáng sinh...
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!letter && loadError) {
    return (
      <div className="flex min-h-screen flex-col bg-forest text-cream">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-5 pt-28 pb-20 text-center">
          <div className="max-w-md rounded-lg border border-cream/15 bg-forest-dark/80 p-8 shadow-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              ✦ Lỗi Kết Nối
            </p>
            <h1 className="mt-3 font-serif text-3xl font-medium text-cream">
              Không thể tải lá thư
            </h1>
            <p role="alert" className="mt-3 text-sm leading-relaxed text-cream/70">
              {loadError}
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded border border-cream/25 px-5 py-2 text-xs font-medium text-cream hover:border-gold hover:text-gold"
            >
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Quay lại Trang chủ
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!letter) {
    return (
      <div className="flex min-h-screen flex-col bg-forest text-cream">
        <Navbar />
        <main className="flex flex-1 items-center justify-center px-5 pt-28 pb-20 text-center">
          <div className="max-w-md rounded-lg border border-cream/15 bg-forest-dark/80 p-8 shadow-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              ✦ Không Tìm Thấy Thư
            </p>
            <h1 className="mt-3 font-serif text-3xl font-medium text-cream">
              Phong bì này không tồn tại
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              Hãy kiểm tra lại đường link hoặc mở thử lá thư mẫu để trải nghiệm
              nghi thức bóc dấu sáp.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/letter/sample"
                className="inline-flex min-h-[42px] items-center justify-center rounded bg-burgundy px-5 py-2 text-xs font-medium text-cream hover:bg-burgundy-light"
              >
                Mở Thư Mẫu
              </Link>
              <Link
                to="/create"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded border border-cream/25 px-5 py-2 text-xs font-medium text-cream hover:border-gold hover:text-gold"
              >
                <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                Viết Thư Mới
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const template =
    LETTER_TEMPLATES.find((t) => t.id === letter.templateId) ??
    LETTER_TEMPLATES[0];

  const handleUnsealComplete = () => {
    setStage('letter');
    if (letter.musicTrack !== 'none' && !isMuted) {
      christmasAudio.start(letter.musicTrack);
    }
  };

  const handleToggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (letter.musicTrack !== 'none') {
        christmasAudio.start(letter.musicTrack);
      }
    } else {
      setIsMuted(true);
      christmasAudio.stop();
    }
  };

  const handleReplay = () => {
    christmasAudio.stop();
    setStage('sealed');
  };

  const handleContinueToTree = () => {
    setStage('tree');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLetter = () => {
    setStage('letter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backdropStyle =
    template.id === 'first-snow'
      ? 'bg-winter-blue-dark'
      : template.id === 'a-very-merry-letter'
        ? 'bg-burgundy-dark'
        : 'bg-forest';

  return (
    <div
      className={`relative flex min-h-screen flex-col text-cream transition-colors duration-700 ${backdropStyle}`}
    >
      <SnowfallOverlay enabled={letter.snowfallEnabled} />
      <Navbar />

      <main className="relative z-20 flex flex-1 flex-col justify-center pt-20 pb-14 sm:pt-28 sm:pb-20">
        {stage !== 'tree' && (
          <div className="mx-auto mb-5 w-full max-w-2xl px-4 sm:mb-6 sm:px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-cream/70 transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Quay lại Trang chủ
            </Link>
          </div>
        )}

        {stage === 'sealed' && (
          <SealedEnvelopeStage
            letter={letter}
            template={template}
            onUnsealComplete={handleUnsealComplete}
          />
        )}

        {stage === 'letter' && (
          <OpenedLetterCard
            letter={letter}
            template={template}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onReplayEnvelope={handleReplay}
            onContinueToTree={handleContinueToTree}
            onLetterUpdated={(updated) => setLetter(updated)}
          />
        )}

        {stage === 'tree' && (
          <TreeDecorateStage
            letter={letter}
            template={template}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onBackToLetter={handleBackToLetter}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
