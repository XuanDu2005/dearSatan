import { motion, useReducedMotion } from 'framer-motion';

const VILLAGE_SNOW = [
  { cx: 58, cy: 48, r: 1.8, dur: 5.5, delay: 0 },
  { cx: 112, cy: 36, r: 1.5, dur: 6.4, delay: 1.2 },
  { cx: 175, cy: 62, r: 2.0, dur: 5.8, delay: 0.7 },
  { cx: 242, cy: 40, r: 1.6, dur: 6.9, delay: 2.1 },
  { cx: 308, cy: 52, r: 1.8, dur: 5.4, delay: 1.5 },
  { cx: 374, cy: 38, r: 1.5, dur: 6.2, delay: 0.4 },
  { cx: 446, cy: 60, r: 2.1, dur: 5.9, delay: 1.9 },
  { cx: 486, cy: 45, r: 1.6, dur: 6.6, delay: 2.6 },
];

/**
 * Animated vintage Christmas village illustration:
 * twinkling winter stars, rising chimney smoke, glowing tree lights,
 * drifting snow, and a gently floating wax-sealed envelope.
 */
export function ChristmasVillageIllustration() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="relative mx-auto w-full max-w-[580px] select-none lg:ml-auto lg:mr-0"
      role="img"
      aria-label="Animated vintage illustration of a snowy Christmas village under a starry night sky with cozy cottages, a glowing decorated evergreen tree, and a wax-sealed letter in the snow"
    >
      {/* Soft moonlight & warm gold ambient aura behind card */}
      <div
        className="pointer-events-none absolute -inset-5 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(216,185,120,0.16),rgba(52,80,90,0.1)_52%,transparent_75%)] blur-xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-lg border border-gold/25 bg-forest-dark shadow-[0_24px_60px_-14px_rgba(5,16,12,0.65)]">
        <svg
          viewBox="0 0 520 420"
          className="block h-auto w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="villageSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#102922" />
              <stop offset="62%" stopColor="#1A3A31" />
              <stop offset="100%" stopColor="#23483C" />
            </linearGradient>
            <radialGradient id="starAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE8A6" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#D8B978" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="windowGlow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#FFE9AD" />
              <stop offset="100%" stopColor="#D8B978" />
            </radialGradient>
            <linearGradient id="snowGround" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F7EFE4" />
              <stop offset="100%" stopColor="#E6D7C4" />
            </linearGradient>
            <linearGradient id="envelopeFront" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFBF4" />
              <stop offset="100%" stopColor="#E8D8C2" />
            </linearGradient>
          </defs>

          {/* Night Sky */}
          <rect width="520" height="420" fill="url(#villageSky)" />

          {/* Subtle Inner Ornamental Border Frame */}
          <rect
            x="12"
            y="12"
            width="496"
            height="396"
            rx="4"
            fill="none"
            stroke="#D8B978"
            strokeOpacity="0.25"
            strokeWidth="1"
          />

          {/* Ambient Twinkling Stars */}
          <g fill="#E9DEC8">
            <circle cx="52" cy="58" r="1.4" opacity="0.65" />
            <circle cx="96" cy="96" r="1.8" opacity="0.55" />
            <circle cx="148" cy="48" r="1.5" opacity="0.7" />
            <circle cx="210" cy="82" r="2" opacity="0.6" />
            <circle cx="272" cy="44" r="1.5" opacity="0.65" />
            <circle cx="328" cy="92" r="1.8" opacity="0.6" />
            <circle cx="430" cy="64" r="1.7" opacity="0.7" />
            <circle cx="468" cy="128" r="2.1" opacity="0.65" />
            <circle cx="74" cy="162" r="1.6" opacity="0.5" />
            <circle cx="184" cy="148" r="1.4" opacity="0.5" />
            <circle cx="445" cy="196" r="1.6" opacity="0.55" />
          </g>

          {/* Animated Twinkling Four-Point Stars */}
          <motion.g
            fill="#D8B978"
            animate={
              prefersReduced ? undefined : { opacity: [0.55, 1, 0.55] }
            }
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M118 62L120 68L126 70L120 72L118 78L116 72L110 70L116 68Z" />
            <path d="M402 44L404 49L409 51L404 53L402 58L400 53L395 51L400 49Z" />
          </motion.g>

          <motion.path
            d="M254 58L256 63L261 65L256 67L254 72L252 67L247 65L252 63Z"
            fill="#FAF3EA"
            animate={
              prefersReduced ? undefined : { opacity: [0.35, 0.95, 0.35] }
            }
            transition={{
              duration: 4.1,
              delay: 1.1,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Distant Mountains */}
          <path
            d="M0 245L78 188L142 228L225 168L298 225L378 182L456 226L520 194L520 300L0 300Z"
            fill="#1D3E34"
            opacity="0.82"
          />
          <path
            d="M225 168L204 185L218 189L225 182L233 189L246 184Z"
            fill="#E6D9C7"
            opacity="0.35"
          />
          <path
            d="M378 182L361 196L373 199L378 193L385 199L395 195Z"
            fill="#E6D9C7"
            opacity="0.3"
          />

          {/* Far Pine Silhouettes */}
          <g fill="#132D25" opacity="0.9">
            <path d="M22 255L38 212L54 255Z" />
            <path d="M46 258L60 220L74 258Z" />
            <path d="M256 255L274 205L292 255Z" />
            <path d="M465 256L482 214L499 256Z" />
          </g>

          {/* Back Snow Drift */}
          <path
            d="M0 264Q130 242 265 262T520 256L520 420L0 420Z"
            fill="#E5D8C7"
          />

          {/* Cottage 1 (Left) */}
          <g transform="translate(26, 206)">
            <rect x="60" y="-8" width="9" height="20" fill="#5A2A2D" />
            {/* Animated Rising Chimney Smoke */}
            <motion.circle
              cx="65"
              cy="-14"
              r="4"
              fill="#F5ECE0"
              animate={
                prefersReduced
                  ? undefined
                  : { cy: [-14, -38], cx: [65, 72], opacity: [0.5, 0], r: [4, 7.5] }
              }
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.circle
              cx="67"
              cy="-14"
              r="3.5"
              fill="#F5ECE0"
              animate={
                prefersReduced
                  ? undefined
                  : { cy: [-14, -40], cx: [67, 74], opacity: [0.45, 0], r: [3.5, 7] }
              }
              transition={{
                duration: 3.8,
                delay: 1.9,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
            <rect x="8" y="20" width="66" height="44" fill="#B89B7A" />
            <path d="M0 24L41 -3L82 24Z" fill="#5B242E" />
            <path d="M-2 23L41 -6L84 23L77 27L41 3L5 27Z" fill="#FAF3EA" />
            <rect x="18" y="34" width="13" height="14" rx="1" fill="url(#windowGlow)" />
            <path d="M24.5 34V48M18 41H31" stroke="#5B242E" strokeWidth="1" />
            <rect x="38" y="36" width="14" height="28" rx="1" fill="#4A2126" />
            <rect x="57" y="34" width="10" height="13" rx="1" fill="url(#windowGlow)" />
          </g>

          {/* Cottage 2 (Center-Left) */}
          <g transform="translate(124, 196)">
            <rect x="68" y="-6" width="10" height="22" fill="#4A2126" />
            {/* Animated Rising Chimney Smoke */}
            <motion.circle
              cx="73"
              cy="-12"
              r="4.5"
              fill="#F5ECE0"
              animate={
                prefersReduced
                  ? undefined
                  : { cy: [-12, -40], cx: [73, 81], opacity: [0.55, 0], r: [4.5, 8.5] }
              }
              transition={{
                duration: 4.2,
                delay: 0.6,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
            <motion.circle
              cx="74"
              cy="-12"
              r="4"
              fill="#F5ECE0"
              animate={
                prefersReduced
                  ? undefined
                  : { cy: [-12, -40], cx: [74, 83], opacity: [0.45, 0], r: [4, 7.5] }
              }
              transition={{
                duration: 4.2,
                delay: 2.7,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
            <rect x="10" y="22" width="76" height="48" fill="#C7AE8E" />
            <path d="M2 26L48 -4L94 26Z" fill="#2A464F" />
            <path d="M0 25L48 -7L96 25L89 29L48 2L7 29Z" fill="#FAF3EA" />
            <rect x="20" y="36" width="15" height="15" rx="1" fill="url(#windowGlow)" />
            <path d="M27.5 36V51M20 43.5H35" stroke="#2A464F" strokeWidth="1" />
            <rect x="42" y="38" width="15" height="32" rx="1" fill="#5B242E" />
            <circle cx="53" cy="54" r="1.3" fill="#D8B978" />
            <rect x="63" y="36" width="14" height="15" rx="1" fill="url(#windowGlow)" />
            <path d="M70 36V51M63 43.5H77" stroke="#2A464F" strokeWidth="1" />
          </g>

          {/* Cottage 3 (Far Right) */}
          <g transform="translate(418, 224)">
            <rect x="10" y="16" width="52" height="36" fill="#B59B7D" />
            <path d="M2 19L36 -2L70 19Z" fill="#5B242E" />
            <path d="M0 18L36 -5L72 18L66 21L36 2L6 21Z" fill="#FAF3EA" />
            <rect x="18" y="27" width="11" height="12" rx="1" fill="url(#windowGlow)" />
            <rect x="34" y="29" width="11" height="23" rx="1" fill="#4A2126" />
            <rect x="49" y="27" width="8" height="11" rx="1" fill="url(#windowGlow)" />
          </g>

          {/* Subtle Wooden Fence */}
          <g stroke="#8E7963" strokeWidth="2" opacity="0.65">
            <line x1="14" y1="278" x2="155" y2="278" />
            <line x1="14" y1="288" x2="155" y2="288" />
            <line x1="25" y1="272" x2="25" y2="294" />
            <line x1="55" y1="272" x2="55" y2="294" />
            <line x1="85" y1="272" x2="85" y2="294" />
            <line x1="115" y1="272" x2="115" y2="294" />
            <line x1="145" y1="272" x2="145" y2="294" />
          </g>

          {/* Main Decorated Christmas Tree (Right-Center) */}
          <g transform="translate(278, 86)">
            <ellipse cx="78" cy="212" rx="58" ry="9" fill="#C9BAA7" opacity="0.7" />
            <rect x="69" y="190" width="18" height="22" fill="#4D3324" />
            <path d="M78 24L44 76H112Z" fill="#183D32" />
            <path d="M78 56L32 118H124Z" fill="#14352B" />
            <path d="M78 92L20 158H136Z" fill="#102D25" />
            <path d="M78 128L8 196H148Z" fill="#0D251E" />
            <path d="M78 24L60 52Q78 58 96 52Z" fill="#FAF3EA" opacity="0.22" />
            <path
              d="M46 100Q78 108 110 100L120 112Q78 119 36 112Z"
              fill="#FAF3EA"
              opacity="0.18"
            />
            <path
              d="M54 68Q78 82 102 68"
              fill="none"
              stroke="#D8B978"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            <path
              d="M38 112Q78 130 118 112"
              fill="none"
              stroke="#D8B978"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            <path
              d="M24 156Q78 178 132 156"
              fill="none"
              stroke="#D8B978"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />

            {/* Top Golden Star Aura & Star */}
            <motion.circle
              cx="78"
              cy="18"
              r="24"
              fill="url(#starAura)"
              animate={
                prefersReduced
                  ? undefined
                  : { opacity: [0.45, 0.95, 0.45], scale: [0.92, 1.08, 0.92] }
              }
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path
              d="M78 2L82 13L94 14L85 21L88 33L78 26L68 33L71 21L62 14L74 13Z"
              fill="#D8B978"
            />

            {/* Pulsing Warm Tree Lights & Ornaments */}
            <motion.circle
              cx="72"
              cy="58"
              r="3"
              fill="#FFE7A0"
              animate={prefersReduced ? undefined : { opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.1, repeat: Infinity }}
            />
            <circle cx="88" cy="70" r="2.8" fill="#702D3C" />
            <motion.circle
              cx="62"
              cy="96"
              r="3.2"
              fill="#D8B978"
              animate={prefersReduced ? undefined : { opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5, delay: 0.7, repeat: Infinity }}
            />
            <circle cx="96" cy="102" r="3.2" fill="#702D3C" />
            <motion.circle
              cx="48"
              cy="138"
              r="3.5"
              fill="#FFE7A0"
              animate={prefersReduced ? undefined : { opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.3, delay: 1.2, repeat: Infinity }}
            />
            <circle cx="78" cy="132" r="3" fill="#702D3C" />
            <motion.circle
              cx="108"
              cy="142"
              r="3.2"
              fill="#D8B978"
              animate={prefersReduced ? undefined : { opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.0, delay: 0.4, repeat: Infinity }}
            />
            <circle cx="34" cy="176" r="3.4" fill="#D8B978" />
            <circle cx="66" cy="172" r="3.4" fill="#702D3C" />
            <motion.circle
              cx="94"
              cy="180"
              r="3.3"
              fill="#FFE7A0"
              animate={prefersReduced ? undefined : { opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.4, delay: 0.9, repeat: Infinity }}
            />
            <circle cx="122" cy="178" r="3.2" fill="#702D3C" />
          </g>

          {/* Drifting Snow Inside Village Scene */}
          {!prefersReduced &&
            VILLAGE_SNOW.map((flake, idx) => (
              <motion.circle
                key={idx}
                cx={flake.cx}
                cy={flake.cy}
                r={flake.r}
                fill="#FAF3EA"
                initial={{ cy: 14, opacity: 0 }}
                animate={{
                  cy: [14, 290],
                  cx: [flake.cx, flake.cx + (idx % 2 === 0 ? 12 : -12), flake.cx],
                  opacity: [0, 0.78, 0.78, 0],
                }}
                transition={{
                  duration: flake.dur,
                  delay: flake.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            ))}

          {/* Foreground Snowy Ground */}
          <path
            d="M0 302Q155 278 310 300T520 292L520 420L0 420Z"
            fill="url(#snowGround)"
          />

          {/* Bottom Corner Pine Sprigs */}
          <g stroke="#183D32" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 398L64 382M28 395L42 376M42 390L58 374M34 393L48 404" />
            <path d="M500 398L452 380M488 394L474 374M474 389L458 372M480 392L466 404" />
          </g>

          {/* Tilted Wax-Sealed Envelope in Foreground Snow */}
          <motion.g
            transform="translate(128, 304) rotate(-4)"
            animate={prefersReduced ? undefined : { y: [0, -3.5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              x="4"
              y="8"
              width="172"
              height="96"
              rx="4"
              fill="#B9A68E"
              opacity="0.35"
            />
            <rect
              width="172"
              height="96"
              rx="4"
              fill="url(#envelopeFront)"
              stroke="#C9B398"
              strokeWidth="1.4"
            />
            <path
              d="M2 94L68 46M170 94L104 46"
              stroke="#D2BE9F"
              strokeWidth="1.2"
            />
            <path
              d="M2 2L86 58L170 2Z"
              fill="#F3E7D4"
              stroke="#C9B398"
              strokeWidth="1.3"
            />
            <circle cx="86" cy="54" r="14" fill="#702D3C" stroke="#531E2A" strokeWidth="1.2" />
            <circle cx="86" cy="54" r="9.5" fill="none" stroke="#D8B978" strokeOpacity="0.65" strokeWidth="1" />
            <path
              d="M86 48.5L87.8 52.2L91.8 52.8L88.9 55.6L89.6 59.6L86 57.7L82.4 59.6L83.1 55.6L80.2 52.8L84.2 52.2Z"
              fill="#D8B978"
            />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
