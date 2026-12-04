import {useEffect, useState} from 'react';
import {AtmosphereProofSection} from './components/AtmosphereProofSection';
import {BookingModal} from './components/BookingModal';
import {ConciergeChat} from './components/ConciergeChat';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LocationFooterSection} from './components/LocationFooterSection';
import {MastersSection} from './components/MastersSection';
import {MyBookingsDrawer} from './components/MyBookingsDrawer';
import {ServicesSection} from './components/ServicesSection';
import type {BarberMaster, BarbershopService, BookingRecord} from './data/barbershopData';
import {TRANSLATIONS, type Language} from './data/translations';

const STORAGE_KEY = 'ordo_bishkek_bookings_v1';
const LANG_STORAGE_KEY = 'ordo_lang_v1';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang === 'ru' || savedLang === 'ky' || savedLang === 'en') {
        return savedLang;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'ru';
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>();
  const [preselectedMasterId, setPreselectedMasterId] = useState<string | undefined>();
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = TRANSLATIONS[language].metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [bookings]);

  const openGeneralBooking = () => {
    setPreselectedServiceId(undefined);
    setPreselectedMasterId(undefined);
    setBookingModalOpen(true);
  };

  const handleSelectService = (service: BarbershopService) => {
    setPreselectedServiceId(service.id);
    setPreselectedMasterId(undefined);
    setBookingModalOpen(true);
  };

  const handleSelectMaster = (master: BarberMaster) => {
    setPreselectedServiceId(undefined);
    setPreselectedMasterId(master.id);
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = (newBooking: BookingRecord) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== bookingId));
  };

  return (
    <div className="min-h-screen bg-[#0D0C0B] text-[#F3EFEA] flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header language={language} onOpenBooking={openGeneralBooking} />

      <main className="flex-1">
        <HeroSection
          language={language}
          onChangeLanguage={setLanguage}
          onOpenBooking={openGeneralBooking}
          bookingCount={bookings.length}
          onOpenMyBookings={() => setMyBookingsOpen(true)}
        />

        <ServicesSection
          language={language}
          onSelectService={handleSelectService}
        />

        <MastersSection
          language={language}
          onSelectMaster={handleSelectMaster}
        />

        <AtmosphereProofSection
          language={language}
          onOpenBooking={openGeneralBooking}
        />
      </main>

      <LocationFooterSection
        language={language}
        onChangeLanguage={setLanguage}
        onOpenBooking={openGeneralBooking}
      />

      <BookingModal
        language={language}
        isOpen={bookingModalOpen}
        initialServiceId={preselectedServiceId}
        initialMasterId={preselectedMasterId}
        existingBookings={bookings}
        onClose={() => setBookingModalOpen(false)}
        onConfirmBooking={handleConfirmBooking}
        onOpenMyBookings={() => setMyBookingsOpen(true)}
      />

      <MyBookingsDrawer
        language={language}
        isOpen={myBookingsOpen}
        bookings={bookings}
        onClose={() => setMyBookingsOpen(false)}
        onCancelBooking={handleCancelBooking}
        onNewBooking={openGeneralBooking}
      />

      <ConciergeChat
        language={language}
        onOpenBooking={openGeneralBooking}
      />
    </div>
  );
}
