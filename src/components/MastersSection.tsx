import {MASTERS, type BarberMaster} from '../data/barbershopData';
import {TRANSLATIONS, type Language} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface MastersSectionProps {
  language: Language;
  onSelectMaster: (master: BarberMaster) => void;
}

export function MastersSection({language, onSelectMaster}: MastersSectionProps) {
  const t = TRANSLATIONS[language].masters;

  return (
    <section id="masters" className="border-b border-[#24201C] py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <p className="text-sm text-[#C89B54] mb-2">{t.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#F3EFEA] leading-[1.12] text-balance">
              {t.heading}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#A8A095] max-w-[44ch] leading-relaxed">
            {t.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {MASTERS.map((master) => {
            const localized = t.items[master.id] || {
              name: master.name,
              role: master.role,
              specialty: master.specialty,
              philosophy: master.philosophy,
              nextAvailableDay: 'today' as const,
              nextAvailableTime: '15:00',
            };
            const dayWord =
              localized.nextAvailableDay === 'tomorrow' ? t.tomorrowWord : t.todayWord;

            return (
              <article
                key={master.id}
                className="flex flex-col bg-[#141210] border border-[#26221E] rounded-xl overflow-hidden"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#1A1714]">
                  <ResilientImage
                    src={master.image}
                    alt={`${localized.name} — ${localized.role}`}
                    fallbackTitle={localized.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F3EFEA]">
                      {localized.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#A8A095]">
                      <span>{localized.role}</span>
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span className="font-mono tabular-nums">
                        {t.experienceLabel(master.experienceYears)}
                      </span>
                    </p>

                    <p className="mt-4 text-sm text-[#D6CFC5] leading-relaxed">
                      «{localized.philosophy}»
                    </p>

                    <p className="mt-3 text-xs text-[#8E867B]">
                      {localized.specialty}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#24201C] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="block text-[11px] text-[#8E867B]">
                        {t.nearestSlotLabel}
                      </span>
                      <span className="font-mono text-xs font-medium tabular-nums text-[#E6DFD5] truncate block mt-0.5">
                        {dayWord}, {localized.nextAvailableTime}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectMaster(master)}
                      className="px-4 py-2.5 text-xs font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EFEA]"
                    >
                      {t.bookBtn}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
