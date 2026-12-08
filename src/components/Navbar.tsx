import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CollectionCategory, STORE_INFO} from '../data/catalog';

interface NavbarProps {
  onNavigateCategory: (category: CollectionCategory | 'All', sectionId: string) => void;
}

const NAV_ITEMS: Array<{
  label: string;
  sectionId: string;
  category?: CollectionCategory | 'All';
}> = [
  {label: 'Home', sectionId: 'home'},
  {label: 'Collections', sectionId: 'collections'},
  {label: 'Formalwear', sectionId: 'arrivals', category: 'Formal Shirts'},
  {label: 'Fabrics', sectionId: 'arrivals', category: 'Premium Fabrics'},
  {label: 'Tailoring', sectionId: 'tailoring'},
  {label: 'About', sectionId: 'about'},
  {label: 'Contact', sectionId: 'visit'},
];

export function Navbar({onNavigateCategory}: NavbarProps) {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (sectionId: string, category?: CollectionCategory | 'All') => {
    setMobileMenuOpen(false);
    if (category) {
      onNavigateCategory(category, sectionId);
    } else {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    }
  };

  return (
    <div className="sticky top-0 z-40">
      {showAnnouncement && (
        <div className="bg-[#B71C22] text-[#FFFFFF] px-4 py-1.5 text-center text-[11px] sm:text-xs tracking-[0.04em] relative flex items-center justify-center min-h-[28px]">
          <p className="truncate pr-7">
            North Usman Road, T. Nagar · Open Daily 10:30 AM – 9:30 PM · Suiting, Ready-to-Wear &amp; Tailoring
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#FFFFFF]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E2DF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-14 lg:h-16 flex items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Signature The Raymond Shop Red & White Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="inline-flex items-center px-3 sm:px-3.5 py-1.5 bg-[#B71C22] text-[#FFFFFF] font-display text-sm sm:text-base xl:text-lg font-semibold tracking-[0.14em] whitespace-nowrap shrink-0 hover:bg-[#941419] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B71C22]"
          >
            {STORE_INFO.brandName}
          </a>

          {/* Zone 2: Single-line editorial navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 xl:gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={`#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.sectionId, item.category);
                }}
                className="text-[13px] font-medium tracking-[0.02em] text-[#3F3D3B] hover:text-[#B71C22] transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#B71C22] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B71C22]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + Mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#tailoring-form"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('tailoring-form');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-medium tracking-[0.03em] bg-[#B71C22] text-[#FFFFFF] hover:bg-[#941419] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B71C22]"
            >
              Book Fitting
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#141414] hover:bg-[#F5F4F2] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#141414]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative ml-auto w-full max-w-xs bg-[#FFFFFF] h-full flex flex-col justify-between p-6 border-l border-[#E5E2DF] shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E2DDD4] gap-2">
                <span className="px-3 py-1 bg-[#B71C22] text-[#FFFFFF] font-display text-sm font-semibold tracking-[0.14em] whitespace-nowrap">
                  {STORE_INFO.brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#141414] hover:bg-[#F5F4F2] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6 flex flex-col divide-y divide-[#E5E2DF]">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={`#${item.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.sectionId, item.category);
                    }}
                    className="py-3.5 text-base font-medium text-[#141414] hover:text-[#B71C22] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-6">
                <a
                  href="#tailoring-form"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('tailoring-form');
                  }}
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-[#B71C22] text-[#FFFFFF] hover:bg-[#941419] transition-colors"
                >
                  Book Tailoring Fitting
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E2DF] text-xs text-[#555250] space-y-1.5">
              <p className="font-medium text-[#141414]">{STORE_INFO.branch}</p>
              <p>{STORE_INFO.shortAddress}</p>
              <p className="tabular-nums">{STORE_INFO.hours}</p>
              <a href={STORE_INFO.phoneHref} className="inline-block text-[#B71C22] underline underline-offset-4 pt-1 tabular-nums">
                {STORE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
