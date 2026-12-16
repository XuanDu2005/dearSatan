import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { LetterData, LetterTemplate } from '../../types/letter';
import { WaxSealBadge } from '../common/WaxSealBadge';

interface SealedEnvelopeStageProps {
  letter: LetterData;
  template: LetterTemplate;
  onUnsealComplete: () => void;
}

export function SealedEnvelopeStage({
  letter,
  template,
  onUnsealComplete,
}: SealedEnvelopeStageProps) {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(
      () => {
        onUnsealComplete();
      },
      prefersReduced ? 120 : 900,
    );
  };

  return (
    <div className="relative z-20 mx-auto flex w-full max-w-lg flex-col items-center px-4 text-center">
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
          ✦ {template.postmark}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium text-cream sm:text-4xl">
          Lá thư Giáng sinh gửi{' '}
          <span className="italic text-gold">{letter.recipientName}</span>
        </h1>
        <p className="mt-2 text-xs text-cream/70 sm:text-sm">
          Từ {letter.senderName} · Niêm phong đầy yêu thương
        </p>
      </motion.div>

      {/* Interactive Wax-Sealed Envelope */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
        animate={
          isOpening && !prefersReduced
            ? { scale: 1.03, y: -12, opacity: 0 }
            : { scale: 1, y: 0, opacity: 1 }
        }
        transition={{ duration: isOpening ? 0.85 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-9 w-full max-w-[390px]"
      >
        <div
          className="relative overflow-hidden rounded-lg border border-gold/55 p-6 shadow-2xl"
          style={{ backgroundColor: template.palette.paper }}
        >
          {/* Inner Air-Mail / Stationery Frame */}
          <div
            className="relative flex min-h-[230px] flex-col items-center justify-between rounded border px-6 py-7"
            style={{
              borderColor: `${template.palette.ink}22`,
              color: template.palette.ink,
            }}
          >
            {/* Top Animated Envelope Flap Hint */}
            <motion.div
              animate={
                isOpening && !prefersReduced
                  ? { rotateX: 165, opacity: 0.25 }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top center' }}
              className="w-full border-b pb-4"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">
                <span>BƯU ĐIỆN BẮC CỰC</span>
                <span>25 THÁNG 12</span>
              </div>
              <p className="mt-4 font-serif text-2xl font-medium italic">
                Gửi {letter.recipientName}
              </p>
            </motion.div>

            {/* Interactive Wax Seal Button */}
            <div className="my-4 flex flex-col items-center">
              <motion.button
                type="button"
                onClick={handleOpen}
                disabled={isOpening}
                whileHover={prefersReduced ? undefined : { scale: 1.07 }}
                whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                animate={
                  prefersReduced || isOpening
                    ? undefined
                    : { scale: [1, 1.04, 1] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                aria-label="Chạm vào dấu sáp để mở lá thư Giáng sinh"
                className="group relative cursor-pointer rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/70"
              >
                <WaxSealBadge
                  sealColor={letter.sealColor}
                  stampEmblem={letter.stampEmblem}
                  size="lg"
                />
              </motion.button>

              <p className="mt-4 text-xs font-medium tracking-wide opacity-75">
                {isOpening ? 'Đang bóc dấu sáp...' : 'Chạm vào dấu sáp để mở thư'}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
