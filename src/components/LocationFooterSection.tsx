import {useState} from 'react';
import {Check, Copy, ExternalLink, MapPin, Phone} from 'lucide-react';
import {BISHKEK_INFO} from '../data/barbershopData';
import {LANGUAGE_OPTIONS, TRANSLATIONS, type Language} from '../data/translations';

interface LocationFooterSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenBooking: () => void;
}

type EmbedMapType = 'roadmap' | 'satellite';

export function LocationFooterSection({
  language,
  onChangeLanguage,
  onOpenBooking,
}: LocationFooterSectionProps) {
  const [copied, setCopied] = useState(false);
  const [mapType, setMapType] = useState<EmbedMapType>('roadmap');
  const bundle = TRANSLATIONS[language];
  const t = bundle.contacts;
  const nav = bundle.nav;

  const searchQuery = `${BISHKEK_INFO.address}, ${BISHKEK_INFO.city}, Кыргызстан`;

  const embedUrl = `https://maps.google.com/maps?${new URLSearchParams({
    hl: language,
    q: searchQuery,
    t: mapType === 'satellite' ? 'k' : 'm',
    z: '16',
    ie: 'UTF8',
    iwloc: 'B',
    output: 'embed',
  }).toString()}`;

  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    searchQuery
  )}`;

  const handleCopyAddress = async () => {
    const fullAddress = `${t.addressValue}, ${BISHKEK_INFO.city}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer id="contacts" className="bg-[#0B0A09] pt-16 pb-10 lg:pt-24 lg:pb-12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-14 border-b border-[#24201C]">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm text-[#C89B54] mb-2">{t.kicker}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFEA] leading-[1.14]">
                {t.heading}
              </h2>

              <dl className="mt-8 space-y-5 text-sm">
                <div>
                  <dt className="text-xs text-[#8E867B] mb-1">{t.addressLabel}</dt>
                  <dd className="text-base font-medium text-[#F3EFEA]">
                    {t.addressValue}
                  </dd>
                  <dd className="text-xs text-[#A8A095] mt-0.5">
                    {t.landmarkValue}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[#8E867B] mb-1">{t.hoursLabel}</dt>
                  <dd className="text-base font-mono tabular-nums text-[#F3EFEA]">
                    {t.hoursValue}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[#8E867B] mb-1">{t.phoneLabel}</dt>
                  <dd>
                    <a
                      href={BISHKEK_INFO.phoneHref}
                      className="inline-flex items-center gap-2 text-base font-mono tabular-nums text-[#F3EFEA] hover:text-[#C89B54] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#C89B54]" />
                      <span>{BISHKEK_INFO.phoneDisplay}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[#8E867B] mb-1">{t.parkingLabel}</dt>
                  <dd className="text-sm text-[#B8B0A4]">{t.parkingValue}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 text-sm font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.bookBtn}
              </button>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#E6DFD5] bg-[#161412] border border-[#2B2621] hover:border-[#C89B54]/70 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#C89B54]" />
                    <span>{t.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#A8A095]" />
                    <span>{t.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[380px] rounded-xl border border-[#26221E] bg-[#12100E] p-4 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#221E1A]">
                <div className="flex items-center gap-2 text-sm font-medium text-[#E6DFD5]">
                  <MapPin className="w-4 h-4 text-[#C89B54] shrink-0" />
                  <span>
                    {t.mapHeaderPrefix} · {t.addressValue}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1 p-1 bg-[#181512] border border-[#2A2520] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setMapType('roadmap')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      mapType === 'roadmap'
                        ? 'bg-[#C89B54] text-[#0D0C0B]'
                        : 'text-[#A8A095] hover:text-[#F3EFEA]'
                    }`}
                  >
                    {t.mapModeRoadmap}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapType('satellite')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      mapType === 'satellite'
                        ? 'bg-[#C89B54] text-[#0D0C0B]'
                        : 'text-[#A8A095] hover:text-[#F3EFEA]'
                    }`}
                  >
                    {t.mapModeSatellite}
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full min-h-[320px] h-[340px] lg:h-[380px] rounded-lg overflow-hidden border border-[#24201C] bg-[#0E0C0B]">
                <iframe
                  title={t.mapIframeTitle}
                  src={embedUrl}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full min-h-[320px] border-0 block"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8E867B]">
                <span>{t.mapFooterNote}</span>
                <a
                  href={externalMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C89B54] hover:text-[#DFB775] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.openExternalMap}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E867B]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-display text-base font-semibold text-[#F3EFEA] tracking-[0.06em]">
              ОРДО
            </span>
            <span>{t.copyright(new Date().getFullYear())}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#services" className="hover:text-[#F3EFEA] transition-colors">
              {nav.services}
            </a>
            <a href="#masters" className="hover:text-[#F3EFEA] transition-colors">
              {nav.masters}
            </a>
            <a href="#atmosphere" className="hover:text-[#F3EFEA] transition-colors">
              {nav.atmosphere}
            </a>
            <div className="flex items-center gap-2 text-[#A8A095]">
              <span>{t.languageLabel}:</span>
              {LANGUAGE_OPTIONS.map((opt, idx) => (
                <span key={opt.id} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  <button
                    type="button"
                    lang={opt.id}
                    onClick={() => onChangeLanguage(opt.id)}
                    className={`cursor-pointer transition-colors ${
                      language === opt.id
                        ? 'text-[#C89B54] font-semibold'
                        : 'hover:text-[#F3EFEA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                </span>
              ))}
            </div>
            <span className="text-[#A8A095]">Instagram: {BISHKEK_INFO.instagram}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
