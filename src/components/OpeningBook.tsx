import { useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BrassDeepam, CornerLotus, RoyalCrest } from './RoyalSvgArt';

interface OpeningBookProps {
  onOpenStart: () => void;
  onOpened: () => void;
}

export function OpeningBook({ onOpenStart, onOpened }: OpeningBookProps) {
  const [opening, setOpening] = useState(false);
  const [fading, setFading] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpenStart();
    window.setTimeout(() => setFading(true), 820);
    window.setTimeout(() => onOpened(), 1450);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#27060d] transition-opacity duration-700 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Twilight royal palace & temple gopuram backdrop */}
      <img
        src={WEDDING_CONFIG.artwork.royalBackdrop}
        alt=""
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out ${
          opening ? 'scale-110 opacity-85' : 'scale-100 opacity-75'
        }`}
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#20050b]/75 via-[#3d0a16]/50 to-[#1e0409]/85"
        aria-hidden="true"
      />

      {/* Corner lotus ornaments */}
      <CornerLotus className="absolute left-0 top-0 opacity-75 sm:w-28 sm:h-28" />
      <CornerLotus flip className="absolute right-0 top-0 opacity-75 sm:w-28 sm:h-28" />

      {/* Two flickering flanking brass deepams */}
      <div className="pointer-events-none absolute bottom-6 left-4 opacity-90 sm:left-12 sm:bottom-10">
        <BrassDeepam size={48} delay={0.2} />
      </div>
      <div className="pointer-events-none absolute bottom-6 right-4 opacity-90 sm:right-12 sm:bottom-10">
        <BrassDeepam size={48} delay={0.9} />
      </div>

      {/* Top auspicious invocation */}
      <div className="relative z-10 mb-5 px-4 text-center">
        <p className="font-telugu text-sm tracking-wide text-[#f2da9a] sm:text-base">
          {WEDDING_CONFIG.auspicious.teLine}
        </p>
        <p className="mt-1 font-display text-xs tracking-[0.22em] text-[#f3dcd6]/90 sm:text-sm">
          {WEDDING_CONFIG.auspicious.enLine}
        </p>
      </div>

      {/* Interactive 3D Royal Wedding Book */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Tap to open the wedding invitation"
        className="book-stage group relative z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2da9a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#27060d] rounded-r-2xl rounded-l-md"
      >
        <div className="relative h-[390px] w-[282px] sm:h-[430px] sm:w-[318px]">
          {/* Inside ivory parchment page revealed as cover swings open */}
          <div className="paper-grain absolute inset-0 flex flex-col items-center justify-center rounded-r-2xl rounded-l-sm border-2 border-[#d4af6a]/70 p-6 text-center shadow-2xl">
            <p className="font-telugu text-lg font-semibold text-[#6e1f2f]">
              {WEDDING_CONFIG.auspicious.shubhaVivahamTe}
            </p>
            <div className="my-3 h-[1px] w-24 bg-[#b8893b]/70" />
            <p className="font-display text-2xl font-semibold text-[#4a0f1c]">
              {WEDDING_CONFIG.bride.nameEn}
            </p>
            <p className="my-1 font-display text-base italic text-[#b8893b]">&amp;</p>
            <p className="font-display text-2xl font-semibold text-[#4a0f1c]">
              {WEDDING_CONFIG.groom.nameEn}
            </p>
            <p className="mt-4 text-xs text-[#6e1f2f]">
              {WEDDING_CONFIG.sumuhurtham.dayDateEn}
            </p>
            <p className="mt-1 font-telugu text-xs text-[#4a0f1c]/80">
              {WEDDING_CONFIG.sumuhurtham.lagnamTe}
            </p>
          </div>

          {/* Hinged 3D wine-velvet front cover */}
          <div
            className={`book-cover-leaf velvet-maroon absolute inset-0 flex flex-col items-center justify-between rounded-r-2xl rounded-l-md border-2 border-[#d4af6a]/85 px-5 py-6 text-center shadow-[0_28px_60px_-10px_rgba(0,0,0,0.8)] ${
              opening ? 'is-open' : 'group-hover:-translate-y-1'
            }`}
          >
            {/* Gold spine highlight */}
            <div className="absolute inset-y-0 left-0 w-3 rounded-l-md bg-gradient-to-r from-[#26040b] via-[#7f2b3c]/70 to-transparent" />
            {/* Zardozi double border frame */}
            <div className="pointer-events-none absolute inset-2.5 rounded-r-xl rounded-l-sm border border-[#d4af6a]/55" />
            <div className="pointer-events-none absolute inset-3.5 rounded-r-lg rounded-l-sm border border-dashed border-[#f2da9a]/35" />

            {/* Lord Sri Maha Ganapathi Medallion */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="h-[88px] w-[88px] overflow-hidden rounded-full border-2 border-[#d4af6a] shadow-[0_0_24px_rgba(212,175,106,0.38)] sm:h-[98px] sm:w-[98px]">
                <img
                  src={WEDDING_CONFIG.artwork.ganeshaEmblem}
                  alt="Lord Sri Maha Ganapathi"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover scale-125"
                />
              </div>
              <p className="mt-3 font-telugu text-sm font-medium text-[#f2da9a]">
                {WEDDING_CONFIG.auspicious.headingTe}
              </p>
              <p className="font-display text-lg font-semibold gold-foil-text sm:text-xl">
                {WEDDING_CONFIG.bride.nameEn} &amp; {WEDDING_CONFIG.groom.nameEn}
              </p>
            </div>

            {/* Wax Seal Royal Crest */}
            <div className="relative z-10 my-2 transition-transform duration-500 group-hover:scale-105">
              <RoyalCrest
                size={104}
                variant="seal"
                className={`drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] transition-all duration-500 ${
                  opening ? 'scale-110 opacity-0' : 'opacity-100'
                }`}
              />
            </div>

            {/* Bottom prompt */}
            <div className="relative z-10">
              <p className="font-telugu text-xs text-[#f2da9a]/95">
                తెరవడానికి నొక్కండి
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.2em] text-[#fbf5ea]/85 uppercase">
                Tap to open invitation
              </p>
            </div>
          </div>
        </div>
      </button>

      {/* Subtle audio note below the book */}
      <p className="relative z-10 mt-6 px-4 text-center text-xs text-[#f3dcd6]/75">
        Wedding music plays upon opening
      </p>
    </div>
  );
}
