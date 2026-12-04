import {useState} from 'react';
import {
  BARBERSHOP_IMAGES,
  SERVICES,
  type BarbershopService,
  type ServiceCategory,
} from '../data/barbershopData';
import {TRANSLATIONS, type Language} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface ServicesSectionProps {
  language: Language;
  onSelectService: (service: BarbershopService) => void;
}

export function ServicesSection({language, onSelectService}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const bundle = TRANSLATIONS[language];
  const t = bundle.services;

  const categoryTabs: {id: ServiceCategory; label: string}[] = [
    {id: 'all', label: t.tabs.all},
    {id: 'haircuts', label: t.tabs.haircuts},
    {id: 'beard', label: t.tabs.beard},
    {id: 'rituals', label: t.tabs.rituals},
  ];

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="border-b border-[#24201C] py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <p className="text-sm text-[#C89B54] mb-2">{t.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#F3EFEA] leading-[1.12] text-balance">
              {t.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.filterAria}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#161412] border border-[#26221E] rounded-lg self-start lg:self-auto"
          >
            {categoryTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#C89B54] text-[#0D0C0B]'
                      : 'text-[#A8A095] hover:text-[#F3EFEA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 border-t border-[#26221E]">
            {filteredServices.map((service) => {
              const localized = t.items[service.id] || {
                title: service.title,
                subtitle: service.subtitle,
                includes: service.includes,
              };
              return (
                <div
                  key={service.id}
                  className="group py-5 sm:py-6 border-b border-[#26221E] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#C89B54] shrink-0">
                        {service.index}.
                      </span>
                      <h3 className="text-lg font-semibold text-[#F3EFEA] leading-snug">
                        {localized.title}
                      </h3>
                    </div>

                    <p className="mt-1.5 text-sm text-[#B8B0A4] leading-relaxed pl-7">
                      {localized.subtitle}
                    </p>

                    <p className="mt-2 text-xs text-[#8E867B] pl-7">
                      <span className="font-mono tabular-nums">
                        {service.durationMin} {bundle.minuteShort}
                      </span>
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span>{localized.includes}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pl-7 sm:pl-0 shrink-0">
                    <div className="text-left sm:text-right">
                      <span className="font-mono text-lg font-medium tabular-nums text-[#F3EFEA]">
                        {service.priceSom.toLocaleString('ru-RU')} {bundle.currency}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="px-4 py-2 text-xs font-semibold text-[#F3EFEA] bg-[#1A1714] border border-[#2F2A24] hover:border-[#C89B54] hover:text-[#C89B54] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54]"
                    >
                      {t.selectBtn}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <div className="rounded-xl overflow-hidden border border-[#26221E] bg-[#141210]">
              <div className="aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={BARBERSHOP_IMAGES.shaveCraft}
                  alt={t.shaveAlt}
                  fallbackTitle={t.shaveFallback}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold text-[#F3EFEA]">
                  {t.standardsTitle}
                </h3>
                <p className="mt-2 text-sm text-[#A8A095] leading-relaxed">
                  {t.standardsBody}
                </p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#26221E] bg-[#141210]">
              <div className="aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={BARBERSHOP_IMAGES.groomingRitual}
                  alt={t.ritualAlt}
                  fallbackTitle={t.ritualFallback}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#F3EFEA]">
                    {t.complimentTitle}
                  </p>
                  <p className="text-xs text-[#8E867B] mt-1">
                    {t.complimentSub}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#C89B54] shrink-0">
                  {t.includedLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
