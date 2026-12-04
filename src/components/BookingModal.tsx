import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {AlertCircle, CheckCircle2, X} from 'lucide-react';
import {
  MASTERS,
  SERVICES,
  TIME_SLOTS,
  type BookingRecord,
} from '../data/barbershopData';
import {TRANSLATIONS, type Language} from '../data/translations';

interface BookingModalProps {
  language: Language;
  isOpen: boolean;
  initialServiceId?: string;
  initialMasterId?: string;
  existingBookings: BookingRecord[];
  onClose: () => void;
  onConfirmBooking: (booking: BookingRecord) => void;
  onOpenMyBookings: () => void;
}

interface DayOption {
  iso: string;
  key: string;
  label: string;
}

function getUpcomingDays(
  todayLabel: string,
  tomorrowLabel: string,
  weekdays: string[],
  months: string[],
  count = 6
): DayOption[] {
  const days: DayOption[] = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const dayNum = d.getDate();
    const monthName = months[d.getMonth()];
    const weekday = weekdays[d.getDay()];

    let prefix = weekday;
    if (i === 0) prefix = todayLabel;
    if (i === 1) prefix = tomorrowLabel;

    days.push({
      iso,
      key: `day${i % 3}`,
      label: `${prefix}, ${dayNum} ${monthName}`,
    });
  }
  return days;
}

function normalizeKgPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 9) {
    return `+996 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)}`;
  }
  if (digits.length === 10 && digits.startsWith('0')) {
    const body = digits.slice(1);
    return `+996 ${body.slice(0, 3)} ${body.slice(3, 6)} ${body.slice(6, 9)}`;
  }
  if (digits.length === 12 && digits.startsWith('996')) {
    const body = digits.slice(3);
    return `+996 ${body.slice(0, 3)} ${body.slice(3, 6)} ${body.slice(6, 9)}`;
  }
  return null;
}

