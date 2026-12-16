import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  Lightbulb,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from 'lucide-react';
import type { LetterData, LetterTemplate, PolaroidPhoto } from '../../types/letter';
import { normalizePolaroids } from '../../services/letterStorage';
import {
  exportDecoratedTreePng,
  getBalancedSlotsForCount,
  type OrnamentSlot,
} from '../../services/treeKeepsakeExport';

interface TreeLight {
  cx: number;
  cy: number;
  color: string;
  delay: number;
}

const FAIRY_LIGHTS: TreeLight[] = [
  { cx: 245, cy: 126, color: '#FFE7A0', delay: 0 },
  { cx: 278, cy: 146, color: '#86384A', delay: 0.4 },
  { cx: 222, cy: 174, color: '#D8B978', delay: 0.8 },
  { cx: 262, cy: 184, color: '#FFE7A0', delay: 1.2 },
  { cx: 300, cy: 188, color: '#86384A', delay: 0.2 },
  { cx: 196, cy: 236, color: '#FFE7A0', delay: 0.6 },
  { cx: 238, cy: 224, color: '#86384A', delay: 1.0 },
  { cx: 282, cy: 240, color: '#D8B978', delay: 1.4 },
  { cx: 325, cy: 248, color: '#FFE7A0', delay: 0.3 },
  { cx: 165, cy: 300, color: '#D8B978', delay: 0.9 },
  { cx: 212, cy: 290, color: '#FFE7A0', delay: 0.1 },
  { cx: 260, cy: 310, color: '#86384A', delay: 0.7 },
  { cx: 308, cy: 296, color: '#FFE7A0', delay: 1.3 },
  { cx: 356, cy: 312, color: '#D8B978', delay: 0.5 },
  { cx: 134, cy: 374, color: '#FFE7A0', delay: 1.1 },
  { cx: 188, cy: 364, color: '#86384A', delay: 0.2 },
  { cx: 244, cy: 382, color: '#D8B978', delay: 0.8 },
  { cx: 300, cy: 368, color: '#FFE7A0', delay: 1.5 },
  { cx: 354, cy: 384, color: '#86384A', delay: 0.4 },
  { cx: 392, cy: 388, color: '#FFE7A0', delay: 0.9 },
];

const FLOATING_MOTES = [
  { cx: 135, cy: 320, delay: 0, dur: 4.2 },
  { cx: 180, cy: 260, delay: 0.9, dur: 4.8 },
  { cx: 345, cy: 270, delay: 1.4, dur: 4.5 },
  { cx: 390, cy: 330, delay: 0.5, dur: 5.1 },
  { cx: 215, cy: 195, delay: 1.9, dur: 4.3 },
  { cx: 305, cy: 190, delay: 1.1, dur: 4.6 },
];

