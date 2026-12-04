import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {TRANSLATIONS, type Language} from '../data/translations';

interface HeaderProps {
  language: Language;
  onOpenBooking: () => void;
}

export function Header({language, onOpenBooking}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;

  const navLinks = [
    {href: '#services', label: t.services},
    {href: '#masters', label: t.masters},
    {href: '#atmosphere', label: t.atmosphere},
    {href: '#contacts', label: t.contacts},
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0D0C0B]/92 backdrop-blur-md border-b border-[#24201C]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-2xl sm:text-[28px] font-semibold tracking-[0.06em] text-[#F3EFEA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54] rounded-sm"
        >
          ОРДО
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A8A095]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F3EFEA] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C89B54]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-5 py-2.5 text-sm font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] active:scale-[0.99] transition-all duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EFEA]"
          >
            {t.book}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F3EFEA] border border-[#2A2520] rounded-md hover:bg-[#171412] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#24201C] bg-[#12100E] px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 px-2 text-base font-medium text-[#D6CFC5] hover:text-[#F3EFEA] border-b border-[#1E1B18] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
