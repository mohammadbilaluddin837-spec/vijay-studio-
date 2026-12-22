import { useEffect, useRef, useState } from 'react';
import { Calendar, Download, Hand } from 'lucide-react';
import {
  downloadWeddingIcs,
  getGoogleCalendarUrl,
  WEDDING_CONFIG,
} from '../data/weddingConfig';
import { CornerLotus, GoldDivider, RoyalCrest } from './RoyalSvgArt';

interface FarmanScrollRevealProps {
  onRevealBurst: () => void;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeParts(): TimeParts {
  const target = new Date(WEDDING_CONFIG.sumuhurtham.isoTarget).getTime();
  const now = Date.now();
  const diff = target - now;
  const isPast = diff < 0;
  const abs = Math.abs(diff);

  const days = Math.floor(abs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((abs / (1000 * 60)) % 60);
  const seconds = Math.floor((abs / 1000) % 60);

  return { days, hours, minutes, seconds, isPast };
}

export function FarmanScrollReveal({ onRevealBurst }: FarmanScrollRevealProps) {
  const [revealed, setRevealed] = useState(false);
  const [pullY, setPullY] = useState(0);
  const dragStartRef = useRef<number | null>(null);
  const [time, setTime] = useState<TimeParts>(() => getTimeParts());

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) setTime(getTimeParts());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    setPullY(0);
    onRevealBurst();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (revealed) return;
    dragStartRef.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartRef.current === null || revealed) return;
    const delta = Math.max(0, Math.min(72, e.clientY - dragStartRef.current));
    setPullY(delta);
    if (delta >= 42) {
      dragStartRef.current = null;
      triggerReveal();
    }
  };

  const onPointerUp = () => {
    if (dragStartRef.current !== null && !revealed) {
      // Single tap also unrolls the royal scroll effortlessly
      triggerReveal();
    }
    dragStartRef.current = null;
    setPullY(0);
  };

  return (
    <section
      id="save-the-date"
      className="relative mx-auto max-w-4xl px-4 py-14 sm:px-8 sm:py-20"
    >
      <div className="text-center">
        <p className="font-telugu text-sm font-medium text-[#6e1f2f]">
          శుభ ముహూర్త పత్రిక · తేదీని భద్రపరుచుకోండి
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-[#4a0f1c] sm:text-4xl">
          Save the Date
        </h2>
        <GoldDivider className="mx-auto mt-1 max-w-xs" />
      </div>

      {/* Royal Farman / Suvarna Patram Scroll */}
      <div className="relative mx-auto mt-8 max-w-md">
        {/* Top golden rod */}
        <div className="relative z-20 mx-auto flex h-6 w-full items-center justify-between">
          <div className="h-6 w-6 rounded-full border border-[#7a5114] bg-gradient-to-br from-[#f8e5b0] via-[#d4af6a] to-[#8c5d19] shadow" />
          <div className="gold-foil-bar h-3 flex-1 border-y border-[#7a5114]/50 shadow-md" />
          <div className="h-6 w-6 rounded-full border border-[#7a5114] bg-gradient-to-br from-[#f8e5b0] via-[#d4af6a] to-[#8c5d19] shadow" />
        </div>

        {/* Unrolling Parchment Body */}
        <div
          className="relative -mt-1.5 overflow-hidden border-x-2 border-[#b8893b]/70 bg-gradient-to-b from-[#f6e8cc] via-[#fbf5ea] to-[#f4e3c3] shadow-[0_22px_50px_-16px_rgba(50,8,18,0.38)] transition-[max-height,opacity] duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            maxHeight: revealed ? '520px' : `${96 + pullY}px`,
          }}
        >
          <CornerLotus className="absolute left-0 top-0 h-16 w-16 opacity-60" />
          <CornerLotus flip className="absolute right-0 top-0 h-16 w-16 opacity-60" />

          <div
            className={`px-6 pb-8 pt-7 text-center transition-all duration-700 ${
              revealed ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-35'
            }`}
          >
            <div className="mx-auto mb-3 h-14 w-14 overflow-hidden rounded-full border-2 border-[#b8893b] shadow-sm">
              <img
                src={WEDDING_CONFIG.artwork.ganeshaEmblem}
                alt="Lord Sri Maha Ganapathi"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-125 object-cover"
              />
            </div>

            <p className="font-telugu text-2xl font-bold text-[#6e1f2f] sm:text-3xl">
              {WEDDING_CONFIG.auspicious.shubhaVivahamTe}
            </p>
            <p className="font-display text-sm italic text-[#b8893b]">
              {WEDDING_CONFIG.auspicious.shubhaVivahamEn}
            </p>

            <GoldDivider className="mx-auto my-2 max-w-[200px]" />

            <p className="font-display text-2xl font-semibold text-[#4a0f1c]">
              {WEDDING_CONFIG.sumuhurtham.dayDateEn}
            </p>
            <p className="mt-1 font-telugu text-base font-medium text-[#6e1f2f]">
              {WEDDING_CONFIG.sumuhurtham.dayDateTe}
            </p>

            <div className="mt-3 space-y-1 text-sm text-[#4a0f1c]">
              <p className="font-semibold">
                {WEDDING_CONFIG.sumuhurtham.timeEn} · {WEDDING_CONFIG.sumuhurtham.lagnamEn}
              </p>
              <p className="font-telugu text-xs text-[#6e1f2f]">
                {WEDDING_CONFIG.sumuhurtham.timeTe} · {WEDDING_CONFIG.sumuhurtham.lagnamTe}
              </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#4a0f1c]/80">
              {WEDDING_CONFIG.venue.addressEn}
            </p>
            <p className="mt-1 font-telugu text-xs text-[#6e1f2f]/85">
              {WEDDING_CONFIG.venue.addressTe}
            </p>

            <div className="mt-4 flex justify-center">
              <RoyalCrest size={62} variant="seal" />
            </div>
          </div>

          {/* Folded silk veil hint while still rolled */}
          {!revealed && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#6e1f2f]/95 via-[#521220]/96 to-[#4a0f1c]/98 px-4 text-center">
              <p className="font-telugu text-sm font-medium text-[#f2da9a]">
                శుభ ముహూర్త పత్రికను తెరవడానికి లాగండి లేదా నొక్కండి
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.14em] text-[#fbf5ea]/80">
                Pull tassel down or tap to reveal
              </p>
            </div>
          )}
        </div>

        {/* Bottom rolled golden cylinder & interactive pull tassel */}
        <div className="relative z-20 -mt-1.5 flex items-center justify-between">
          <div className="h-6 w-6 rounded-full border border-[#7a5114] bg-gradient-to-br from-[#f8e5b0] via-[#d4af6a] to-[#8c5d19] shadow" />
          <div className="gold-foil-bar h-3.5 flex-1 border-y border-[#7a5114]/60 shadow-lg" />
          <div className="h-6 w-6 rounded-full border border-[#7a5114] bg-gradient-to-br from-[#f8e5b0] via-[#d4af6a] to-[#8c5d19] shadow" />
        </div>

        {/* Interactive hanging silk tassel button */}
        {!revealed && (
          <div className="relative z-30 flex flex-col items-center">
            <button
              type="button"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              aria-label="Pull or tap tassel to unroll the wedding date scroll"
              style={{ transform: `translateY(${pullY * 0.45}px)` }}
              className="group flex min-h-[48px] min-w-[48px] cursor-grab flex-col items-center active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b] rounded-full"
            >
              <div className="h-6 w-[3px] bg-gradient-to-b from-[#d4af6a] to-[#8c1d32]" />
              <div className="h-5 w-5 rounded-full border-2 border-[#f2da9a] bg-[#6e1f2f] shadow-md transition-transform group-hover:scale-110" />
              <div className="-mt-0.5 flex gap-0.5">
                <span className="h-8 w-1 rounded-b-full bg-[#8c1d32]" />
                <span className="h-10 w-1 rounded-b-full bg-[#b8893b]" />
                <span className="h-11 w-1 rounded-b-full bg-[#6e1f2f]" />
                <span className="h-10 w-1 rounded-b-full bg-[#b8893b]" />
                <span className="h-8 w-1 rounded-b-full bg-[#8c1d32]" />
              </div>
              <div className="animate-pull-cue mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#b8893b]/45 bg-[#fbf5ea]/95 px-3 py-1 text-[11px] font-medium text-[#6e1f2f] shadow-sm">
                <Hand className="h-3.5 w-3.5 text-[#b8893b]" />
                <span>Pull / Tap to Reveal</span>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Live Countdown / Happily Married Timer + Vintage Brass Gramophone Motif */}
      <div className="velvet-maroon relative mx-auto mt-12 max-w-xl overflow-hidden rounded-3xl border border-[#d4af6a]/65 px-5 py-7 text-center shadow-[0_24px_56px_-18px_rgba(50,8,18,0.55)] sm:px-8 sm:py-9">
        {/* Decorative SVG Brass Gramophone Icon */}
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af6a]/55 bg-[#d4af6a]/12">
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect x="4" y="19" width="20" height="5" rx="1.5" stroke="#f2da9a" strokeWidth="1.5" fill="#d4af6a" fillOpacity="0.22" />
            <circle cx="10" cy="18" r="2.2" fill="#f2da9a" />
            <path d="M12 18 L12 11 C12 8, 17 7, 22 4 L23 13 C18 11, 14 11, 12 12" stroke="#f2da9a" strokeWidth="1.4" fill="#d4af6a" fillOpacity="0.2" strokeLinejoin="round" />
          </svg>
        </div>

        <p className="font-telugu text-sm text-[#f2da9a]">
          {time.isPast
            ? 'శుభ వివాహం జరిగి గడిచిన కాలం'
            : 'సుముహూర్తానికి మిగిలిన సమయం'}
        </p>
        <h3 className="mt-0.5 font-display text-2xl font-medium text-[#fbf5ea] sm:text-3xl">
          {time.isPast ? 'Happily Married Since' : 'Counting Down to Forever'}
        </h3>
        <p className="mt-1 text-xs text-[#f3dcd6]/80">
          {WEDDING_CONFIG.sumuhurtham.dayDateEn} · {WEDDING_CONFIG.sumuhurtham.timeEn}
        </p>

        {/* Tabular one-line timer */}
        <div className="mt-6 grid grid-cols-4 divide-x divide-[#d4af6a]/30">
          {[
            { value: String(time.days).padStart(2, '0'), en: 'Days', te: 'రోజులు' },
            { value: String(time.hours).padStart(2, '0'), en: 'Hours', te: 'గంటలు' },
            { value: String(time.minutes).padStart(2, '0'), en: 'Mins', te: 'నిమి.' },
            { value: String(time.seconds).padStart(2, '0'), en: 'Secs', te: 'సెక.' },
          ].map((item) => (
            <div key={item.en} className="px-1 sm:px-2">
              <div className="gold-foil-text font-display text-2xl font-semibold tabular-nums sm:text-4xl">
                {item.value}
              </div>
              <div className="mt-1 text-[10px] tracking-[0.14em] text-[#fbf5ea]/80 uppercase sm:text-xs">
                {item.en}
              </div>
              <div className="font-telugu text-[10px] text-[#f2da9a]/75">
                {item.te}
              </div>
            </div>
          ))}
        </div>

        {/* Add to Calendar Actions */}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={downloadWeddingIcs}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#f2da9a]/70 bg-gradient-to-r from-[#d4af6a] via-[#edd18a] to-[#b8893b] px-5 py-2.5 text-sm font-semibold text-[#320812] shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto whitespace-nowrap"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>Add to Calendar (.ics)</span>
          </button>
          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#d4af6a]/60 bg-[#320812]/60 px-5 py-2.5 text-sm font-medium text-[#f8e5b0] transition-colors hover:bg-[#6e1f2f] sm:w-auto whitespace-nowrap"
          >
            <Calendar className="h-4 w-4 shrink-0" />
            <span>Google Calendar</span>
          </a>
        </div>
      </div>
    </section>
  );
}