export function BookingModal({
  language,
  isOpen,
  initialServiceId,
  initialMasterId,
  existingBookings,
  onClose,
  onConfirmBooking,
  onOpenMyBookings,
}: BookingModalProps) {
  const bundle = TRANSLATIONS[language];
  const t = bundle.booking;

  const dayOptions = useMemo(
    () =>
      getUpcomingDays(
        t.todayLabel,
        t.tomorrowLabel,
        t.weekdays,
        t.months,
        6
      ),
    [t.todayLabel, t.tomorrowLabel, t.weekdays, t.months]
  );

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || SERVICES[0].id
  );
  const [selectedMasterId, setSelectedMasterId] = useState<string>(
    initialMasterId || 'any'
  );
  const [selectedDateIso, setSelectedDateIso] = useState<string>(dayOptions[0].iso);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('+996 ');
  const [comment, setComment] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedServiceId(initialServiceId || SERVICES[0].id);
      setSelectedMasterId(initialMasterId || 'any');
      setSelectedDateIso(dayOptions[0].iso);
      setSelectedTime('');
      setFormError('');
      setConfirmedRecord(null);
    }
  }, [isOpen, initialServiceId, initialMasterId, dayOptions]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const activeDay = dayOptions.find((d) => d.iso === selectedDateIso) || dayOptions[0];
  const selectedService =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const slotAvailability = useMemo(() => {
    const result: Record<string, {available: boolean; assignedMasterId: string}> = {};

    for (const slot of TIME_SLOTS) {
      if (selectedMasterId === 'any') {
        const freeMaster = MASTERS.find((master) => {
          const isStaticBusy = (master.busySlots[activeDay.key] || []).includes(slot);
          const isUserBooked = existingBookings.some(
            (b) =>
              b.masterId === master.id &&
              b.dateIso === activeDay.iso &&
              b.timeSlot === slot
          );
          return !isStaticBusy && !isUserBooked;
        });
        result[slot] = {
          available: Boolean(freeMaster),
          assignedMasterId: freeMaster ? freeMaster.id : MASTERS[0].id,
        };
      } else {
        const master = MASTERS.find((m) => m.id === selectedMasterId) || MASTERS[0];
        const isStaticBusy = (master.busySlots[activeDay.key] || []).includes(slot);
        const isUserBooked = existingBookings.some(
          (b) =>
            b.masterId === master.id &&
            b.dateIso === activeDay.iso &&
            b.timeSlot === slot
        );
        result[slot] = {
          available: !isStaticBusy && !isUserBooked,
          assignedMasterId: master.id,
        };
      }
    }

    return result;
  }, [activeDay, existingBookings, selectedMasterId]);

  useEffect(() => {
    if (selectedTime && !slotAvailability[selectedTime]?.available) {
      setSelectedTime('');
    }
  }, [selectedDateIso, selectedMasterId, slotAvailability, selectedTime]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!selectedTime) {
      setFormError(t.errors.noTime);
      return;
    }

    const trimmedName = clientName.trim();
    if (trimmedName.length < 2) {
      setFormError(t.errors.shortName);
      return;
    }

    const formattedPhone = normalizeKgPhone(clientPhone);
    if (!formattedPhone) {
      setFormError(t.errors.badPhone);
      return;
    }

    const slotMeta = slotAvailability[selectedTime];
    if (!slotMeta || !slotMeta.available) {
      setFormError(t.errors.slotTaken);
      return;
    }

    const resolvedMaster =
      MASTERS.find((m) => m.id === slotMeta.assignedMasterId) || MASTERS[0];
    const localizedServiceTitle =
      bundle.services.items[selectedService.id]?.title || selectedService.title;
    const localizedMasterName =
      bundle.masters.items[resolvedMaster.id]?.name || resolvedMaster.name;

    const record: BookingRecord = {
      id: `ORDO-${Math.floor(1000 + Math.random() * 9000)}`,
      serviceId: selectedService.id,
      serviceTitle: localizedServiceTitle,
      priceSom: selectedService.priceSom,
      durationMin: selectedService.durationMin,
      masterId: resolvedMaster.id,
      masterName: localizedMasterName,
      dateIso: activeDay.iso,
      dateLabel: activeDay.label,
      timeSlot: selectedTime,
      clientName: trimmedName,
      clientPhone: formattedPhone,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(record);
    setConfirmedRecord(record);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#13110F] border border-[#2C2722] rounded-xl shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#13110F]/95 backdrop-blur-sm border-b border-[#24201C]">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl font-semibold text-[#F3EFEA]"
            >
              {confirmedRecord ? t.titleConfirmed : t.titleNew}
            </h2>
            <p className="text-xs text-[#A8A095] mt-0.5">{t.locationSub}</p>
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

        {confirmedRecord ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-3.5 p-4 rounded-lg bg-[#1A1714] border border-[#2E2922]">
              <CheckCircle2 className="w-5 h-5 text-[#C89B54] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#F3EFEA]">
                  {t.confirmedPrefix} {confirmedRecord.id} {t.confirmedSuffix}
                </p>
                <p className="text-xs text-[#A8A095] mt-1">{t.confirmedHint}</p>
              </div>
            </div>

            <dl className="divide-y divide-[#24201C] border-t border-b border-[#24201C] text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#8E867B]">{t.summaryService}</dt>
                <dd className="font-medium text-[#F3EFEA] text-right">
                  {bundle.services.items[confirmedRecord.serviceId]?.title ||
                    confirmedRecord.serviceTitle}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#8E867B]">{t.summaryMaster}</dt>
                <dd className="font-medium text-[#F3EFEA] text-right">
                  {bundle.masters.items[confirmedRecord.masterId]?.name ||
                    confirmedRecord.masterName}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#8E867B]">{t.summaryDateTime}</dt>
                <dd className="font-mono tabular-nums text-[#F3EFEA] text-right">
                  {dayOptions.find((d) => d.iso === confirmedRecord.dateIso)?.label ||
                    confirmedRecord.dateLabel}{' '}
                  · {confirmedRecord.timeSlot}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#8E867B]">{t.summaryGuest}</dt>
                <dd className="text-[#F3EFEA] text-right">
                  {confirmedRecord.clientName} ·{' '}
                  <span className="font-mono tabular-nums">{confirmedRecord.clientPhone}</span>
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#8E867B]">{t.summaryPrice}</dt>
                <dd className="font-mono font-semibold tabular-nums text-[#C89B54] text-right">
                  {confirmedRecord.priceSom.toLocaleString('ru-RU')} {bundle.currency}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMyBookings();
                }}
                className="px-4 py-2.5 text-sm font-medium text-[#E6DFD5] bg-[#1A1714] border border-[#2F2A24] hover:border-[#C89B54] rounded-md transition-colors cursor-pointer"
              >
                {t.myBookingsBtn}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] rounded-md transition-colors cursor-pointer"
              >
                {t.doneBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-6" noValidate>
            <div>
              <label
                htmlFor="booking-service"
                className="block text-xs font-medium text-[#A8A095] mb-2"
              >
                {t.fieldService}
              </label>
              <select
                id="booking-service"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full px-4 py-3 text-sm text-[#F3EFEA] bg-[#181512] border border-[#2D2822] rounded-lg focus:outline-none focus:border-[#C89B54]"
              >
                {SERVICES.map((service) => {
                  const localizedTitle =
                    bundle.services.items[service.id]?.title || service.title;
                  return (
                    <option key={service.id} value={service.id}>
                      {localizedTitle} — {service.priceSom.toLocaleString('ru-RU')}{' '}
                      {bundle.currency} ({service.durationMin} {bundle.minuteShort})
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#A8A095] mb-2">
                {t.fieldMaster}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMasterId('any')}
                  className={`px-3 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                    selectedMasterId === 'any'
                      ? 'bg-[#C89B54]/15 border-[#C89B54] text-[#F3EFEA]'
                      : 'bg-[#181512] border-[#2A2520] text-[#A8A095] hover:text-[#F3EFEA]'
                  }`}
                >
                  <span className="block font-semibold">{t.fieldMasterAnyTitle}</span>
                  <span className="block text-[11px] opacity-80 mt-0.5">
                    {t.fieldMasterAnySub}
                  </span>
                </button>

                {MASTERS.map((master) => {
                  const active = selectedMasterId === master.id;
                  const localizedMasterName =
                    bundle.masters.items[master.id]?.name || master.name;
                  return (
                    <button
                      key={master.id}
                      type="button"
                      onClick={() => setSelectedMasterId(master.id)}
                      className={`px-3 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C89B54]/15 border-[#C89B54] text-[#F3EFEA]'
                          : 'bg-[#181512] border-[#2A2520] text-[#A8A095] hover:text-[#F3EFEA]'
                      }`}
                    >
                      <span className="block font-semibold truncate">
                        {localizedMasterName.split(' ')[0]}
                      </span>
                      <span className="block text-[11px] opacity-80 truncate mt-0.5">
                        {bundle.masters.experienceLabel(master.experienceYears)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <span className="block text-xs font-medium text-[#A8A095] mb-2">
                  {t.fieldDate}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {dayOptions.map((day) => {
                    const active = selectedDateIso === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        onClick={() => setSelectedDateIso(day.iso)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                          active
                            ? 'bg-[#C89B54] text-[#0D0C0B] border-[#C89B54] font-semibold'
                            : 'bg-[#181512] border-[#2A2520] text-[#D6CFC5] hover:border-[#463D34]'
                        }`}
                      >
                        {day.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#A8A095] mb-2">
                  {t.fieldTime}
                </span>
                <div className="grid grid-cols-4 sm:grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isAvailable = slotAvailability[slot]?.available;
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2 px-2 text-xs font-mono tabular-nums rounded-lg border transition-colors ${
                          !isAvailable
                            ? 'bg-[#110F0E] border-[#201D1A] text-[#57514A] line-through cursor-not-allowed'
                            : active
                            ? 'bg-[#C89B54] text-[#0D0C0B] border-[#C89B54] font-semibold cursor-pointer'
                            : 'bg-[#181512] border-[#2A2520] text-[#E6DFD5] hover:border-[#C89B54]/70 cursor-pointer'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#24201C]">
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-xs font-medium text-[#A8A095] mb-1.5"
                >
                  {t.fieldName}
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={t.fieldNamePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm text-[#F3EFEA] placeholder:text-[#665E55] bg-[#181512] border border-[#2D2822] rounded-lg focus:outline-none focus:border-[#C89B54]"
                />
              </div>

              <div>
                <label
                  htmlFor="client-phone"
                  className="block text-xs font-medium text-[#A8A095] mb-1.5"
                >
                  {t.fieldPhone}
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+996 555 123 456"
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#F3EFEA] placeholder:text-[#665E55] bg-[#181512] border border-[#2D2822] rounded-lg focus:outline-none focus:border-[#C89B54]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="client-comment"
                className="block text-xs font-medium text-[#A8A095] mb-1.5"
              >
                {t.fieldComment}
              </label>
              <input
                id="client-comment"
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.fieldCommentPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm text-[#F3EFEA] placeholder:text-[#665E55] bg-[#181512] border border-[#2D2822] rounded-lg focus:outline-none focus:border-[#C89B54]"
              />
            </div>

            {formError && (
              <div
                role="alert"
                className="flex items-center gap-2.5 px-4 py-3 text-xs text-[#F4B4B4] bg-[#2B1717] border border-[#5B2A2A] rounded-lg"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <div className="pt-3 border-t border-[#24201C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block text-xs text-[#8E867B]">{t.totalPayLabel}</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-[#F3EFEA]">
                  {selectedService.priceSom.toLocaleString('ru-RU')} {bundle.currency}
                </span>
                <span className="text-xs text-[#A8A095] ml-2 font-mono tabular-nums">
                  · {selectedService.durationMin} {bundle.minuteShort}
                </span>
              </div>

              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.confirmBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
