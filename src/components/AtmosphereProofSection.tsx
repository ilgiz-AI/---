import {TRANSLATIONS, type Language} from '../data/translations';

interface AtmosphereProofSectionProps {
  language: Language;
  onOpenBooking: () => void;
}

export function AtmosphereProofSection({
  language,
  onOpenBooking,
}: AtmosphereProofSectionProps) {
  const t = TRANSLATIONS[language].atmosphere;

  return (
    <section id="atmosphere" className="border-b border-[#24201C] py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm text-[#C89B54] mb-2">{t.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFEA] leading-[1.14] text-balance">
              {t.heading}
            </h2>
            <p className="mt-5 text-base text-[#B8B0A4] leading-[1.68]">
              {t.body}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-[#24201C]">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#F3EFEA]">
                  {t.metric1Value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#A8A095] leading-snug">
                  {t.metric1Text}
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#F3EFEA]">
                  {t.metric2Value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#A8A095] leading-snug">
                  {t.metric2Text}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 text-sm font-semibold text-[#F3EFEA] bg-[#1A1714] border border-[#322C25] hover:border-[#C89B54] hover:text-[#C89B54] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54]"
              >
                {t.ctaBtn}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#26221E] border-t border-b border-[#26221E]">
            {t.reviews.map((review) => (
              <figure key={review.author} className="py-6 sm:py-7">
                <blockquote className="text-base sm:text-[17px] text-[#E6DFD5] leading-[1.65]">
                  «{review.quote}»
                </blockquote>
                <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <div className="text-[#F3EFEA] font-medium">
                    <span>{review.author}</span>
                    <span aria-hidden="true" className="mx-2 text-[#6F685F]">·</span>
                    <span className="text-[#A8A095] font-normal">
                      {review.role}, {review.organization}
                    </span>
                  </div>
                  <span className="text-xs text-[#C89B54]">{review.serviceUsed}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
