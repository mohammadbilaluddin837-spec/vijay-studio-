import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BrassDeepam, CornerLotus, GoldDivider, IllustratedRouteMap } from './RoyalSvgArt';

export function VenueAndDarbar() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2200);
  };

  return (
    <div className="space-y-14 px-4 py-10 sm:px-8 sm:space-y-20">
      {/* Sacred Deities Blessing Shrine (Telugu Hindu Theme) */}
      <section className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-3xl border-2 border-[#b8893b]/75 bg-[#fbf5ea] shadow-[0_24px_60px_-20px_rgba(50,8,18,0.35)]">
          <div className="relative h-56 w-full overflow-hidden bg-[#320812] sm:h-72 lg:h-80">
            <img
              src={WEDDING_CONFIG.artwork.deitiesBlessing}
              alt="Lord Sri Venkateswara and Goddess Sri Padmavathi blessing"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#320812]/80 via-transparent to-[#320812]/25" />
            <div className="absolute inset-x-0 bottom-4 px-5 text-center">
              <p className="font-telugu text-base font-semibold text-[#f8e5b0] drop-shadow sm:text-xl">
                శ్రీ వేంకటేశ్వర స్వామి &amp; శ్రీ పద్మావతి దేవి ఆశీస్సులతో
              </p>
            </div>
          </div>

          <div className="paper-grain px-6 py-7 text-center sm:px-10">
            <p className="font-telugu text-sm font-medium leading-relaxed text-[#6e1f2f] sm:text-base">
              {WEDDING_CONFIG.auspicious.teShloka}
            </p>
            <p className="mx-auto mt-2 max-w-xl text-xs italic leading-relaxed text-[#4a0f1c]/75 sm:text-sm">
              “{WEDDING_CONFIG.auspicious.teShlokaMeaning}”
            </p>
          </div>
        </div>
      </section>

      {/* Deep Wine-Maroon Hosts & Compliments Darbar Card */}
      <section id="family" className="mx-auto max-w-4xl">
        <div className="velvet-maroon relative overflow-hidden rounded-3xl border-2 border-[#d4af6a]/70 px-6 py-10 text-center shadow-[0_28px_65px_-20px_rgba(50,8,18,0.6)] sm:px-12 sm:py-14">
          <CornerLotus className="absolute left-0 top-0 h-20 w-20 opacity-55 sm:h-24 sm:w-24" />
          <CornerLotus flip className="absolute right-0 top-0 h-20 w-20 opacity-55 sm:h-24 sm:w-24" />

          {/* Swaying Brass Temple Chandelier Motif */}
          <div className="animate-sway mx-auto mb-4 flex justify-center">
            <BrassDeepam size={44} delay={0.4} />
          </div>

          <p className="font-telugu text-sm font-medium text-[#f2da9a]">
            {WEDDING_CONFIG.hosts.headingTe}
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold gold-foil-text sm:text-4xl">
            Hosted With Love
          </h2>
          <GoldDivider tone="dark" className="mx-auto my-2 max-w-xs" />

          <div className="mt-4 space-y-1.5">
            <p className="font-display text-xl font-semibold text-[#fbf5ea] sm:text-2xl">
              {WEDDING_CONFIG.hosts.namesEn}
            </p>
            <p className="font-telugu text-lg font-medium text-[#f8e5b0] sm:text-xl">
              {WEDDING_CONFIG.hosts.namesTe}
            </p>
            <p className="mt-2 text-xs text-[#f3dcd6]/85 sm:text-sm">
              {WEDDING_CONFIG.hosts.addressEn}
            </p>
            <p className="font-telugu text-xs text-[#f2da9a]/85 sm:text-sm">
              {WEDDING_CONFIG.hosts.addressTe}
            </p>
          </div>

          <div className="mx-auto my-7 h-[1px] max-w-md bg-[#d4af6a]/30" />

          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#f2da9a] uppercase">
              {WEDDING_CONFIG.hosts.complimentsHeadingEn} · {WEDDING_CONFIG.hosts.complimentsHeadingTe}
            </p>
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#fbf5ea]/90">
              {WEDDING_CONFIG.hosts.complimentsEn}
            </p>
            <p className="mx-auto max-w-lg font-telugu text-xs leading-relaxed text-[#f8e5b0]/85 sm:text-sm">
              {WEDDING_CONFIG.hosts.complimentsTe}
            </p>
          </div>
        </div>
      </section>

      {/* Location & Illustrated Mahabubnagar Route Map */}
      <section id="venue" className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="font-telugu text-sm font-medium text-[#6e1f2f]">
            కళ్యాణ వేదిక స్థానం &amp; మార్గసూచి
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#4a0f1c] sm:text-4xl">
            Venue &amp; Directions
          </h2>
          <GoldDivider className="mx-auto mt-1 max-w-xs" />
        </div>

        <div className="mt-8">
          <a
            href={WEDDING_CONFIG.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b]"
          >
            <IllustratedRouteMap />
          </a>
        </div>

        {/* Two clean bilingual venue cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Primary Wedding Venue: Groom Residence */}
          <div className="paper-grain flex flex-col justify-between rounded-2xl border border-[#b8893b]/55 p-6 shadow-sm">
            <div>
              <p className="text-xs font-medium tracking-[0.1em] text-[#b8893b] uppercase">
                Sumuhurtham · శుభ వివాహ వేదిక
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#4a0f1c]">
                {WEDDING_CONFIG.venue.nameEn}
              </h3>
              <p className="font-telugu text-base font-medium text-[#6e1f2f]">
                {WEDDING_CONFIG.venue.nameTe}
              </p>
              <div className="mt-3 flex items-start gap-2 text-sm text-[#4a0f1c]/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6e1f2f]" />
                <div>
                  <p>{WEDDING_CONFIG.venue.addressEn}</p>
                  <p className="mt-1 font-telugu text-xs text-[#6e1f2f]">
                    {WEDDING_CONFIG.venue.addressTe}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={WEDDING_CONFIG.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#4a0f1c] px-4 py-2 text-xs font-semibold text-[#f8e5b0] transition-colors hover:bg-[#6e1f2f] whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                <span>Get directions</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('venue', WEDDING_CONFIG.venue.addressEn)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#b8893b]/70 bg-[#fbf5ea] px-4 py-2 text-xs font-semibold text-[#4a0f1c] transition-colors hover:bg-[#f2e2c6] whitespace-nowrap"
              >
                {copiedId === 'venue' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0f5c4a]" />
                    <span className="text-[#0f5c4a]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Prathanam Venue: Bride Residence */}
          <div className="paper-grain flex flex-col justify-between rounded-2xl border border-[#b8893b]/45 p-6 shadow-sm">
            <div>
              <p className="text-xs font-medium tracking-[0.1em] text-[#0f5c4a] uppercase">
                Prathanam · ప్రధానం వేదిక
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#4a0f1c]">
                {WEDDING_CONFIG.prathanam.placeEn}
              </h3>
              <p className="font-telugu text-base font-medium text-[#6e1f2f]">
                {WEDDING_CONFIG.prathanam.placeTe}
              </p>
              <div className="mt-3 flex items-start gap-2 text-sm text-[#4a0f1c]/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0f5c4a]" />
                <div>
                  <p>{WEDDING_CONFIG.prathanam.addressEn}</p>
                  <p className="mt-1 font-telugu text-xs text-[#6e1f2f]">
                    {WEDDING_CONFIG.prathanam.addressTe}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={WEDDING_CONFIG.prathanam.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0f5c4a] px-4 py-2 text-xs font-semibold text-[#fbf5ea] transition-colors hover:bg-[#0c4a3c] whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                <span>Get directions</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('prathanam', WEDDING_CONFIG.prathanam.addressEn)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#b8893b]/70 bg-[#fbf5ea] px-4 py-2 text-xs font-semibold text-[#4a0f1c] transition-colors hover:bg-[#f2e2c6] whitespace-nowrap"
              >
                {copiedId === 'prathanam' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0f5c4a]" />
                    <span className="text-[#0f5c4a]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
