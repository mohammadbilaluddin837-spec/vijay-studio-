import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { GoldDivider } from './RoyalSvgArt';

export function FestivitiesCarousel() {
  const events = WEDDING_CONFIG.events;
  const [active, setActive] = useState(1); // Highlight Sumuhurtham by default
  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);

  const prev = () => setActive((i) => (i - 1 + events.length) % events.length);
  const next = () => setActive((i) => (i + 1) % events.length);

  const onTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (startXRef.current === null || startYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - startXRef.current;
    const dy = e.changedTouches[0].clientY - startYRef.current;
    // Only trigger swipe when gesture is clearly horizontal so vertical scrolling stays smooth
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) next();
      else prev();
    }
    startXRef.current = null;
    startYRef.current = null;
  };

  return (
    <section
      id="festivities"
      className="relative overflow-hidden py-14 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="font-telugu text-sm font-medium text-[#6e1f2f]">
          శుభ కార్యక్రమాల వివరాలు
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-[#4a0f1c] sm:text-4xl">
          Wedding Festivities
        </h2>
        <GoldDivider className="mx-auto mt-1 max-w-xs" />
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#4a0f1c]/75">
          Swipe or tap the arrows to explore every sacred ceremony of Radhika &amp; Srinivasulu’s wedding.
        </p>
      </div>

      {/* Swipeable 3D Jharokha Card Stage */}
      <div
        className="relative mx-auto mt-8 flex min-h-[530px] max-w-5xl items-center justify-center px-4 sm:min-h-[545px]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {events.map((ev, idx) => {
          let offset = idx - active;
          if (offset > events.length / 2) offset -= events.length;
          if (offset < -events.length / 2) offset += events.length;

          const isCenter = offset === 0;
          const isSide = Math.abs(offset) === 1;
          if (Math.abs(offset) > 1) return null;

          const translateX = isCenter ? '0%' : offset < 0 ? '-62%' : '62%';
          const scale = isCenter ? 1 : 0.84;
          const rotateY = isCenter ? 0 : offset < 0 ? 14 : -14;

          return (
            <article
              key={ev.id}
              onClick={() => {
                if (!isCenter) setActive(idx);
              }}
              style={{
                transform: `translate3d(${translateX}, 0, 0) scale(${scale}) perspective(1100px) rotateY(${rotateY}deg)`,
                zIndex: isCenter ? 20 : 10,
                opacity: isCenter ? 1 : isSide ? 0.56 : 0,
              }}
              className={`jharokha-arch absolute w-[294px] overflow-hidden border-2 bg-[#fbf5ea] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[344px] ${
                isCenter
                  ? 'border-[#b8893b] shadow-[0_26px_55px_-16px_rgba(50,8,18,0.42)]'
                  : 'cursor-pointer border-[#b8893b]/45 shadow-md'
              }`}
            >
              {/* Event Tanjore Artwork */}
              <div className="relative h-48 w-full overflow-hidden bg-[#4a0f1c] sm:h-52">
                <img
                  src={ev.image}
                  alt={ev.titleEn}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#320812]/80 via-[#320812]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-3 px-4 text-center">
                  <p className="font-telugu text-lg font-semibold text-[#f8e5b0] drop-shadow">
                    {ev.titleTe}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="paper-grain px-5 pb-6 pt-4 text-center">
                <h3 className="font-display text-xl font-semibold leading-snug text-[#4a0f1c]">
                  {ev.titleEn}
                </h3>

                <div className="mt-2.5 space-y-1 text-xs text-[#6e1f2f] sm:text-sm">
                  <p className="font-semibold">{ev.dayDateEn}</p>
                  <p className="font-telugu text-xs text-[#6e1f2f]/90">{ev.dayDateTe}</p>
                </div>

                <div className="mt-3 flex flex-col items-center gap-1.5 border-y border-[#b8893b]/30 py-3 text-xs text-[#4a0f1c]/85">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#b8893b]" />
                    <span>
                      {ev.timeEn}
                      {ev.lagnamEn ? ` · ${ev.lagnamEn}` : ''}
                    </span>
                  </div>
                  <div className="flex items-start justify-center gap-1.5 text-center">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b8893b]" />
                    <span>{ev.placeEn}</span>
                  </div>
                  <p className="font-telugu text-[11px] text-[#6e1f2f]">
                    {ev.placeTe}
                  </p>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#4a0f1c]/80">
                  {ev.descriptionEn}
                </p>

                {/* Attire & color swatch row */}
                <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#4a0f1c]">
                  <div className="flex items-center -space-x-1" aria-hidden="true">
                    {ev.swatchColors.map((hex) => (
                      <span
                        key={hex}
                        className="h-3.5 w-3.5 rounded-full border border-[#fbf5ea]"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <span className="font-medium text-[#6e1f2f]">{ev.attireEn}</span>
                </div>
              </div>
            </article>
          );
        })}

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous ceremony"
          className="absolute left-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#b8893b]/70 bg-[#fbf5ea]/95 text-[#4a0f1c] shadow-md transition-colors hover:bg-[#4a0f1c] hover:text-[#f8e5b0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b] sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next ceremony"
          className="absolute right-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#b8893b]/70 bg-[#fbf5ea]/95 text-[#4a0f1c] shadow-md transition-colors hover:bg-[#4a0f1c] hover:text-[#f8e5b0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b] sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {events.map((ev, idx) => (
          <button
            key={ev.id}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`View ${ev.titleEn}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === active
                ? 'w-7 bg-[#6e1f2f]'
                : 'w-2.5 bg-[#b8893b]/45 hover:bg-[#b8893b]'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
