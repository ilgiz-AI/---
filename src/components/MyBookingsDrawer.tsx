import {useEffect} from 'react';
import {Calendar, Trash2, X} from 'lucide-react';
import type {BookingRecord} from '../data/barbershopData';
import {TRANSLATIONS, type Language} from '../data/translations';

interface MyBookingsDrawerProps {
  language: Language;
  isOpen: boolean;
  bookings: BookingRecord[];
  onClose: () => void;
  onCancelBooking: (bookingId: string) => void;
  onNewBooking: () => void;
}

export function MyBookingsDrawer({
  language,
  isOpen,
  bookings,
  onClose,
  onCancelBooking,
  onNewBooking,
}: MyBookingsDrawerProps) {
  const bundle = TRANSLATIONS[language];
  const t = bundle.drawer;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-bookings-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
      />

      <aside className="relative w-full max-w-md h-full bg-[#13110F] border-l border-[#2A2520] flex flex-col">
        <div className="px-6 py-5 border-b border-[#24201C] flex items-center justify-between gap-4">
          <div>
            <h2
              id="my-bookings-title"
              className="font-display text-2xl font-semibold text-[#F3EFEA]"
            >
              {t.title}
            </h2>
            <p className="text-xs text-[#A8A095] mt-0.5">
              ОРДО · {bundle.contacts.addressValue}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#A8A095] hover:text-[#F3EFEA] hover:bg-[#1E1B18] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {bookings.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Calendar className="w-8 h-8 text-[#C89B54]/70 mb-4" strokeWidth={1.5} />
              <p className="text-base font-medium text-[#F3EFEA]">
                {t.emptyTitle}
              </p>
              <p className="mt-2 text-sm text-[#A8A095] max-w-[30ch]">
                {t.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNewBooking();
                }}
                className="mt-6 px-5 py-2.5 text-sm font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] rounded-md transition-colors cursor-pointer"
              >
                {t.emptyCta}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((item) => {
                const serviceName =
                  bundle.services.items[item.serviceId]?.title || item.serviceTitle;
                const masterName =
                  bundle.masters.items[item.masterId]?.name || item.masterName;

                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#181512] border border-[#2A2520] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs tabular-nums text-[#C89B54]">
                          {item.id}
                        </span>
                        <h3 className="text-sm font-semibold text-[#F3EFEA] mt-0.5">
                          {serviceName}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onCancelBooking(item.id)}
                        aria-label={t.cancelAria(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#D69D9D] hover:text-[#F4B4B4] hover:bg-[#2A1919] rounded-md transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.cancelBtn}</span>
                      </button>
                    </div>

                    <div className="text-xs text-[#B8B0A4] space-y-1 pt-2 border-t border-[#24201C]">
                      <p>
                        {t.masterLabel}: <span className="text-[#F3EFEA]">{masterName}</span>
                      </p>
                      <p>
                        {t.timeLabel}:{' '}
                        <span className="font-mono tabular-nums text-[#F3EFEA]">
                          {item.dateIso} · {item.timeSlot}
                        </span>
                      </p>
                      <p>
                        {t.priceLabel}:{' '}
                        <span className="font-mono tabular-nums text-[#C89B54]">
                          {item.priceSom.toLocaleString('ru-RU')} {bundle.currency}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {bookings.length > 0 && (
          <div className="p-6 border-t border-[#24201C]">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNewBooking();
              }}
              className="w-full py-3 text-sm font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] rounded-md transition-colors cursor-pointer"
            >
              {t.addAnotherBtn}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
