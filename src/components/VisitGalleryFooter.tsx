import {Clock, ExternalLink, MapPin, Phone, X} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {GALLERY_ITEMS, GalleryItem, LOCAL_ASSETS, STORE_INFO} from '../data/catalog';
import {EditorialPlate} from './EditorialPlate';

interface VisitGalleryFooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export function VisitGalleryFooter({onNavigateSection}: VisitGalleryFooterProps) {
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitted'>('idle');

  useEffect(() => {
    if (!selectedGalleryItem) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedGalleryItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedGalleryItem]);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      return;
    }
    setNewsletterStatus('submitted');
    setNewsletterEmail('');
  };

  return (
    <>
      {/* 9. Store Visit Section */}
      <section id="visit" className="scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#F8F7F6] border-b border-[#E5E2DF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] w-full bg-[#EFECE8] border border-[#E5E2DF] overflow-hidden">
                <EditorialPlate
                  plateShape="photo-storefront"
                  title="The Raymond Shop exterior facade at 136 North Usman Road, T. Nagar, Chennai"
                  photoSrc={LOCAL_ASSETS.storefront}
                  photoPosition="50% 30%"
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#B71C22] mb-2">Chennai Flagship Showroom</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] font-medium text-[#141414] text-balance">
                  Visit The Raymond Shop, North Usman Road
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#45423E] max-w-xl">
                  Located steps from Panagal Park in T. Nagar, our showroom welcomes walk-in visitors and tailoring
                  appointments every day of the week.
                </p>

                <div className="mt-8 border-t border-[#E5E2DF] divide-y divide-[#E5E2DF]">
                  <div className="py-5 flex items-start gap-4">
                    <MapPin className="w-4 h-4 text-[#B71C22] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-[#555250]">Showroom Address</p>
                      <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#141414] leading-relaxed">
                        {STORE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Phone className="w-4 h-4 text-[#B71C22] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-[#555250]">Telephone</p>
                      <a
                        href={STORE_INFO.phoneHref}
                        className="mt-1 inline-block text-sm sm:text-[15px] font-medium text-[#141414] hover:text-[#B71C22] hover:underline underline-offset-4 tabular-nums"
                      >
                        {STORE_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Clock className="w-4 h-4 text-[#B71C22] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-[#555250]">Store Hours</p>
                      <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#141414] tabular-nums">
                        {STORE_INFO.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#B71C22] text-[#FFFFFF] hover:bg-[#941419] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit Store on Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#141414] text-[#141414] hover:border-[#B71C22] hover:text-[#B71C22] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <span>Call {STORE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Instagram-Inspired Fashion Image Gallery */}
      <section id="gallery" className="scroll-mt-24 py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#B71C22] mb-2">Showroom &amp; Textile Journal</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141414]">
                From the T. Nagar Floor
              </h2>
            </div>
            <p className="text-xs text-[#555250]">
              Curated visual notes from North Usman Road · Click any frame to inspect
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedGalleryItem(item)}
                className="group relative aspect-square bg-[#F5F4F2] border border-[#E5E2DF] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B71C22]"
              >
                <EditorialPlate
                  plateShape={item.plateShape}
                  title={item.caption}
                  hex={item.hex}
                  secondaryHex={item.secondaryHex}
                  weave={item.weave}
                  photoSrc={item.photoSrc}
                  photoPosition={item.photoPosition}
                  triptychPanel={item.triptychPanel}
                  preferPhoto={Boolean(item.photoSrc)}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-[#141414]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-4 flex flex-col justify-end">
                  <span className="text-[11px] tracking-[0.06em] text-[#FFFFFF]/85">{item.tag}</span>
                  <p className="mt-1 text-xs text-[#FFFFFF] leading-snug line-clamp-2">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {selectedGalleryItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141414]/65 backdrop-blur-xs"
          onClick={() => setSelectedGalleryItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedGalleryItem.tag}
        >
          <div
            className="bg-[#FFFFFF] max-w-xl w-full overflow-hidden border border-[#E5E2DF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E2DF]">
              <span className="text-xs font-medium tracking-[0.06em] text-[#B71C22]">{selectedGalleryItem.tag}</span>
              <button
                type="button"
                onClick={() => setSelectedGalleryItem(null)}
                aria-label="Close gallery preview"
                className="p-1.5 text-[#141414] hover:bg-[#F5F4F2] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[4/3] w-full bg-[#F5F4F2]">
              <EditorialPlate
                plateShape={selectedGalleryItem.plateShape}
                title={selectedGalleryItem.caption}
                hex={selectedGalleryItem.hex}
                secondaryHex={selectedGalleryItem.secondaryHex}
                weave={selectedGalleryItem.weave}
                photoSrc={selectedGalleryItem.photoSrc}
                photoPosition={selectedGalleryItem.photoPosition}
                triptychPanel={selectedGalleryItem.triptychPanel}
                preferPhoto={Boolean(selectedGalleryItem.photoSrc)}
                className="h-full w-full"
              />
            </div>
            <div className="p-5">
              <p className="text-sm text-[#141414] leading-relaxed">{selectedGalleryItem.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* 11. Raymond Red & White Footer */}
      <footer className="bg-[#9E161C] text-[#FFFFFF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/25">
            {/* Column 1: Wordmark & Academic Notice */}
            <div className="lg:col-span-4 space-y-4">
              <span className="inline-block px-3.5 py-1.5 bg-[#FFFFFF] text-[#B71C22] font-display text-lg sm:text-xl tracking-[0.14em] font-semibold whitespace-nowrap">
                {STORE_INFO.brandName}
              </span>
              <p className="text-xs leading-relaxed text-[#FFFFFF]/90 max-w-sm">
                The Raymond Shop — North Usman Road, T. Nagar, Chennai. Curated menswear, suiting &amp; shirting
                fabrics, ready-to-wear formalwear, and custom tailoring.
              </p>
              <p className="text-[11px] leading-relaxed text-[#FADADD] max-w-sm pt-1">
                Academic Concept Disclaimer: This static site is an academic website concept and is not an official
                Raymond e-commerce platform. Online checkout is intentionally disabled.
              </p>
            </div>

            {/* Column 2: Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium tracking-[0.06em] text-[#FADADD] mb-4">Navigation</h3>
              <ul className="space-y-2.5 text-sm text-[#FFFFFF]">
                {[
                  {label: 'Home', id: 'home'},
                  {label: 'Collections', id: 'collections'},
                  {label: 'Seasonal Edit', id: 'arrivals'},
                  {label: 'Tailoring', id: 'tailoring'},
                  {label: 'Brand Story', id: 'about'},
                  {label: 'Store Visit', id: 'visit'},
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(link.id);
                      }}
                      className="hover:underline underline-offset-4 transition-opacity hover:opacity-85"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact & Links */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-medium tracking-[0.06em] text-[#FADADD] mb-4">Showroom Details</h3>
              <p className="text-xs leading-relaxed text-[#FFFFFF]/95">{STORE_INFO.address}</p>
              <p className="text-xs text-[#FADADD] tabular-nums">{STORE_INFO.hours}</p>
              <div className="pt-1 space-y-1.5 text-xs">
                <div>
                  <a href={STORE_INFO.phoneHref} className="text-[#FFFFFF] hover:underline underline-offset-4 tabular-nums">
                    Tel: {STORE_INFO.phoneDisplay}
                  </a>
                </div>
                <div>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFFFFF]/90 hover:text-[#FFFFFF] underline underline-offset-4"
                  >
                    Google Maps Directions
                  </a>
                </div>
                <div>
                  <a
                    href={STORE_INFO.branchWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFFFFF]/90 hover:text-[#FFFFFF] underline underline-offset-4"
                  >
                    Branch Directory Listing
                  </a>
                </div>
              </div>
            </div>

            {/* Column 4: Newsletter Demo Interface */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-medium tracking-[0.06em] text-[#FADADD] mb-4">Seasonal Journal</h3>
              <p className="text-xs leading-relaxed text-[#FFFFFF]/90 mb-4">
                Receive notes on new seasonal fabrics and tailoring trunk show timings in T. Nagar.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-2.5">
                <div className="flex">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#FFFFFF]/15 border border-[#FFFFFF]/35 text-[#FFFFFF] placeholder:text-[#FADADD] focus:outline-none focus:border-[#FFFFFF]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 text-xs font-semibold bg-[#FFFFFF] text-[#B71C22] hover:bg-[#F5F4F2] transition-colors shrink-0 cursor-pointer"
                  >
                    Join
                  </button>
                </div>

                {newsletterStatus === 'submitted' ? (
                  <p className="text-[11px] leading-relaxed text-[#FFFFFF] bg-[#7D1015] p-2.5">
                    Demo notice: No backend service is connected to this static site. Your email was not transmitted or stored.
                  </p>
                ) : (
                  <p className="text-[11px] text-[#FADADD]">
                    Static preview interface · No backend connected.
                  </p>
                )}
              </form>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FADADD]">
            <p>The Raymond Shop · 136 North Usman Road, T. Nagar, Chennai 600017</p>
            <p>Academic Menswear Concept · Static GitHub Pages Build</p>
          </div>
        </div>
      </footer>
    </>
  );
}
