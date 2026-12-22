import { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

/** Royal R & S Crest with twin peacocks, temple chhatra umbrella & lotus base */
export function RoyalCrest({
  size = 112,
  variant = 'gold',
  className = '',
}: {
  size?: number;
  variant?: 'gold' | 'seal' | 'dark';
  className?: string;
}) {
  const stroke = variant === 'dark' ? '#4a0f1c' : '#d4af6a';
  const strokeSoft = variant === 'dark' ? '#6e1f2f' : '#f2da9a';
  const fillBg =
    variant === 'seal'
      ? '#6e1f2f'
      : variant === 'dark'
        ? 'rgba(212,175,106,0.14)'
        : '#4a0f1c';
  const { first, second } = WEDDING_CONFIG.crestInitials;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`Royal monogram crest ${first} and ${second}`}
    >
      <defs>
        <linearGradient id={`crestGold-${variant}`} x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={variant === 'dark' ? '#6e1f2f' : '#f7e4ad'} />
          <stop offset="48%" stopColor={variant === 'dark' ? '#4a0f1c' : '#d4af6a'} />
          <stop offset="100%" stopColor={variant === 'dark' ? '#8c2d40' : '#a87b2d'} />
        </linearGradient>
        <radialGradient id={`sealGrad-${variant}`} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#8d293e" />
          <stop offset="70%" stopColor="#5e1625" />
          <stop offset="100%" stopColor="#3c0a15" />
        </radialGradient>
      </defs>

      {/* Outer ornamental wax/medallion ring */}
      {variant === 'seal' && (
        <path
          d="M90 10 C104 12,116 10,127 18 C139 26,154 34,158 49 C163 63,172 74,169 90 C172 106,162 119,157 132 C152 146,138 153,126 161 C113 170,103 169,90 171 C76 169,65 171,53 162 C41 153,27 145,22 131 C17 117,8 106,11 90 C8 74,18 61,23 48 C28 34,42 26,54 18 C66 9,77 12,90 10Z"
          fill={`url(#sealGrad-${variant})`}
          stroke={`url(#crestGold-${variant})`}
          strokeWidth="2.5"
        />
      )}

      {/* Temple Chhatra (Royal Umbrella) at top */}
      <g stroke={`url(#crestGold-${variant})`} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M90 18 L90 28" />
        <circle cx="90" cy="16" r="2.2" fill={`url(#crestGold-${variant})`} />
        <path d="M68 35 C74 24, 106 24, 112 35 Z" fill={variant === 'dark' ? '#b8893b' : '#d4af6a'} fillOpacity="0.28" />
        <path d="M66 36 C74 34, 106 34, 114 36" />
        <path d="M68 36 L68 41 M79 36 L79 40 M90 36 L90 42 M101 36 L101 40 M112 36 L112 41" />
      </g>

      {/* Central medallion shield */}
      <circle cx="90" cy="94" r="46" fill={fillBg} stroke={`url(#crestGold-${variant})`} strokeWidth="2.6" />
      <circle cx="90" cy="94" r="40" stroke={strokeSoft} strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 3" />

      {/* Left peacock silhouette */}
      <g stroke={`url(#crestGold-${variant})`} strokeWidth="1.6" fill={stroke} fillOpacity="0.16" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 108 C30 98, 22 82, 26 68 C29 58, 36 55, 42 58 C39 62, 41 68, 45 72" />
        <path d="M26 70 C20 78, 18 96, 28 112 C34 121, 44 128, 56 131" />
        <path d="M35 61 L30 56 M38 59 L36 53" />
        <circle cx="38" cy="61" r="1.2" fill={strokeSoft} stroke="none" />
        {/* Feather eyes */}
        <circle cx="26" cy="84" r="2.2" fill={strokeSoft} fillOpacity="0.5" stroke="none" />
        <circle cx="29" cy="98" r="2.2" fill={strokeSoft} fillOpacity="0.5" stroke="none" />
        <circle cx="36" cy="112" r="2.2" fill={strokeSoft} fillOpacity="0.5" stroke="none" />
      </g>

      {/* Right peacock silhouette (mirrored) */}
      <g transform="translate(180 0) scale(-1 1)" stroke={`url(#crestGold-${variant})`} strokeWidth="1.6" fill={stroke} fillOpacity="0.16" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 108 C30 98, 22 82, 26 68 C29 58, 36 55, 42 58 C39 62, 41 68, 45 72" />
        <path d="M26 70 C20 78, 18 96, 28 112 C34 121, 44 128, 56 131" />
        <path d="M35 61 L30 56 M38 59 L36 53" />
        <circle cx="38" cy="61" r="1.2" fill={strokeSoft} stroke="none" />
        <circle cx="26" cy="84" r="2.2" fill={strokeSoft} fillOpacity="0.5" stroke="none" />
        <circle cx="29" cy="98" r="2.2" fill={strokeSoft} fillOpacity="0.5" stroke="none" />
        <circle cx="36" cy="112" r="2.2" fill={strokeSoft} fillOpacity="0.5" stroke="none" />
      </g>

      {/* Lotus base */}
      <g stroke={`url(#crestGold-${variant})`} strokeWidth="1.5" fill={stroke} fillOpacity="0.22" strokeLinejoin="round">
        <path d="M90 144 C82 146, 74 152, 72 158 C80 156, 86 156, 90 160 C94 156, 100 156, 108 158 C106 152, 98 146, 90 144Z" />
        <path d="M72 156 C62 150, 56 146, 52 146 C58 155, 68 160, 78 159" fillOpacity="0.14" />
        <path d="M108 156 C118 150, 124 146, 128 146 C122 155, 112 160, 102 159" fillOpacity="0.14" />
      </g>

      {/* Couple Monogram R & S */}
      <text
        x="72"
        y="102"
        textAnchor="middle"
        fill={`url(#crestGold-${variant})`}
        fontFamily="Playfair Display, Georgia, serif"
        fontSize="30"
        fontWeight="600"
      >
        {first}
      </text>
      <text
        x="90"
        y="104"
        textAnchor="middle"
        fill={strokeSoft}
        fontFamily="Playfair Display, Georgia, serif"
        fontSize="16"
        fontStyle="italic"
      >
        &amp;
      </text>
      <text
        x="108"
        y="102"
        textAnchor="middle"
        fill={`url(#crestGold-${variant})`}
        fontFamily="Playfair Display, Georgia, serif"
        fontSize="30"
        fontWeight="600"
      >
        {second}
      </text>
    </svg>
  );
}

