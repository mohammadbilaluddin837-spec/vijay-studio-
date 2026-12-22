import { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingAudio } from './audio/classicalAudio';
import { CoupleGallery } from './components/CoupleGallery';
import { FarmanScrollReveal } from './components/FarmanScrollReveal';
import { FestivitiesCarousel } from './components/FestivitiesCarousel';
import { HeroSection } from './components/HeroSection';
import { OpeningBook } from './components/OpeningBook';
import { PetalCanvas, type PetalCanvasHandle } from './components/PetalCanvas';
import {
  BrassDeepam,
  GoldDivider,
  MarigoldToran,
  RoyalCrest,
  TempleProcessionStrip,
} from './components/RoyalSvgArt';
import { VenueAndDarbar } from './components/VenueAndDarbar';
import { WEDDING_CONFIG } from './data/weddingConfig';

export default function App() {
  const [bookOpened, setBookOpened] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [muted, setMuted] = useState(true);
  const petalRef = useRef<PetalCanvasHandle | null>(null);

  const handleBookOpenStart = () => {
    setBookOpened(true);
    weddingAudio.start();
    setMuted(false);
    petalRef.current?.burst(28, 0.42);
  };

  const handleBookOpened = () => {
    setShowOverlay(false);
  };

  const handleToggleMusic = () => {
    const nowMuted = weddingAudio.toggleMute();
    setMuted(nowMuted);
  };

  const handleRevealBurst = () => {
    petalRef.current?.burst(30, 0.45);
  };

  return (
    <div className="paper-grain relative min-h-[100dvh] w-full overflow-x-hidden text-[#4a0f1c]">
      {/* Fixed hanging mango leaf & marigold toran at the top */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30">
        <MarigoldToran />
      </div>

      {/* Gentle marigold, jasmine & gold confetti petal canvas */}
      <PetalCanvas ref={petalRef} />

      {/* Compact single floating music control button (44x44 touch target) */}
      <button
        type="button"
        onClick={handleToggleMusic}
        aria-label={muted ? 'Play wedding song' : 'Mute wedding song'}
        title={muted ? 'Play music' : 'Mute music'}
        className="fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#d4af6a] bg-[#4a0f1c]/92 text-[#f8e5b0] shadow-[0_10px_28px_-6px_rgba(50,8,18,0.6)] backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2da9a] pb-safe sm:bottom-6 sm:right-6"
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>

      {/* 3D Wine-Velvet Opening Invitation Book */}
      {showOverlay && (
        <OpeningBook onOpenStart={handleBookOpenStart} onOpened={handleBookOpened} />
      )}

      {/* Main Invitation Flow */}
      <main className="relative z-10">
        <HeroSection ready={bookOpened} />

        <TempleProcessionStrip />

        <FarmanScrollReveal onRevealBurst={handleRevealBurst} />

        <GoldDivider className="mx-auto max-w-2xl" />

        <FestivitiesCarousel />

        <CoupleGallery />

        <VenueAndDarbar />

        {/* Closing Thank You & Glowing Brass Deepams */}
        <footer className="velvet-maroon relative mt-12 overflow-hidden border-t-2 border-[#d4af6a]/70 px-4 pb-6 pt-14 text-center">
          <div className="mx-auto flex max-w-xl flex-col items-center">
            {/* Couple portrait thumbnail echoing the reference video's thank-you card */}
            <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#d4af6a] bg-[#320812] shadow-lg sm:h-28 sm:w-28">
              <img
                src={WEDDING_CONFIG.photos[0].src}
                alt={`${WEDDING_CONFIG.bride.nameEn} and ${WEDDING_CONFIG.groom.nameEn}`}
                referrerPolicy="no-referrer"
                className="temple-frame-photo h-full w-full object-cover"
                style={{ objectPosition: WEDDING_CONFIG.photos[0].objectPosition }}
              />
            </div>

            <div className="mt-5">
              <RoyalCrest size={88} variant="gold" />
            </div>

            <p className="mt-4 font-telugu text-xl font-semibold text-[#f8e5b0] sm:text-2xl">
              మీ రాకకై ఆతృతగా ఎదురుచూస్తున్నాము
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#fbf5ea] sm:text-3xl">
              We can’t wait to celebrate with you
            </h2>

            <p className="mt-3 max-w-md font-telugu text-sm leading-relaxed text-[#f2da9a]/90">
              {WEDDING_CONFIG.inviteLines.warmTe}
            </p>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-[#f3dcd6]/80">
              {WEDDING_CONFIG.inviteLines.warmEn}
            </p>

            <GoldDivider tone="dark" className="my-5 w-full max-w-xs" />

            <p className="text-xs tracking-[0.16em] text-[#f2da9a] uppercase">
              With Love · ప్రేమతో
            </p>
            <p className="mt-1 font-display text-lg font-medium text-[#fbf5ea]">
              {WEDDING_CONFIG.hosts.closingFamiliesEn}
            </p>
            <p className="mt-0.5 font-telugu text-sm text-[#f8e5b0]/90">
              {WEDDING_CONFIG.hosts.closingFamiliesTe}
            </p>
          </div>

          {/* Row of glowing South Indian brass deepams along the bottom */}
          <div className="mt-10 flex items-end justify-center gap-3 pb-safe sm:gap-6">
            {[0, 0.35, 0.7, 1.05, 1.4].map((delay, idx) => (
              <BrassDeepam
                key={delay}
                size={idx === 2 ? 46 : 36}
                delay={delay}
                className={idx === 0 || idx === 4 ? 'hidden sm:block' : ''}
              />
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
