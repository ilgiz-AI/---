import {ArrowUpRight, CalendarCheck} from 'lucide-react';
import {BARBERSHOP_IMAGES} from '../data/barbershopData';
import {LANGUAGE_OPTIONS, TRANSLATIONS, type Language} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenBooking: () => void;
  bookingCount: number;
  onOpenMyBookings: () => void;
}

export function HeroSection({
  language,
  onChangeLanguage,
  onOpenBooking,
  bookingCount,
  onOpenMyBookings,
}: HeroSectionProps) {
  const t = TRANSLATIONS[language].hero;

  return (
    <section id="top" className="border-b border-[#24201C]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-6 pb-12 lg:pt-10 lg:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 lg:mb-8 border-b border-[#1E1B17]">
          <p className="text-xs sm:text-sm text-[#A8A095] tracking-wide">
            {t.locationLine}
          </p>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 p-1 bg-[#141210] border border-[#26221E] rounded-lg shrink-0"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  lang={opt.id}
                  aria-pressed={active}
                  onClick={() => onChangeLanguage(opt.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#C89B54] text-[#0D0C0B] font-semibold'
                      : 'text-[#A8A095] hover:text-[#F3EFEA]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <h1
                className="font-display font-semibold text-[#F3EFEA] leading-[1.04] tracking-[-0.015em] text-balance"
                style={{fontSize: 'clamp(2.4rem, 4.1vw, 3.85rem)'}}
              >
                {t.headline}
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[#B8B0A4] max-w-[48ch]">
                {t.description}
              </p>
            </div>

            <div className="mt-8 lg:mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3.5 text-sm font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] active:scale-[0.99] transition-all duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EFEA]"
              >
                {t.primaryCta}
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#E6DFD5] hover:text-[#C89B54] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>{t.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {bookingCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenMyBookings}
                  className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#C89B54] hover:text-[#DFB775] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span className="tabular-nums">{t.myBookingsLabel(bookingCount)}</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[480px] rounded-xl overflow-hidden border border-[#2A2520] bg-[#141210]">
              <ResilientImage
                src={BARBERSHOP_IMAGES.hero}
                alt={t.photoAlt}
                fallbackTitle={t.photoFallback}
                priority
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B]/80 via-[#0D0C0B]/15 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#E6DFD5]">
                <span>{t.photoCaption}</span>
                <span className="font-mono tabular-nums text-[#C89B54]">10:00 — 22:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#24201C] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs text-[#8E867B] mb-1.5">{t.stats.locationLabel}</p>
            <p className="text-sm sm:text-base font-medium text-[#F3EFEA]">
              {t.stats.locationValue}
            </p>
            <p className="text-xs text-[#A8A095] mt-0.5">{t.stats.locationSub}</p>
          </div>

          <div>
            <p className="text-xs text-[#8E867B] mb-1.5">{t.stats.hoursLabel}</p>
            <p className="text-sm sm:text-base font-medium font-mono tabular-nums text-[#F3EFEA]">
              {t.stats.hoursValue}
            </p>
            <p className="text-xs text-[#A8A095] mt-0.5">{t.stats.hoursSub}</p>
          </div>

          <div>
            <p className="text-xs text-[#8E867B] mb-1.5">{t.stats.durationLabel}</p>
            <p className="text-sm sm:text-base font-medium font-mono tabular-nums text-[#F3EFEA]">
              {t.stats.durationValue}
            </p>
            <p className="text-xs text-[#A8A095] mt-0.5">{t.stats.durationSub}</p>
          </div>

          <div>
            <p className="text-xs text-[#8E867B] mb-1.5">{t.stats.ratingLabel}</p>
            <p className="text-sm sm:text-base font-medium font-mono tabular-nums text-[#F3EFEA]">
              {t.stats.ratingValue}
            </p>
            <p className="text-xs text-[#A8A095] mt-0.5 tabular-nums">{t.stats.ratingSub}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