/** Ornamental gold section divider with centered lotus diamond */
export function GoldDivider({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const line = tone === 'dark' ? '#d4af6a' : '#b8893b';
  return (
    <div className={`flex items-center justify-center gap-3 px-4 py-2 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 max-w-[140px]" style={{ background: `linear-gradient(90deg, transparent, ${line})` }} />
      <svg width="36" height="18" viewBox="0 0 36 18" fill="none">
        <path
          d="M18 1 C20.5 5.5, 25 7.5, 31 9 C25 10.5, 20.5 12.5, 18 17 C15.5 12.5, 11 10.5, 5 9 C11 7.5, 15.5 5.5, 18 1Z"
          stroke={line}
          strokeWidth="1.2"
          fill={line}
          fillOpacity="0.22"
        />
        <circle cx="18" cy="9" r="2.2" fill={line} />
      </svg>
      <div className="h-[1px] flex-1 max-w-[140px]" style={{ background: `linear-gradient(90deg, ${line}, transparent)` }} />
    </div>
  );
}

/** Hanging marigold & mango leaf toran at top edge */
export function MarigoldToran({ className = '' }: { className?: string }) {
  const items = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  return (
    <div
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 960 66"
        className="w-full h-11 sm:h-14 animate-sway"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <radialGradient id="marigoldBall" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffcf54" />
            <stop offset="65%" stopColor="#e68a19" />
            <stop offset="100%" stopColor="#b8540c" />
          </radialGradient>
          <radialGradient id="marigoldDeep" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffaa38" />
            <stop offset="70%" stopColor="#d45512" />
            <stop offset="100%" stopColor="#8f290a" />
          </radialGradient>
        </defs>

        {/* Draped golden thread */}
        <path
          d="M0 6 Q 80 28 160 6 T 320 6 T 480 6 T 640 6 T 800 6 T 960 6"
          stroke="#b8893b"
          strokeWidth="2"
          fill="none"
        />

        {/* Mango leaves & marigold blossoms along festoon */}
        {items.map((idx) => {
          const cx = idx * 80 + 40;
          return (
            <g key={idx}>
              {/* Two green mango leaves */}
              <path
                d={`M${cx - 10} 13 Q${cx - 22} 34 ${cx - 12} 46 Q${cx - 2} 32 ${cx - 10} 13Z`}
                fill="#22683b"
                stroke="#144525"
                strokeWidth="0.7"
              />
              <path
                d={`M${cx + 10} 13 Q${cx + 22} 34 ${cx + 12} 46 Q${cx + 2} 32 ${cx + 10} 13Z`}
                fill="#2c7a45"
                stroke="#144525"
                strokeWidth="0.7"
              />
              {/* Jasmine dots */}
              <circle cx={cx} cy={17} r={3.5} fill="#fff9ed" />
              <circle cx={cx - 18} cy={14} r={3} fill="#fff5df" />
              <circle cx={cx + 18} cy={14} r={3} fill="#fff5df" />
              {/* Marigold blossom */}
              <circle cx={cx} cy={29} r={9.5} fill="url(#marigoldBall)" />
              <circle cx={cx - 18} cy={24} r={6.5} fill="url(#marigoldDeep)" />
              <circle cx={cx + 18} cy={24} r={6.5} fill="url(#marigoldDeep)" />
              {/* Hanging bead */}
              <line x1={cx} y1={38} x2={cx} y2={50} stroke="#d4af6a" strokeWidth="1.2" />
              <circle cx={cx} cy={52} r={3.2} fill="#fff7e6" stroke="#d4af6a" strokeWidth="0.8" />
              <circle cx={cx} cy={58} r={2.2} fill="#e68a19" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Traditional South Indian brass Kamakshi / Kuthuvilakku deepam with animated flame */
export function BrassDeepam({
  size = 56,
  delay = 0,
  className = '',
}: {
  size?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 1.35}
      viewBox="0 0 64 86"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`deepamGlow-${delay}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe58a" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassMetal" x1="16" y1="30" x2="48" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f7e2a4" />
          <stop offset="45%" stopColor="#c9963c" />
          <stop offset="100%" stopColor="#7a5114" />
        </linearGradient>
      </defs>

      {/* Halo glow */}
      <circle cx="32" cy="24" r="21" fill={`url(#deepamGlow-${delay})`} />

      {/* Flickering flame */}
      <g
        className="animate-flame"
        style={{ animationDelay: `${delay}s` }}
      >
        <path
          d="M32 6 C38 15, 40 24, 32 30 C24 24, 26 15, 32 6Z"
          fill="#ff9e1b"
        />
        <path
          d="M32 14 C35 19, 36 24, 32 28 C28 24, 29 19, 32 14Z"
          fill="#fff6c7"
        />
      </g>

      {/* Wick & brass bowl */}
      <rect x="30.8" y="29" width="2.4" height="5" fill="#4a1d0d" rx="1" />
      <path d="M13 36 C16 46, 48 46, 51 36 Z" fill="url(#brassMetal)" stroke="#69430e" strokeWidth="1" />
      <ellipse cx="32" cy="36" rx="19" ry="4" fill="#e5b85d" stroke="#7a5114" strokeWidth="1" />
      <ellipse cx="32" cy="36" rx="13" ry="2.2" fill="#8f4318" />

      {/* Brass stem */}
      <path d="M27 45 L37 45 L35 67 L29 67 Z" fill="url(#brassMetal)" />
      <ellipse cx="32" cy="54" rx="7" ry="2.8" fill="#e5b85d" />
      <ellipse cx="32" cy="67" rx="10" ry="3.2" fill="#e5b85d" />

      {/* Pedestal base */}
      <path d="M16 78 C19 71, 45 71, 48 78 L50 81 L14 81 Z" fill="url(#brassMetal)" stroke="#69430e" strokeWidth="0.9" />
    </svg>
  );
}

/** Corner lotus & marigold floral ornament */
export function CornerLotus({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      width="88"
      height="88"
      viewBox="0 0 100 100"
      fill="none"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <path d="M8 8 C35 12, 62 30, 74 58" stroke="#b8893b" strokeWidth="1.4" strokeOpacity="0.6" />
      <path d="M8 22 C24 38, 30 62, 26 88" stroke="#0f5c4a" strokeWidth="1.4" strokeOpacity="0.55" />
      {/* Leaves */}
      <path d="M22 18 Q40 8 52 22 Q36 30 22 18Z" fill="#0f5c4a" fillOpacity="0.72" />
      <path d="M16 32 Q4 52 18 68 Q28 50 16 32Z" fill="#176e57" fillOpacity="0.68" />
      {/* Lotus bloom */}
      <g transform="translate(26 24)">
        <path d="M0 -18 C8 -8, 10 4, 0 12 C-10 4, -8 -8, 0 -18Z" fill="#c94b5b" />
        <path d="M-16 -8 C-6 -8, 4 -1, 0 12 C-10 10, -16 2, -16 -8Z" fill="#e07a84" />
        <path d="M16 -8 C6 -8, -4 -1, 0 12 C10 10, 16 2, 16 -8Z" fill="#e07a84" />
        <circle cx="0" cy="4" r="4" fill="#f2da9a" />
      </g>
      {/* Marigold bud */}
      <circle cx="54" cy="28" r="8" fill="#e08b1b" />
      <circle cx="54" cy="28" r="4" fill="#ffcf54" />
      <circle cx="24" cy="58" r="6.5" fill="#d96b27" />
      <circle cx="24" cy="58" r="3" fill="#ffcb5c" />
      <circle cx="68" cy="42" r="3.5" fill="#fff7e6" stroke="#d4af6a" strokeWidth="0.9" />
    </svg>
  );
}

/** Scroll-parallax horizontal miniature-painting temple procession (Nadaswaram, Elephant, Kalash, Doli) */
export function TempleProcessionStrip() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setOffset((y * 0.14) % 240);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative overflow-hidden border-y border-[#b8893b]/40 bg-gradient-to-r from-[#4a0f1c] via-[#5d1726] to-[#4a0f1c] py-3">
      <div
        className="flex w-max items-center will-change-transform"
        style={{ transform: `translate3d(-${offset}px, 0, 0)` }}
        aria-label="Traditional Hindu wedding procession illustration"
      >
        {[0, 1, 2].map((dup) => (
          <svg
            key={dup}
            width="640"
            height="84"
            viewBox="0 0 640 84"
            fill="none"
            className="shrink-0"
            aria-hidden={dup > 0}
          >
            {/* Subtle ground line */}
            <line x1="0" y1="74" x2="640" y2="74" stroke="#d4af6a" strokeOpacity="0.45" strokeWidth="1.2" />

            {/* 1. Brass Torch Bearer (Mashaal) */}
            <g transform="translate(26 16)" stroke="#f2da9a" strokeWidth="1.4" fill="#d4af6a" fillOpacity="0.22">
              <circle cx="14" cy="14" r="5" />
              <path d="M8 22 C11 19, 17 19, 20 22 L22 44 L6 44 Z" />
              <line x1="10" y1="44" x2="8" y2="57" />
              <line x1="18" y1="44" x2="20" y2="57" />
              <line x1="25" y1="10" x2="25" y2="38" stroke="#f2da9a" strokeWidth="1.8" />
              <path d="M25 2 C29 7, 29 11, 25 13 C21 11, 21 7, 25 2Z" fill="#ffad2e" stroke="none" className="animate-flame" />
            </g>

            {/* 2. Nadaswaram Player */}
            <g transform="translate(94 20)" stroke="#f2da9a" strokeWidth="1.4" fill="#d4af6a" fillOpacity="0.22">
              <circle cx="14" cy="11" r="5" />
              <path d="M7 18 L21 18 L24 44 L4 44 Z" />
              <line x1="10" y1="44" x2="9" y2="54" />
              <line x1="18" y1="44" x2="19" y2="54" />
              {/* Nadaswaram horn */}
              <path d="M18 14 L42 8 L45 14 L18 17Z" fill="#f2da9a" fillOpacity="0.7" />
              <path d="M48 6 C52 8, 52 13, 48 15" stroke="#ffcf54" strokeOpacity="0.75" fill="none" />
            </g>

            {/* 3. Dhol / Nagada Drummer */}
            <g transform="translate(178 20)" stroke="#f2da9a" strokeWidth="1.4" fill="#d4af6a" fillOpacity="0.22">
              <circle cx="15" cy="10" r="5" />
              <path d="M8 18 L22 18 L25 44 L5 44 Z" />
              <ellipse cx="32" cy="30" rx="8" ry="11" fill="#8f293c" stroke="#f2da9a" />
              <line x1="25" y1="22" x2="39" y2="38" />
              <line x1="25" y1="38" x2="39" y2="22" />
            </g>

            {/* 4. Royal Caparisoned Temple Elephant with Howdah */}
            <g transform="translate(262 12)" stroke="#f2da9a" strokeWidth="1.5" fill="#d4af6a" fillOpacity="0.24">
              {/* Howdah canopy */}
              <path d="M32 6 L72 6 L68 18 L36 18 Z" fill="#8f293c" stroke="#f2da9a" />
              <path d="M52 0 L52 6" />
              <path d="M34 12 Q52 2 70 12" fill="none" />
              {/* Elephant body */}
              <path d="M18 32 C22 20, 74 18, 86 28 C94 34, 96 46, 92 61 L82 61 L80 46 L68 46 L68 61 L58 61 L58 47 L38 47 L38 61 L28 61 L28 45 C18 46, 12 42, 10 34 C9 29, 13 26, 18 32Z" />
              {/* Trunk curling up auspiciously */}
              <path d="M18 34 C10 38, 6 48, 12 52 C16 54, 19 50, 17 46" fill="none" stroke="#f2da9a" strokeWidth="2.4" />
              {/* Ornate cloth saddle */}
              <rect x="34" y="20" width="38" height="22" rx="4" fill="#6e1f2f" stroke="#f2da9a" />
              <circle cx="53" cy="31" r="4.5" fill="#f2da9a" fillOpacity="0.7" />
              {/* Tusk */}
              <path d="M22 40 L15 44" stroke="#fff9ed" strokeWidth="2" />
            </g>

            {/* 5. Auspicious Kalash Bearer */}
            <g transform="translate(396 18)" stroke="#f2da9a" strokeWidth="1.4" fill="#d4af6a" fillOpacity="0.22">
              <circle cx="14" cy="14" r="5" />
              <path d="M6 22 L22 22 L26 48 L2 48 Z" />
              {/* Kalash on head */}
              <ellipse cx="14" cy="5" rx="6" ry="4.5" fill="#e5b85d" />
              <path d="M11 1 L14 -3 L17 1" stroke="#36a866" fill="#36a866" />
            </g>

            {/* 6. Decorated Royal Palki / Doli */}
            <g transform="translate(468 18)" stroke="#f2da9a" strokeWidth="1.4" fill="#d4af6a" fillOpacity="0.22">
              <line x1="0" y1="36" x2="122" y2="36" stroke="#f2da9a" strokeWidth="2" />
              {/* Bearers */}
              <circle cx="12" cy="24" r="4.5" />
              <path d="M6 31 L18 31 L20 55 L4 55 Z" />
              <circle cx="110" cy="24" r="4.5" />
              <path d="M104 31 L116 31 L118 55 L102 55 Z" />
              {/* Palki canopy */}
              <path d="M30 36 L34 12 C48 2, 74 2, 88 12 L92 36 Z" fill="#8f293c" stroke="#f2da9a" />
              <path d="M61 4 L61 0" />
              <circle cx="61" cy="22" r="5" fill="#ffcf54" fillOpacity="0.5" />
            </g>

            {/* Decorative lotus divider between repeats */}
            <circle cx="622" cy="44" r="3" fill="#f2da9a" fillOpacity="0.7" />
          </svg>
        ))}
      </div>
    </div>
  );
}

/** Illustrated Telugu Wedding Route Map (Dammayapally -> Hanwada -> Dachakpally, Mahabubnagar) */
export function IllustratedRouteMap() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#b8893b]/50 bg-gradient-to-br from-[#f8eedb] via-[#f2e2c6] to-[#ebd4ad] p-4 shadow-inner">
      <svg
        viewBox="0 0 360 190"
        className="w-full h-auto"
        role="img"
        aria-label="Illustrated route from Dammayapally (Koilkonda) via Hanwada to Dachakpally, Mahabubnagar"
      >
        <defs>
          <pattern id="mapGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#b8893b" strokeOpacity="0.14" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="360" height="190" fill="url(#mapGrid)" rx="12" />

        {/* Subtle topographic curves */}
        <path d="M-10 150 Q 80 120 180 148 T 370 125" stroke="#b8893b" strokeOpacity="0.22" strokeWidth="1" fill="none" />
        <path d="M-10 42 Q 110 72 220 35 T 370 60" stroke="#0f5c4a" strokeOpacity="0.18" strokeWidth="1" fill="none" />

        {/* Compass rose top-right */}
        <g transform="translate(324 32)" stroke="#6e1f2f" strokeWidth="0.9" opacity="0.65">
          <circle cx="0" cy="0" r="14" fill="none" />
          <path d="M0 -11 L3 0 L0 11 L-3 0 Z" fill="#6e1f2f" fillOpacity="0.4" />
          <text x="0" y="-16" textAnchor="middle" fill="#4a0f1c" fontSize="8" fontWeight="600">N</text>
        </g>

        {/* Animated golden dashed route path */}
        <path
          d="M 56 132 C 110 132, 130 92, 184 94 C 236 96, 252 68, 294 68"
          stroke="#4a0f1c"
          strokeWidth="6"
          strokeOpacity="0.1"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 56 132 C 110 132, 130 92, 184 94 C 236 96, 252 68, 294 68"
          stroke="#b8893b"
          strokeWidth="3"
          strokeDasharray="7 5"
          fill="none"
          strokeLinecap="round"
          className="animate-route-dash"
        />

        {/* Stop 1: Bride's Residence - Dammayapally (Koilkonda) */}
        <g transform="translate(56 132)">
          <circle cx="0" cy="0" r="7" fill="#0f5c4a" stroke="#fbf5ea" strokeWidth="2" />
          <text x="0" y="21" textAnchor="middle" fill="#4a0f1c" fontSize="10" fontWeight="700" fontFamily="Lora, serif">
            Dammayapally
          </text>
          <text x="0" y="34" textAnchor="middle" fill="#6e1f2f" fontSize="8.5" fontFamily="Noto Serif Telugu, serif">
            ప్రధానం · కోయిల్‌కొండ
          </text>
        </g>

        {/* Stop 2: Hanwada midpoint */}
        <g transform="translate(184 94)">
          <circle cx="0" cy="0" r="5" fill="#b8893b" stroke="#fbf5ea" strokeWidth="1.5" />
          <text x="0" y="19" textAnchor="middle" fill="#4a0f1c" fontSize="9.5" fontWeight="600" fontFamily="Lora, serif">
            Hanwada
          </text>
          <text x="0" y="31" textAnchor="middle" fill="#6e1f2f" fontSize="8" fontFamily="Noto Serif Telugu, serif">
            హన్వాడ
          </text>
        </g>

        {/* Stop 3: Wedding Venue - Dachakpally (animated pin drop) */}
        <g transform="translate(294 68)">
          <circle cx="0" cy="0" r="14" fill="#6e1f2f" fillOpacity="0.16" />
          <g className="animate-pin-drop">
            <path
              d="M0 -28 C-9 -28, -15 -21, -15 -13 C-15 -3, 0 8, 0 8 C0 8, 15 -3, 15 -13 C15 -21, 9 -28, 0 -28Z"
              fill="#6e1f2f"
              stroke="#f2da9a"
              strokeWidth="1.8"
            />
            <circle cx="0" cy="-14" r="5" fill="#f2da9a" />
          </g>
          <text x="-8" y="25" textAnchor="middle" fill="#4a0f1c" fontSize="10.5" fontWeight="700" fontFamily="Lora, serif">
            Dachakpally
          </text>
          <text x="-8" y="38" textAnchor="middle" fill="#6e1f2f" fontSize="8.5" fontWeight="600" fontFamily="Noto Serif Telugu, serif">
            కళ్యాణ వేదిక
          </text>
        </g>

        {/* District caption */}
        <text x="16" y="24" fill="#6e1f2f" fontSize="9.5" fontWeight="600" fontFamily="Lora, serif" opacity="0.8">
          Mahabubnagar District · మహబూబ్‌నగర్ జిల్లా
        </text>
      </svg>
    </div>
  );
}
