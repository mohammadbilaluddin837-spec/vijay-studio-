import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WEDDING_CONFIG, type CouplePhoto } from '../data/weddingConfig';
import { GoldDivider } from './RoyalSvgArt';

export function CoupleGallery() {
  const photos = WEDDING_CONFIG.photos;
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<CouplePhoto | null>(null);
  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);

  const prev = () => setActive((i) => (i - 1 + photos.length) % photos.length);
  const next = () => setActive((i) => (i + 1) % photos.length);

  const onTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (startXRef.current === null || startYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - startXRef.current;
    const dy = e.changedTouches[0].clientY - startYRef.current;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) next();
      else prev();
    }
    startXRef.current = null;
    startYRef.current = null;
  };

  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-gradient-to-b from-transparent via-[#f3e6cf]/65 to-transparent px-4 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-telugu text-sm font-medium text-[#6e1f2f]">
          వధూవరుల చిత్ర మాలిక
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-[#4a0f1c] sm:text-4xl">
          Bride &amp; Groom
        </h2>
        <GoldDivider className="mx-auto mt-1 max-w-xs" />
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#4a0f1c]/75">
          Tap any royal portrait frame to view in full size.
        </p>
      </div>

      {/* Desktop balanced 3-portrait gallery */}
      <div className="mx-auto mt-10 hidden max-w-5xl grid-cols-3 gap-7 lg:grid">
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightbox(photo)}
            className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b] rounded-3xl p-2"
          >
            <div className="jharokha-arch relative w-full overflow-hidden border-2 border-[#b8893b]/75 bg-[#4a0f1c] p-1.5 shadow-[0_22px_45px_-16px_rgba(50,8,18,0.4)] transition-transform duration-500 group-hover:-translate-y-1.5">
              <div className="jharokha-arch relative aspect-[3/4] w-full overflow-hidden border border-[#f2da9a]/50">
                <img
                  src={photo.src}
                  alt={photo.titleEn}
                  referrerPolicy="no-referrer"
                  className="temple-frame-photo h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: photo.objectPosition }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 35%, transparent 50%, rgba(74,15,28,0.38) 100%), linear-gradient(to top, rgba(74,15,28,0.48) 0%, transparent 28%)',
                  }}
                />
              </div>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-[#4a0f1c]">
              {photo.titleEn}
            </h3>
            <p className="font-telugu text-sm font-medium text-[#6e1f2f]">
              {photo.titleTe}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4a0f1c]/75">
              {photo.captionEn}
            </p>
            <p className="mt-1 font-telugu text-[11px] leading-relaxed text-[#6e1f2f]/80">
              {photo.captionTe}
            </p>
          </button>
        ))}
      </div>

      {/* Mobile & Tablet Swipeable 3D Portrait Carousel */}
      <div
        className="relative mx-auto mt-8 flex min-h-[430px] max-w-md items-center justify-center lg:hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {photos.map((photo, idx) => {
          let offset = idx - active;
          if (offset > photos.length / 2) offset -= photos.length;
          if (offset < -photos.length / 2) offset += photos.length;
          const isCenter = offset === 0;
          const translateX = isCenter ? '0%' : offset < 0 ? '-58%' : '58%';
          const scale = isCenter ? 1 : 0.8;

          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => (isCenter ? setLightbox(photo) : setActive(idx))}
              style={{
                transform: `translate3d(${translateX}, 0, 0) scale(${scale})`,
                zIndex: isCenter ? 20 : 10,
                opacity: isCenter ? 1 : 0.48,
              }}
              className="absolute flex w-[256px] flex-col items-center text-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[290px]"
            >
              <div className="jharokha-arch w-full overflow-hidden border-2 border-[#b8893b] bg-[#4a0f1c] p-1.5 shadow-[0_24px_48px_-14px_rgba(50,8,18,0.45)]">
                <div className="jharokha-arch relative aspect-[3/4] w-full overflow-hidden border border-[#f2da9a]/55">
                  <img
                    src={photo.src}
                    alt={photo.titleEn}
                    referrerPolicy="no-referrer"
                    className="temple-frame-photo h-full w-full object-cover"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 35%, transparent 50%, rgba(74,15,28,0.4) 100%), linear-gradient(to top, rgba(74,15,28,0.5) 0%, transparent 28%)',
                    }}
                  />
                </div>
              </div>
              {isCenter && (
                <div className="mt-4 px-2">
                  <h3 className="font-display text-lg font-semibold text-[#4a0f1c]">
                    {photo.titleEn}
                  </h3>
                  <p className="font-telugu text-sm font-medium text-[#6e1f2f]">
                    {photo.titleTe}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4a0f1c]/75">
                    {photo.captionEn}
                  </p>
                </div>
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={prev}
          aria-label="Previous portrait"
          className="absolute left-0 top-[38%] z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#b8893b]/70 bg-[#fbf5ea]/95 text-[#4a0f1c] shadow-md hover:bg-[#4a0f1c] hover:text-[#f8e5b0]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next portrait"
          className="absolute right-0 top-[38%] z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#b8893b]/70 bg-[#fbf5ea]/95 text-[#4a0f1c] shadow-md hover:bg-[#4a0f1c] hover:text-[#f8e5b0]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Dots (Mobile) */}
      <div className="mt-4 flex items-center justify-center gap-2 lg:hidden">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`View ${photo.titleEn}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === active ? 'w-7 bg-[#6e1f2f]' : 'w-2.5 bg-[#b8893b]/45'
            }`}
          />
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.titleEn}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e0409]/92 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-md flex-col items-center overflow-hidden rounded-3xl border-2 border-[#d4af6a] bg-[#320812] p-3 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close portrait view"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#f2da9a]/60 bg-[#320812]/80 text-[#f8e5b0] hover:bg-[#6e1f2f]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="max-h-[68dvh] w-full overflow-hidden rounded-2xl">
              <img
                src={lightbox.src}
                alt={lightbox.titleEn}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                style={{ objectPosition: lightbox.objectPosition }}
              />
            </div>
            <div className="px-3 pb-2 pt-3">
              <p className="font-display text-lg font-semibold text-[#f8e5b0]">
                {lightbox.titleEn}
              </p>
              <p className="font-telugu text-sm text-[#d4af6a]">{lightbox.titleTe}</p>
              <p className="mt-1 font-telugu text-xs text-[#fbf5ea]/80">
                {lightbox.captionTe}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
