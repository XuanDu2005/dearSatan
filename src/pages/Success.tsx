import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Cloud,
  Copy,
  ExternalLink,
  Feather,
  Loader2,
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SnowfallOverlay } from '../components/common/SnowfallOverlay';
import { getLetterBySlug } from '../services/letterStorage';
import { WaxSealBadge } from '../components/common/WaxSealBadge';
import { useSnowPreference } from '../hooks/useSnowPreference';
import type { LetterData } from '../types/letter';

export function Success() {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get('slug');
  const [letter, setLetter] = useState<LetterData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [snowEnabled] = useSnowPreference();

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setLoadError(null);
    if (!slug) {
      setLetter(null);
      setLoadError('Không tìm thấy mã thư đã lưu.');
      setIsLoading(false);
      return () => {
        active = false;
      };
    }

    void getLetterBySlug(slug, null, { trackView: false })
      .then((found) => {
        if (active) {
          setLetter(found);
          if (!found) setLoadError('Không tìm thấy lá thư đã lưu.');
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setLetter(null);
          setLoadError(
            error instanceof Error ? error.message : 'Không thể tải lá thư.',
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const sharePath = letter ? `/letter/${encodeURIComponent(letter.slug)}` : '';
  const fullShareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${sharePath}`
      : sharePath;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullShareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-cream text-forest">
      <SnowfallOverlay enabled={snowEnabled} />
      <Navbar />
      <main className="flex flex-1 items-center pt-28 pb-20 sm:pt-32">
        <div className="mx-auto w-full max-w-xl px-5 text-center">
          <div className="rounded-lg border border-forest/12 bg-cream-soft p-8 shadow-[var(--shadow-card)] sm:p-11">
            {isLoading ? (
              <div className="py-12">
                <Loader2 className="mx-auto h-7 w-7 animate-spin text-burgundy" />
                <p className="mt-3 text-sm text-forest/70">
                  Đang chuẩn bị đường link chia sẻ...
                </p>
              </div>
            ) : loadError || !letter ? (
              <div role="alert" className="py-8">
                <h1 className="font-serif text-3xl font-medium text-burgundy">
                  Không thể xác nhận lá thư
                </h1>
                <p className="mt-3 text-sm text-forest/70">{loadError}</p>
                <Link
                  to="/create"
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded bg-burgundy px-6 py-2.5 text-xs font-semibold text-cream hover:bg-burgundy-light"
                >
                  Quay lại tạo thư
                </Link>
              </div>
            ) : (
              <>
                <div className="mx-auto flex justify-center">
                  <WaxSealBadge
                    sealColor={letter.sealColor}
                    stampEmblem={letter.stampEmblem}
                    size="lg"
                  />
                </div>

                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                  ✦ Đã Niêm Phong &amp; Sẵn Sàng
                </p>

                <h1 className="mt-2 font-serif text-4xl font-medium text-forest">
                  {`Lá thư gửi ${letter.recipientName} đã sẵn sàng`}
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-forest/70">
                  Hãy gửi đường link riêng tư này cho họ—khi chạm vào dấu sáp,
                  lá thư sẽ mở ra cùng tuyết rơi, nhạc Giáng sinh và cây thông kỷ niệm.
                </p>

                <div className="mt-4 flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-cream px-3 py-1 text-[11px] font-medium text-forest/75">
                    <Cloud className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                    Đã lưu trên Supabase Cloud · Mở được trên mọi thiết bị
                  </span>
                </div>

                {/* Shareable Link Box */}
                <div className="mt-6 flex flex-col gap-2 rounded-md border border-forest/15 bg-cream p-3 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    readOnly
                    value={fullShareUrl}
                    aria-label="Đường link chia sẻ lá thư Giáng sinh"
                    className="flex-1 truncate bg-transparent px-2 py-1 text-xs font-medium text-forest focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded bg-forest px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-forest-light"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        Đã chép!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Sao chép link
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    to={sharePath}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-burgundy px-6 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-burgundy-light"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Mở &amp; Thử Bóc Thư
                  </Link>
                  <Link
                    to="/create"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded border border-forest/20 px-6 py-2.5 text-xs font-medium text-forest transition-colors hover:border-burgundy hover:text-burgundy"
                  >
                    <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                    Viết Lá Thư Khác
                  </Link>
                </div>

                <div className="mt-6 border-t border-forest/10 pt-5">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-forest/65 hover:text-burgundy"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Quay lại Trang chủ
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
