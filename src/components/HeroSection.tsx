import { ChevronDown } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BrassDeepam, CornerLotus, GoldDivider } from './RoyalSvgArt';

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const couplePhoto = WEDDING_CONFIG.photos[0];

  return (
    <section
      id="hero"
      className="paper-grain relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 pb-8 pt-16 sm:px-8 sm:pt-20"
    >
      {/* Decorative corner florals */}
      <CornerLotus className="absolute left-0 top-12 opacity-65 sm:top-14 sm:w-28 sm:h-28" />
      <CornerLotus flip className="absolute right-0 top-12 opacity-65 sm:top-14 sm:w-28 sm:h-28" />

      {/* Subtle flanking brass deepams on larger screens */}
      <div className="pointer-events-none absolute bottom-10 left-8 hidden opacity-85 lg:block">
        <BrassDeepam size={54} delay={0.3} />
      </div>
      <div className="pointer-events-none absolute bottom-10 right-8 hidden opacity-85 lg:block">
        <BrassDeepam size={54} delay={1.0} />
      </div>

      {/* Main Centered Bilingual Invitation Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center lg:grid lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12 lg:text-left">
        {/* Column 1: Arched Temple Jharokha Couple Portrait */}
        <div
          className={`flex flex-col items-center transition-all duration-[950ms] ease-out ${
            ready ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <div className="relative p-2 sm:p-2.5">
            {/* Outer scalloped gold halo arch */}
            <div className="jharokha-arch absolute inset-0 border-2 border-[#b8893b]/70 bg-gradient-to-b from-[#f2da9a]/35 via-transparent to-[#b8893b]/20" />
            <div className="jharokha-arch relative h-[220px] w-[176px] overflow-hidden border border-[#d4af6a] bg-[#4a0f1c] shadow-[0_22px_50px_-14px_rgba(74,15,28,0.42)] sm:h-[290px] sm:w-[230px] lg:h-[420px] lg:w-[330px]">
              <img
                src={couplePhoto.src}
                alt={`${WEDDING_CONFIG.bride.nameEn} and ${WEDDING_CONFIG.groom.nameEn}`}
                referrerPolicy="no-referrer"
                className="temple-frame-photo animate-gentle-zoom h-full w-full object-cover"
                style={{ objectPosition: couplePhoto.objectPosition }}
              />
              {/* Warm golden heirloom vignette so portrait harmonizes with temple ivory palette */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 35%, transparent 45%, rgba(74,15,28,0.42) 100%), linear-gradient(to top, rgba(74,15,28,0.52) 0%, transparent 32%)',
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-3 px-2 text-center">
                <p className="font-telugu text-xs font-medium text-[#f8e5b0] drop-shadow sm:text-sm">
                  {WEDDING_CONFIG.bride.nameTe} &amp; {WEDDING_CONFIG.groom.nameTe.replace(' గారు', '')}
                </p>
              </div>
            </div>

            {/* Small floating Ganesha medallion crowning the arch */}
            <div className="absolute -top-4 left-1/2 h-11 w-11 -translate-x-1/2 overflow-hidden rounded-full border-2 border-[#d4af6a] bg-[#4a0f1c] shadow-md sm:h-13 sm:w-13">
              <img
                src={WEDDING_CONFIG.artwork.ganeshaEmblem}
                alt="Sri Maha Ganapathi"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-125 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Column 2: Auspicious Titles & Bilingual Couple Details */}
        <div className="mt-4 flex flex-col items-center lg:mt-0 lg:items-start">
          {/* Auspicious headers */}
          <p
            className={`font-telugu text-xs font-medium tracking-wide text-[#6e1f2f] transition-all duration-700 sm:text-sm ${
              ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            {WEDDING_CONFIG.auspicious.teLine}
          </p>
          <p className="mt-0.5 text-[11px] font-medium tracking-[0.14em] text-[#b8893b] sm:text-xs">
            {WEDDING_CONFIG.auspicious.enLine}
          </p>

          <GoldDivider className="my-1.5 w-full max-w-[260px] lg:mx-0 lg:justify-start" />

          {/* Heading */}
          <h2 className="font-telugu text-base font-semibold text-[#6e1f2f] sm:text-lg">
            {WEDDING_CONFIG.auspicious.headingTe}
          </h2>
          <p className="mt-0.5 font-display text-sm italic text-[#4a0f1c]/80 sm:text-base">
            {WEDDING_CONFIG.auspicious.headingEn}
          </p>

          {/* Warm Invite Line */}
          <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#4a0f1c]/85 sm:text-sm">
            {WEDDING_CONFIG.inviteLines.en}
          </p>

          {/* Bride & Groom Names */}
          <div className="mt-3 flex flex-col items-center gap-0.5 lg:items-start">
            <div
              className={`transition-all delay-150 duration-700 ${
                ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
            >
              <h1 className="font-display text-3xl font-semibold leading-tight text-[#4a0f1c] sm:text-4xl lg:text-5xl">
                <span className="mr-1.5 text-lg font-medium italic text-[#b8893b] sm:text-xl">
                  {WEDDING_CONFIG.bride.prefixEn}
                </span>
                {WEDDING_CONFIG.bride.nameEn}
              </h1>
              <p className="font-telugu text-lg font-semibold text-[#6e1f2f] sm:text-xl">
                {WEDDING_CONFIG.bride.prefixTe} {WEDDING_CONFIG.bride.nameTe}
              </p>
              <p className="mt-0.5 text-[11px] text-[#4a0f1c]/75 sm:text-xs">
                {WEDDING_CONFIG.bride.relationEn} {WEDDING_CONFIG.bride.parentsEn}
              </p>
            </div>

            <span className="my-1 font-display text-xl italic text-[#b8893b] lg:pl-1">&amp;</span>

            <div
              className={`transition-all delay-300 duration-700 ${
                ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
            >
              <h2 className="font-display text-3xl font-semibold leading-tight text-[#4a0f1c] sm:text-4xl lg:text-5xl">
                <span className="mr-1.5 text-lg font-medium italic text-[#b8893b] sm:text-xl">
                  {WEDDING_CONFIG.groom.prefixEn}
                </span>
                {WEDDING_CONFIG.groom.nameEn}
              </h2>
              <p className="font-telugu text-lg font-semibold text-[#6e1f2f] sm:text-xl">
                {WEDDING_CONFIG.groom.prefixTe} {WEDDING_CONFIG.groom.nameTe}
              </p>
              <p className="mt-0.5 max-w-md text-[11px] text-[#4a0f1c]/75 sm:text-xs">
                {WEDDING_CONFIG.groom.lineageFullEn}
              </p>
            </div>
          </div>

          {/* Date & Venue summary (clean unboxed text with typographic separators) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#6e1f2f] sm:text-sm lg:justify-start">
            <span>{WEDDING_CONFIG.sumuhurtham.dayDateEn}</span>
            <span aria-hidden="true" className="text-[#b8893b]">·</span>
            <span>{WEDDING_CONFIG.sumuhurtham.timeEn}</span>
            <span aria-hidden="true" className="text-[#b8893b]">·</span>
            <span>{WEDDING_CONFIG.sumuhurtham.lagnamEn}</span>
          </div>

          <p className="mt-1 font-telugu text-xs text-[#4a0f1c]/80 sm:text-sm">
            {WEDDING_CONFIG.venue.shortTe}
          </p>
        </div>
      </div>

      {/* Animated scroll down cue */}
      <a
        href="#save-the-date"
        aria-label="Scroll to Save the Date"
        className="animate-bob relative z-10 mt-6 inline-flex flex-col items-center gap-1 text-[#6e1f2f]/80 transition-colors hover:text-[#4a0f1c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b] rounded-lg px-3 py-1"
      >
        <span className="font-telugu text-[11px]">క్రిందికి స్క్రోల్ చేయండి</span>
        <ChevronDown className="h-5 w-5 text-[#b8893b]" />
      </a>
    </section>
  );
}
