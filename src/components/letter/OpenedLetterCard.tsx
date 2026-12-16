import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Eye,
  Feather,
  Heart,
  Loader2,
  RotateCcw,
  Send,
  Trees,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { LetterData, LetterTemplate, PolaroidPhoto } from '../../types/letter';
import { WaxSealBadge } from '../common/WaxSealBadge';
import { exportLetterAsKeepsakePng } from '../../services/keepsakeExport';
import { normalizePolaroids, saveRecipientReply } from '../../services/letterStorage';

const QUICK_REACTIONS = ['❤️ Ấm lòng quá', '🎄 Giáng sinh an lành!', '🥹 Rất xúc động'];

interface OpenedLetterCardProps {
  letter: LetterData;
  template: LetterTemplate;
  isMuted: boolean;
  onToggleMute: () => void;
  onReplayEnvelope: () => void;
  onContinueToTree: () => void;
  onLetterUpdated: (updated: LetterData) => void;
}

export function OpenedLetterCard({
  letter,
  template,
  isMuted,
  onToggleMute,
  onReplayEnvelope,
  onContinueToTree,
  onLetterUpdated,
}: OpenedLetterCardProps) {
  const prefersReduced = useReducedMotion();
  const [isExporting, setIsExporting] = useState(false);
  const [replyText, setReplyText] = useState(letter.replyNote ?? '');
  const [isSavingReply, setIsSavingReply] = useState(false);
  const [replySaved, setReplySaved] = useState(false);
  const [replyError, setReplyError] = useState<string | null>(null);
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  const photos = normalizePolaroids(letter);

  const handleSaveKeepsake = async () => {
    setIsExporting(true);
    try {
      await exportLetterAsKeepsakePng(letter, template);
    } finally {
      setIsExporting(false);
    }
  };

  const handleReaction = async (reaction: string) => {
    setIsSavingReply(true);
    setReplyError(null);
    try {
      const updated = await saveRecipientReply(letter, { reaction });
      if (updated) {
        onLetterUpdated(updated);
        setReplySaved(true);
      }
    } catch (error) {
      setReplyError(
        error instanceof Error ? error.message : 'Không thể lưu phản hồi.',
      );
    } finally {
      setIsSavingReply(false);
    }
  };

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || isSavingReply) return;
    setIsSavingReply(true);
    setReplyError(null);
    try {
      const updated = await saveRecipientReply(letter, {
        replyNote: replyText.trim(),
      });
      if (updated) {
        onLetterUpdated(updated);
        setReplySaved(true);
      }
    } catch (error) {
      setReplyError(
        error instanceof Error ? error.message : 'Không thể lưu phản hồi.',
      );
    } finally {
      setIsSavingReply(false);
    }
  };

  return (
    <>
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto w-full max-w-2xl px-4 sm:px-6"
      >
        {/* Top Action Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReplayEnvelope}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded border border-cream/20 bg-forest-dark/60 px-2.5 py-1.5 text-xs font-medium text-cream/85 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:px-3"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sm:hidden">Mở lại</span>
              <span className="hidden sm:inline">Đóng &amp; Mở lại</span>
            </button>

            {typeof letter.viewCount === 'number' && letter.viewCount > 0 && (
              <span className="inline-flex min-h-[36px] items-center gap-1 rounded border border-cream/15 bg-forest-dark/45 px-2.5 py-1.5 text-[11px] text-cream/70">
                <Eye className="h-3 w-3 text-gold" aria-hidden="true" />
                {letter.viewCount}
                <span className="hidden sm:inline">lượt mở</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {letter.musicTrack !== 'none' && (
              <button
                type="button"
                onClick={onToggleMute}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded border border-cream/20 bg-forest-dark/60 px-2.5 py-1.5 text-xs font-medium text-cream/85 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:px-3"
                aria-label={isMuted ? 'Bật nhạc Giáng sinh' : 'Tắt nhạc Giáng sinh'}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Nhạc Tắt</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span className="hidden sm:inline">Nhạc Bật</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleSaveKeepsake}
              disabled={isExporting}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded bg-gold px-3 py-1.5 text-xs font-semibold text-forest shadow-sm transition-colors hover:bg-gold-light sm:px-3.5"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sm:hidden">{isExporting ? 'Đang lưu...' : 'Lưu ảnh'}</span>
              <span className="hidden sm:inline">
                {isExporting ? 'Đang lưu...' : 'Lưu Ảnh Thư'}
              </span>
            </button>
          </div>
        </div>

        {/* Stationery Letter Sheet */}
        <article
          className="rounded-lg border p-4 shadow-2xl sm:p-6"
          style={{
            backgroundColor: template.palette.paper,
            borderColor: template.palette.secondary,
            color: template.palette.ink,
          }}
        >
          <div
            className="rounded border p-6 sm:p-10"
            style={{ borderColor: `${template.palette.ink}26` }}
          >
            {/* Letter Header */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-4 text-[10px] font-semibold uppercase tracking-[0.2em] opacity-65"
              style={{ borderColor: `${template.palette.ink}1F` }}
            >
              <span>{template.postmark}</span>
              <span>GỬI {letter.recipientName}</span>
            </div>

            {/* Salutation */}
            <h1 className="mt-7 font-serif text-3xl font-medium italic sm:text-4xl">
              {letter.salutation}
            </h1>

            {/* Body Copy */}
            <div className="mt-5 space-y-4 whitespace-pre-line text-sm leading-relaxed opacity-90 sm:text-base sm:leading-7">
              {letter.message}
            </div>

            {/* Polaroid Collage (1 or Multiple Photos) */}
            {photos.length > 0 && (
              <div
                className={`my-8 grid gap-6 ${
                  photos.length === 1
                    ? 'mx-auto max-w-[260px] grid-cols-1'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {photos.map((photo, index) => {
                  const tiltClass =
                    index % 2 === 0 ? '-rotate-2' : 'rotate-2';

                  return (
                    <figure
                      key={photo.id}
                      onClick={() => setActivePhoto(photo)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActivePhoto(photo);
                        }
                      }}
                      aria-label={`Xem ảnh Polaroid ${index + 1}${photo.caption ? `: ${photo.caption}` : ''}`}
                      className={`mx-auto w-full max-w-[250px] cursor-pointer rounded-xs border border-black/10 bg-white p-3 pb-5 shadow-lg transition-transform duration-300 hover:scale-[1.03] hover:rotate-0 ${tiltClass}`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || `Ảnh kỷ niệm Polaroid ${index + 1}`}
                        className="aspect-[4/3] w-full object-cover"
                      />
                      {photo.caption && (
                        <figcaption className="mt-3 text-center font-serif text-base italic text-forest/85">
                          {photo.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            )}

            {/* Sign-off & Seal */}
            <div
              className="mt-8 flex items-end justify-between gap-4 border-t pt-6"
              style={{ borderColor: `${template.palette.ink}1F` }}
            >
              <div>
                <p className="font-serif text-2xl font-medium italic">
                  {letter.signOff},
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] opacity-75">
                  {letter.senderName}
                </p>
              </div>

              <WaxSealBadge
                sealColor={letter.sealColor}
                stampEmblem={letter.stampEmblem}
                size="md"
              />
            </div>
          </div>
        </article>

        {/* Continue to Christmas Tree CTA */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-lg border border-gold/45 bg-forest-dark/80 p-5 text-center text-cream shadow-lg backdrop-blur-sm sm:flex-row sm:text-left">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              ✦ Chặng Tiếp Theo
            </p>
            <p className="mt-1 font-serif text-xl font-medium text-cream sm:text-2xl">
              Ngắm cây thông Noel lấp lánh kỷ niệm của bạn
            </p>
          </div>

          <button
            type="button"
            onClick={onContinueToTree}
            className="group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded bg-gold px-6 py-2.5 text-xs font-semibold tracking-wide text-forest shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-light"
          >
            <Trees className="h-4 w-4" aria-hidden="true" />
            Tới Cây Thông
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Recipient Reaction & Short Thank-You Note */}
        <section
          aria-label="Gửi phản hồi ấm áp"
          className="mt-6 rounded-lg border border-cream/15 bg-forest-dark/75 p-5 text-cream backdrop-blur-sm sm:p-6"
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            <Heart className="h-3 w-3 fill-gold" aria-hidden="true" />
            Gửi lời nhắn lại cho {letter.senderName}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_REACTIONS.map((item) => {
              const active = letter.reaction === item;
              return (
                <button
                  key={item}
                  type="button"
                  disabled={isSavingReply}
                  onClick={() => handleReaction(item)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                    active
                      ? 'border-gold bg-gold font-semibold text-forest'
                      : 'border-cream/20 bg-forest/70 text-cream/85 hover:border-gold/70'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleReplySubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              value={replyText}
              onChange={(e) => {
                setReplyText(e.target.value);
                setReplySaved(false);
              }}
              placeholder={`Viết lời cảm ơn ngắn gửi ${letter.senderName}...`}
              maxLength={180}
              className="flex-1 rounded border border-cream/20 bg-forest/80 px-3.5 py-2 text-xs text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSavingReply}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded bg-burgundy px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-burgundy-light disabled:opacity-60"
            >
              {isSavingReply ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Gửi Hồi Âm
            </button>
          </form>

          {replyError && (
            <p role="alert" className="mt-2.5 text-xs text-red-200">
              {replyError}
            </p>
          )}

          {(replySaved || letter.replyNote) && (
            <p className="mt-2.5 text-xs text-gold">
              ✦ Đã lưu{letter.replyNote ? `: “${letter.replyNote}”` : '!'}
            </p>
          )}
        </section>

        {/* Bottom CTA to write one's own letter */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/create"
            className="inline-flex min-h-[44px] items-center gap-2 rounded border border-gold/50 bg-forest-dark/60 px-6 py-2.5 text-xs font-medium tracking-wide text-gold transition-colors hover:bg-gold hover:text-forest"
          >
            <Feather className="h-3.5 w-3.5" aria-hidden="true" />
            Tự Viết Lá Thư Giáng Sinh Của Bạn
          </Link>
        </div>
      </motion.div>

      {/* Lightbox Modal when clicking a Polaroid */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Xem phóng to ảnh Polaroid"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-xs bg-white p-4 pb-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Đóng xem ảnh"
                className="absolute -top-3 -right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-forest text-cream shadow-md hover:bg-burgundy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <img
                src={activePhoto.url}
                alt={activePhoto.caption || 'Kỷ niệm Giáng sinh'}
                className="max-h-[70vh] w-full object-contain"
              />
              {activePhoto.caption && (
                <p className="mt-4 text-center font-serif text-xl italic text-forest">
                  {activePhoto.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