const FALLBACK_BAUBLES: PolaroidPhoto[] = [
  {
    id: 'ornament-1',
    caption: 'Lời Chúc Ấm Áp',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#702D3C"/><circle cx="100" cy="100" r="60" fill="none" stroke="#D8B978" stroke-width="4"/><text x="100" y="114" font-size="56" text-anchor="middle" fill="#D8B978">★</text></svg>`,
    )}`,
  },
  {
    id: 'ornament-2',
    caption: 'Bình An Mùa Đông',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#34505A"/><circle cx="100" cy="100" r="60" fill="none" stroke="#FAF3EA" stroke-width="4"/><text x="100" y="116" font-size="56" text-anchor="middle" fill="#FAF3EA">❄</text></svg>`,
    )}`,
  },
  {
    id: 'ornament-3',
    caption: 'Niềm Vui Lễ Hội',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#122E26"/><circle cx="100" cy="100" r="60" fill="none" stroke="#D8B978" stroke-width="4"/><text x="100" y="114" font-size="52" text-anchor="middle" fill="#D8B978">🎄</text></svg>`,
    )}`,
  },
];

function buildAutoPlacements(
  items: PolaroidPhoto[],
  slots: OrnamentSlot[],
  offset = 0,
): Record<string, PolaroidPhoto> {
  const result: Record<string, PolaroidPhoto> = {};
  const count = Math.min(items.length, slots.length);
  for (let i = 0; i < count; i += 1) {
    const slot = slots[i];
    const photo = items[(i + offset) % count];
    result[slot.id] = photo;
  }
  return result;
}

interface TreeDecorateStageProps {
  letter: LetterData;
  template: LetterTemplate;
  isMuted: boolean;
  onToggleMute: () => void;
  onBackToLetter: () => void;
}

export function TreeDecorateStage({
  letter,
  template,
  isMuted,
  onToggleMute,
  onBackToLetter,
}: TreeDecorateStageProps) {
  const prefersReduced = useReducedMotion();
  const uploadedPhotos = normalizePolaroids(letter);
  const ornaments =
    uploadedPhotos.length > 0 ? uploadedPhotos : FALLBACK_BAUBLES;

  const activeSlots = useMemo(
    () => getBalancedSlotsForCount(ornaments.length),
    [ornaments.length],
  );

  const [shuffleOffset, setShuffleOffset] = useState(0);
  const [lightsMode, setLightsMode] = useState<'twinkle' | 'steady' | 'off'>(
    'twinkle',
  );
  const [zoomedPhoto, setZoomedPhoto] = useState<PolaroidPhoto | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [wishBurstKey, setWishBurstKey] = useState(0);
  const [wishMessageVisible, setWishMessageVisible] = useState(false);

  const placements = useMemo(
    () => buildAutoPlacements(ornaments, activeSlots, shuffleOffset),
    [ornaments, activeSlots, shuffleOffset],
  );

  const handleCycleLights = () => {
    setLightsMode((prev) =>
      prev === 'twinkle' ? 'steady' : prev === 'steady' ? 'off' : 'twinkle',
    );
  };

  const handleMakeWish = () => {
    setWishBurstKey((prev) => prev + 1);
    setWishMessageVisible(true);
    window.setTimeout(() => setWishMessageVisible(false), 3200);
  };

  const handleSaveTreeSnapshot = async () => {
    setIsExporting(true);
    try {
      await exportDecoratedTreePng(letter, template, placements);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto w-full max-w-4xl px-4 sm:px-6"
      >
        {/* Compact Single-Row Top Bar */}
        <div className="mb-4 flex items-center justify-between gap-2 sm:mb-5">
          <button
            type="button"
            onClick={onBackToLetter}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded border border-cream/20 bg-forest-dark/65 px-3 py-1.5 text-xs font-medium text-cream/90 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">Đọc thư</span>
            <span className="hidden sm:inline">Quay lại Thư</span>
          </button>

          <div className="flex items-center gap-2">
            {letter.musicTrack !== 'none' && (
              <button
                type="button"
                onClick={onToggleMute}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded border border-cream/20 bg-forest-dark/65 px-3 py-1.5 text-xs font-medium text-cream/90 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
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
              onClick={handleSaveTreeSnapshot}
              disabled={isExporting}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded bg-gold px-3.5 py-1.5 text-xs font-semibold text-forest shadow-sm transition-colors hover:bg-gold-light"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sm:hidden">{isExporting ? 'Đang lưu...' : 'Lưu ảnh'}</span>
              <span className="hidden sm:inline">
                {isExporting ? 'Đang lưu...' : 'Lưu Ảnh Cây'}
              </span>
            </button>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-4 text-center sm:mb-6">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cây Thông Kỷ Niệm</span>
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-cream sm:text-5xl">
            Cây Thông Của {letter.recipientName}
          </h1>
          <p className="mt-1.5 text-xs text-cream/75 sm:text-sm">
            {uploadedPhotos.length > 0
              ? 'Chạm vào từng bức ảnh trên cây để xem kỷ niệm rõ hơn.'
              : 'Lấp lánh dưới bầu trời mùa đông — gửi trọn yêu thương từ ' + letter.senderName + '.'}
          </p>
        </div>

        {/* Single Grand Centered Christmas Tree Stage (Edge-to-Edge Snow) */}
        <div className="relative overflow-hidden rounded-2xl border border-gold/35 bg-gradient-to-b from-forest-dark via-forest to-forest-dark shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)]">
          {/* Wish Sent Toast inside Stage */}
          <AnimatePresence>
            {wishMessageVisible && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="pointer-events-none absolute top-4 left-1/2 z-30 w-max max-w-[90%] -translate-x-1/2 rounded-full border border-gold/60 bg-forest-dark/90 px-4 py-1.5 text-center font-serif text-xs italic text-gold shadow-lg backdrop-blur-sm sm:text-sm"
              >
                ✦ Điều ước Giáng sinh của bạn đang bay tới ông già Noel! ✦
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative mx-auto aspect-[520/540] w-full max-w-[700px]">
            <svg
              viewBox="0 0 520 540"
              className="h-full w-full select-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="moonAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FAF3EA" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#D8B978" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#D8B978" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="topStarGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#D8B978" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#D8B978" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF5D1" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#D8B978" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="rudolphNoseGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF6B6B" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FF6B6B" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Glowing Crescent Moon in Upper Left Sky */}
              <circle cx="88" cy="76" r="56" fill="url(#moonAura)" />
              <path
                d="M98 46C80 48 66 63 66 82C66 101 81 116 100 116C88 110 81 97 81 82C81 66 88 53 98 46Z"
                fill="#FAF3EA"
                opacity="0.92"
              />

              {/* Subtle Night Sky Stars */}
              <g fill="#E9DEC8">
                <circle cx="152" cy="48" r="1.4" opacity="0.65" />
                <circle cx="204" cy="36" r="1.7" opacity="0.55" />
                <circle cx="348" cy="42" r="1.5" opacity="0.7" />
                <circle cx="404" cy="56" r="1.8" opacity="0.75" />
                <circle cx="458" cy="112" r="1.5" opacity="0.6" />
                <circle cx="78" cy="176" r="1.5" opacity="0.5" />
                <circle cx="440" cy="212" r="1.6" opacity="0.6" />
              </g>

              {/* Animated Twinkling Four-Point Stars */}
              <motion.path
                d="M174 72L177 79L184 82L177 85L174 92L171 85L164 82L171 79Z"
                fill="#D8B978"
                animate={prefersReduced ? undefined : { opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.path
                d="M422 76L425 83L432 86L425 89L422 96L419 89L412 86L419 83Z"
                fill="#FAF3EA"
                animate={prefersReduced ? undefined : { opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 3.5, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Periodic Shooting Star across the Sky */}
              {!prefersReduced && (
                <motion.g
                  initial={{ x: -80, y: 20, opacity: 0 }}
                  animate={{
                    x: [-80, 440],
                    y: [20, 145],
                    opacity: [0, 0.95, 0.95, 0],
                  }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    repeatDelay: 7.5,
                    ease: 'easeOut',
                  }}
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="48"
                    y2="14"
                    stroke="#FFE9A3"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="48" cy="14" r="2.4" fill="#FAF3EA" />
                </motion.g>
              )}

              {/* Animated Santa Claus & Reindeer Sleigh Flying Across Sky */}
              {!prefersReduced && (
                <motion.g
                  initial={{ x: -190, y: 112 }}
                  animate={{
                    x: [-190, 620],
                    y: [112, 82, 98, 66, 78],
                  }}
                  transition={{
                    x: { duration: 15, repeat: Infinity, ease: 'linear' },
                    y: { duration: 15, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  {/* Golden Stardust Trail behind Sleigh */}
                  <motion.circle
                    cx="-12"
                    cy="18"
                    r="2"
                    fill="#D8B978"
                    animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.3, 0.8] }}
                    transition={{ duration: 1.1, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="-26"
                    cy="22"
                    r="1.5"
                    fill="#FFE9A3"
                    animate={{ opacity: [0.8, 0.2, 0.8] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="-40"
                    cy="19"
                    r="1.2"
                    fill="#FAF3EA"
                    animate={{ opacity: [0.3, 0.85, 0.3] }}
                    transition={{ duration: 1.3, repeat: Infinity }}
                  />

                  {/* Sleigh */}
                  <g fill="#702D3C" stroke="#D8B978" strokeWidth="1">
                    <path d="M0 18 Q10 26 30 22 L36 10 L26 10 L24 15 L6 14 Z" />
                    <path
                      d="M-2 25 Q18 29 39 24"
                      fill="none"
                      stroke="#D8B978"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </g>
                  {/* Santa in Sleigh */}
                  <circle cx="15" cy="9" r="4.5" fill="#702D3C" />
                  <circle cx="15.5" cy="5.5" r="2.8" fill="#FAF3EA" />
                  <path d="M13 4 L17 1 L19 5 Z" fill="#86384A" />
                  <circle cx="19" cy="1.2" r="1.1" fill="#FAF3EA" />
                  {/* Gift sack */}
                  <circle cx="8" cy="11" r="4" fill="#D8B978" />

                  {/* Reins */}
                  <path
                    d="M32 14 L92 12"
                    stroke="#D8B978"
                    strokeOpacity="0.7"
                    strokeWidth="0.9"
                  />

                  {/* Reindeer 1 (Back) */}
                  <g transform="translate(52, 6)">
                    <ellipse cx="10" cy="10" rx="7" ry="4" fill="#A67B5B" />
                    <path d="M14 8 L19 2 M19 2 L22 3 M19 2 L17 -2" stroke="#A67B5B" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M19 -1 L17 -4 M19 -1 L21 -4" stroke="#D8B978" strokeWidth="1" />
                    <path d="M5 13 L2 19 M14 13 L18 19" stroke="#A67B5B" strokeWidth="1.3" strokeLinecap="round" />
                  </g>

                  {/* Lead Reindeer (Rudolph with Glowing Nose!) */}
                  <g transform="translate(82, 4)">
                    <ellipse cx="10" cy="10" rx="7.5" ry="4.2" fill="#B98B68" />
                    <path d="M15 8 L20 2 L23 3" stroke="#B98B68" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M19 -1 L17 -5 M19 -1 L22 -5" stroke="#D8B978" strokeWidth="1" />
                    <path d="M5 13 L1 19 M14 13 L19 19" stroke="#B98B68" strokeWidth="1.3" strokeLinecap="round" />
                    <circle cx="23.5" cy="3" r="4" fill="url(#rudolphNoseGlow)" />
                    <circle cx="23.5" cy="3" r="1.6" fill="#FF6B6B" />
                  </g>
                </motion.g>
              )}

              {/* Distant Snowy Hills */}
              <path
                d="M0 430 Q140 398 280 422 T520 412 L520 540 L0 540 Z"
                fill="#E7DAC8"
              />

              {/* Foreground Snowy Ground */}
              <path
                d="M0 452Q260 414 520 452L520 540L0 540Z"
                fill="#F7EFE4"
              />

              {/* Cozy Storybook Reindeer Standing Left of Tree */}
              <motion.g
                transform="translate(46, 370)"
                animate={
                  prefersReduced
                    ? undefined
                    : { y: [0, -2, 0] }
                }
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Shadow */}
                <ellipse cx="26" cy="76" rx="22" ry="4.5" fill="#D5C5B0" />
                {/* Legs */}
                <path
                  d="M15 52 L13 74 M22 52 L22 75 M32 52 L32 75 M39 52 L41 74"
                  stroke="#7D563B"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Body */}
                <ellipse cx="27" cy="44" rx="18" ry="12" fill="#9A6D4C" />
                {/* Tail */}
                <circle cx="8" cy="41" r="3.5" fill="#FAF3EA" />
                {/* Neck & Head */}
                <motion.g
                  animate={
                    prefersReduced
                      ? undefined
                      : { rotate: [-2, 3, -2] }
                  }
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '38px 38px' }}
                >
                  <path
                    d="M34 38 L42 18 L54 20 L51 29 L38 42 Z"
                    fill="#9A6D4C"
                  />
                  {/* Warm Burgundy Scarf */}
                  <path
                    d="M33 35 Q40 39 45 34"
                    stroke="#702D3C"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M37 37 L33 49"
                    stroke="#702D3C"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Antlers */}
                  <path
                    d="M42 17 L37 5 M39 11 L33 9 M46 17 L50 5 M48 11 L54 9"
                    stroke="#D8B978"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {/* Eye */}
                  <circle cx="46" cy="21" r="1.4" fill="#102D25" />
                  {/* Glowing Blinking Red Nose */}
                  <motion.circle
                    cx="55"
                    cy="24"
                    r="6"
                    fill="url(#rudolphNoseGlow)"
                    animate={prefersReduced ? undefined : { opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  />
                  <circle cx="55" cy="24" r="2.5" fill="#E04F5F" />
                </motion.g>
              </motion.g>

              {/* Gift Boxes under Tree */}
              <g transform="translate(120, 424)">
                <rect width="46" height="34" rx="2" fill="#702D3C" />
                <rect x="19" width="8" height="34" fill="#D8B978" />
                <rect y="13" width="46" height="7" fill="#D8B978" />
              </g>
              <g transform="translate(352, 418)">
                <rect width="56" height="42" rx="2" fill="#34505A" />
                <rect x="24" width="8" height="42" fill="#F5ECE0" />
                <rect y="17" width="56" height="7" fill="#F5ECE0" />
              </g>
              <g transform="translate(414, 434)">
                <rect width="34" height="28" rx="2" fill="#D8B978" />
                <rect x="14" width="6" height="28" fill="#702D3C" />
                <rect y="11" width="34" height="5" fill="#702D3C" />
              </g>

              {/* Tree Trunk */}
              <rect x="240" y="405" width="40" height="50" rx="3" fill="#4A2F21" />

              {/* Tree Tiers */}
              <path d="M260 66L175 178H345Z" fill="#183F33" />
              <path d="M260 132L140 264H380Z" fill="#14372D" />
              <path d="M260 205L102 350H418Z" fill="#102F26" />
              <path d="M260 278L68 422H452Z" fill="#0D261F" />

              {/* Subtle Snow Dusting on Branches */}
              <path
                d="M260 66L222 116Q260 128 298 116Z"
                fill="#FAF3EA"
                opacity="0.16"
              />
              <path
                d="M174 226Q260 244 346 226L362 244Q260 262 158 244Z"
                fill="#FAF3EA"
                opacity="0.12"
              />

              {/* Golden Garland Ribbons */}
              <path
                d="M204 152Q260 182 316 152"
                fill="none"
                stroke="#D8B978"
                strokeOpacity="0.55"
                strokeWidth="2"
              />
              <path
                d="M162 238Q260 276 358 238"
                fill="none"
                stroke="#D8B978"
                strokeOpacity="0.55"
                strokeWidth="2"
              />
              <path
                d="M124 328Q260 374 396 328"
                fill="none"
                stroke="#D8B978"
                strokeOpacity="0.55"
                strokeWidth="2"
              />

              {/* Top Star Glow & Star */}
              {lightsMode !== 'off' && (
                <motion.circle
                  cx="260"
                  cy="54"
                  r="44"
                  fill="url(#topStarGlow)"
                  animate={
                    lightsMode === 'twinkle' && !prefersReduced
                      ? { opacity: [0.55, 1, 0.55], scale: [0.92, 1.1, 0.92] }
                      : { opacity: 0.85 }
                  }
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <path
                d="M260 28L267 45L285 47L271 58L276 76L260 66L244 76L249 58L235 47L253 45Z"
                fill="#D8B978"
              />

              {/* Floating Golden Fireflies / Stardust Motes around Tree */}
              {!prefersReduced &&
                FLOATING_MOTES.map((mote, i) => (
                  <motion.circle
                    key={i}
                    cx={mote.cx}
                    cy={mote.cy}
                    r="2.2"
                    fill="#FFE9A3"
                    animate={{
                      cy: [mote.cy, mote.cy - 28, mote.cy],
                      opacity: [0, 0.85, 0],
                    }}
                    transition={{
                      duration: mote.dur,
                      delay: mote.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}

              {/* Wish Stardust Burst when clicking "Make a Wish" */}
              {wishBurstKey > 0 &&
                !prefersReduced &&
                Array.from({ length: 12 }, (_, idx) => {
                  const angle = (Math.PI * 2 * idx) / 12;
                  const targetX = 260 + Math.cos(angle) * 185;
                  const targetY = 235 + Math.sin(angle) * 185;
                  return (
                    <motion.circle
                      key={`wish-${wishBurstKey}-${idx}`}
                      cx={260}
                      cy={235}
                      r="3.2"
                      fill={idx % 2 === 0 ? '#FFE9A3' : '#FAF3EA'}
                      initial={{ cx: 260, cy: 235, opacity: 1, r: 3.5 }}
                      animate={{ cx: targetX, cy: targetY, opacity: 0, r: 0.8 }}
                      transition={{ duration: 1.35, ease: 'easeOut' }}
                    />
                  );
                })}

              {/* Fairy Lights */}
              {FAIRY_LIGHTS.map((bulb, idx) => (
                <g key={idx}>
                  {lightsMode !== 'off' && (
                    <motion.circle
                      cx={bulb.cx}
                      cy={bulb.cy}
                      r="12"
                      fill="url(#bulbGlow)"
                      animate={
                        lightsMode === 'twinkle' && !prefersReduced
                          ? { opacity: [0.15, 0.9, 0.15] }
                          : { opacity: 0.55 }
                      }
                      transition={{
                        duration: 2.1,
                        delay: bulb.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  )}
                  <motion.circle
                    cx={bulb.cx}
                    cy={bulb.cy}
                    r="4.5"
                    fill={lightsMode === 'off' ? '#516961' : bulb.color}
                    animate={
                      lightsMode === 'twinkle' && !prefersReduced
                        ? { opacity: [0.45, 1, 0.45] }
                        : { opacity: lightsMode === 'off' ? 0.5 : 1 }
                    }
                    transition={{
                      duration: 2.1,
                      delay: bulb.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </g>
              ))}
            </svg>

            {/* Automatically Hung Photo Ornaments */}
            {activeSlots.map((slot, index) => {
              const photo = placements[slot.id];
              if (!photo) return null;

              return (
                <div
                  key={`${slot.id}-${photo.id}`}
                  style={{
                    left: `${slot.xPercent}%`,
                    top: `${slot.yPercent}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { scale: 0.2, y: -18, opacity: 0 }
                    }
                    animate={
                      prefersReduced
                        ? { scale: 1, opacity: 1 }
                        : {
                            scale: 1,
                            y: 0,
                            opacity: 1,
                            rotate: [-2.5, 2.5, -2.5],
                          }
                    }
                    transition={{
                      scale: {
                        type: 'spring',
                        stiffness: 240,
                        damping: 17,
                        delay: 0.15 + index * 0.14,
                      },
                      y: {
                        duration: 0.45,
                        delay: 0.15 + index * 0.14,
                      },
                      opacity: {
                        duration: 0.35,
                        delay: 0.15 + index * 0.14,
                      },
                      rotate: {
                        duration: 4.4,
                        delay: index * 0.35,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    style={{ transformOrigin: 'top center' }}
                    className="group relative flex flex-col items-center"
                  >
                    {/* Golden Hanging String */}
                    <span className="h-2 w-0.5 bg-gold sm:h-3.5" aria-hidden="true" />

                    <button
                      type="button"
                      onClick={() => setZoomedPhoto(photo)}
                      aria-label={`View memory: ${photo.caption || `Photo ${index + 1}`}`}
                      className="relative h-11 w-11 cursor-pointer overflow-hidden rounded-full border-2 border-gold bg-cream p-0.5 shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-115 sm:h-16 sm:w-16 md:h-20 md:w-20"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || `Memory ornament ${index + 1}`}
                        className="h-full w-full rounded-full object-cover"
                      />
                    </button>

                    {photo.caption && (
                      <span className="mt-1.5 hidden max-w-[125px] truncate rounded-full border border-gold/30 bg-forest-dark/85 px-2.5 py-0.5 font-serif text-xs italic text-cream shadow-sm backdrop-blur-xs sm:inline-block">
                        {photo.caption}
                      </span>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Tree Control Dock (Clean Mobile & Desktop Row Below Tree) */}
        <div
          className={`mt-4 grid gap-2.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-3 ${
            ornaments.length > 1 ? 'grid-cols-3' : 'grid-cols-2'
          }`}
        >
          <button
            type="button"
            onClick={handleMakeWish}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-md border border-gold/50 bg-burgundy px-3 py-2 text-xs font-medium text-cream shadow-sm transition-all hover:-translate-y-0.5 hover:bg-burgundy-light sm:px-5"
          >
            <Wand2 className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>Gửi Điều Ước</span>
          </button>

          <button
            type="button"
            onClick={handleCycleLights}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-md border border-cream/20 bg-forest-dark/75 px-3 py-2 text-xs font-medium text-cream/90 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:px-5"
          >
            <Lightbulb
              className={`h-3.5 w-3.5 shrink-0 ${lightsMode !== 'off' ? 'text-gold' : 'text-cream/40'}`}
              aria-hidden="true"
            />
            <span>
              {lightsMode === 'twinkle'
                ? 'Nhấp Nháy'
                : lightsMode === 'steady'
                  ? 'Sáng Dịu'
                  : 'Tắt Đèn'}
            </span>
          </button>

          {ornaments.length > 1 && (
            <button
              type="button"
              onClick={() => setShuffleOffset((prev) => prev + 1)}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-md border border-cream/20 bg-forest-dark/75 px-3 py-2 text-xs font-medium text-cream/90 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:px-5"
            >
              <Shuffle className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>Đổi Vị Trí</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* Lightbox Modal for Hung Ornament */}
      <AnimatePresence>
        {zoomedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Xem phóng to ảnh kỷ niệm trên cây thông"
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
                onClick={() => setZoomedPhoto(null)}
                aria-label="Đóng xem ảnh"
                className="absolute -top-3 -right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-forest text-cream shadow-md hover:bg-burgundy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <img
                src={zoomedPhoto.url}
                alt={zoomedPhoto.caption || 'Kỷ niệm Giáng sinh'}
                className="max-h-[70vh] w-full object-contain"
              />
              {zoomedPhoto.caption && (
                <p className="mt-4 text-center font-serif text-xl italic text-forest">
                  {zoomedPhoto.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
