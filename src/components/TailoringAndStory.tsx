import {ArrowRight, CheckCircle2} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {FEATURED_BRANDS, HouseBrand, LOCAL_ASSETS} from '../data/catalog';
import {EditorialPlate} from './EditorialPlate';

interface TailoringAndStoryProps {
  onSelectBrandFilter: (brand: HouseBrand) => void;
}

interface EnquirySubmission {
  name: string;
  phone: string;
  date: string;
  service: string;
}

const TAILORING_STEPS = [
  {
    index: '01.',
    title: 'Cloth & Weave Consultation',
    description:
      'Review Super 100s to 150s Australian merino wool bolts, linen-cotton blends, and Egyptian cotton shirtings across our wall library.',
  },
  {
    index: '02.',
    title: 'Personalised Measurements',
    description:
      'Master tailors record posture, shoulder slope, sleeve pitch, and trouser drape preferences in an unhurried one-on-one session.',
  },
  {
    index: '03.',
    title: 'Basted Fitting & Final Press',
    description:
      'Try your basted garment at our North Usman Road atelier for balance refinements before final hand-finishing and steam pressing.',
  },
];

export function TailoringAndStory({onSelectBrandFilter}: TailoringAndStoryProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [service, setService] = useState('Two-Piece or Three-Piece Suit');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState<EnquirySubmission | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || trimmedPhone.length < 7) {
      setErrorMsg('Please enter your full name and a valid contact telephone number.');
      return;
    }

    setErrorMsg('');
    setSubmitted({
      name: trimmedName,
      phone: trimmedPhone,
      date: date || 'Flexible / Walk-in preference',
      service,
    });
  };

  return (
    <>
      {/* 6. Dedicated Tailoring Section */}
      <section id="tailoring" className="scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#F8F7F6] border-b border-[#E5E2DF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Showroom Tailoring Library Photo */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#B71C22] mb-2">
                  Custom Tailoring &amp; Made-to-Measure
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] font-medium text-[#141414] text-balance">
                  Precision Fit, Cut for Your Proportion
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#45423E] max-w-xl">
                  At our T. Nagar showroom, custom tailoring begins at the marble fabric counter. Whether commissioning a
                  ceremonial bandhgala, a business suit, or tailored everyday trousers, every garment is measured and
                  finished to your exact posture.
                </p>
              </div>

              <div className="aspect-[4/3] w-full bg-[#EFECE8] border border-[#E5E2DF] overflow-hidden">
                <EditorialPlate
                  plateShape="photo-fabrics"
                  title="The Raymond Shop North Usman Road bespoke suiting fabric library and marble consultation counter"
                  photoSrc={LOCAL_ASSETS.fabricLibrary}
                  photoPosition="50% 50%"
                  className="h-full w-full"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                {TAILORING_STEPS.map((step) => (
                  <div key={step.index} className="border-t border-[#DCD8D4] pt-4">
                    <span className="text-xs font-semibold text-[#B71C22] tabular-nums">{step.index}</span>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#141414]">{step.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#555250]">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Tailoring Appointment Enquiry Form */}
            <div
              id="tailoring-form"
              className="scroll-mt-24 lg:col-span-6 bg-[#FFFFFF] border border-[#E5E2DF] p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#B71C22] mb-2">Personal Consultation</p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141414]">
                  Request a Tailoring Appointment
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#555250] leading-relaxed">
                  Share your preferred garment and visit window. Note: This static concept stores your enquiry locally for preview; please call{' '}
                  <a href="tel:+918044939669" className="text-[#B71C22] font-medium underline underline-offset-4 tabular-nums">
                    +91 80 4493 9669
                  </a>{' '}
                  for live store bookings.
                </p>

                {submitted ? (
                  <div className="mt-8 bg-[#F8F7F6] border border-[#E5E2DF] p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#2D5A3C] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-[#141414]">
                          Enquiry Summary Prepared (Demo Preview)
                        </p>
                        <p className="mt-1 text-xs text-[#555250] leading-relaxed">
                          No backend server is connected on this static GitHub Pages showcase. Please contact the North Usman Road store directly to confirm your fitting time.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#E5E2DF] text-xs">
                      <div>
                        <dt className="text-[#555250]">Client Name</dt>
                        <dd className="font-medium text-[#141414] mt-0.5">{submitted.name}</dd>
                      </div>
                      <div>
                        <dt className="text-[#555250]">Telephone</dt>
                        <dd className="font-medium text-[#141414] mt-0.5 tabular-nums">{submitted.phone}</dd>
                      </div>
                      <div>
                        <dt className="text-[#555250]">Garment Service</dt>
                        <dd className="font-medium text-[#141414] mt-0.5">{submitted.service}</dd>
                      </div>
                      <div>
                        <dt className="text-[#555250]">Preferred Date</dt>
                        <dd className="font-medium text-[#141414] mt-0.5 tabular-nums">{submitted.date}</dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setName('');
                        setPhone('');
                        setDate('');
                        setNotes('');
                      }}
                      className="px-4 py-2 text-xs font-medium border border-[#B71C22] text-[#B71C22] hover:bg-[#B71C22] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      Prepare Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    {errorMsg && (
                      <div role="alert" className="p-3 bg-[#B71C22]/10 border border-[#B71C22]/30 text-xs text-[#941419]">
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="tailoring-name" className="block text-xs font-medium text-[#141414] mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="tailoring-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Karthik Subramanian"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D8D4D0] text-[#141414] placeholder:text-[#8E8985] focus:outline-none focus:border-[#B71C22]"
                        />
                      </div>

                      <div>
                        <label htmlFor="tailoring-phone" className="block text-xs font-medium text-[#141414] mb-1.5">
                          Telephone Number
                        </label>
                        <input
                          id="tailoring-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98400 00000"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D8D4D0] text-[#141414] placeholder:text-[#8E8985] tabular-nums focus:outline-none focus:border-[#B71C22]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="tailoring-service" className="block text-xs font-medium text-[#141414] mb-1.5">
                          Tailoring Service
                        </label>
                        <select
                          id="tailoring-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D8D4D0] text-[#141414] focus:outline-none focus:border-[#B71C22]"
                        >
                          <option>Two-Piece or Three-Piece Suit</option>
                          <option>Bespoke Formal Shirts</option>
                          <option>Tailored Pleated / Flat Trousers</option>
                          <option>Ceremonial &amp; Wedding Bandhgala</option>
                          <option>Ready-to-Wear Alterations</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="tailoring-date" className="block text-xs font-medium text-[#141414] mb-1.5">
                          Preferred Visit Date
                        </label>
                        <input
                          id="tailoring-date"
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D8D4D0] text-[#141414] tabular-nums focus:outline-none focus:border-[#B71C22]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="tailoring-notes" className="block text-xs font-medium text-[#141414] mb-1.5">
                        Cloth Preference or Occasion Notes (Optional)
                      </label>
                      <textarea
                        id="tailoring-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Navy Super 120s wool suit for reception evening"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D8D4D0] text-[#141414] placeholder:text-[#8E8985] focus:outline-none focus:border-[#B71C22]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-medium bg-[#B71C22] text-[#FFFFFF] hover:bg-[#941419] transition-colors cursor-pointer"
                    >
                      <span>Submit Tailoring Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-[#E5E2DF] flex flex-wrap items-center justify-between gap-3 text-xs text-[#555250]">
                <span>Store Hours: 10:30 AM – 9:30 PM Daily</span>
                <span>Walk-ins welcomed near Panagal Park</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Editorial Brand Story Section */}
      <section id="about" className="scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E5E2DF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <p className="text-xs font-medium tracking-[0.06em] text-[#B71C22] mb-2">Heritage &amp; Craftsmanship</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] font-medium text-[#141414] text-balance">
                A Century of Loom Craft, Anchored in T. Nagar
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#45423E]">
                <p>
                  Since 1925, Raymond has shaped how Indian gentlemen approach fine cloth—prioritising natural fibre
                  integrity, breathable tropical weaves, and enduring silhouette discipline over fleeting novelty.
                </p>
                <p>
                  On North Usman Road near Panagal Park, the two-level showroom pairs a complete ready-to-wear floor
                  with a quiet bespoke suiting library. Customers return across generations for wedding trousseau suits,
                  crisp workwear wardrobes, and attentive in-house alterations.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5E2DF] grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-medium text-[#B71C22] tabular-nums">1925</p>
                  <p className="mt-1 text-xs text-[#555250]">Textile heritage</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-medium text-[#141414] tabular-nums">4 Labels</p>
                  <p className="mt-1 text-xs text-[#555250]">Curated house brands</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-medium text-[#141414] tabular-nums">7 Days</p>
                  <p className="mt-1 text-xs text-[#555250]">10:30 AM – 9:30 PM</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="aspect-[16/10] w-full bg-[#F5F4F2] border border-[#E5E2DF] overflow-hidden">
                <EditorialPlate
                  plateShape="photo-showroom"
                  title="Interior shirting and trouser gallery inside The Raymond Shop, North Usman Road, T. Nagar"
                  photoSrc={LOCAL_ASSETS.showroomFloor}
                  photoPosition="50% 50%"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Featured Brands Section */}
      <section id="brands" className="scroll-mt-24 py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E5E2DF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#B71C22] mb-2">House Labels Under One Roof</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141414]">Featured Brands</h2>
            </div>
            <p className="text-sm text-[#555250] max-w-md">
              Select a label below to filter the seasonal edit by its signature aesthetic.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_BRANDS.map((brand) => (
              <button
                key={brand.name}
                type="button"
                onClick={() => onSelectBrandFilter(brand.name)}
                className="group text-left bg-[#F8F7F6] hover:bg-[#FFFFFF] border border-[#E5E2DF] hover:border-[#B71C22] p-7 transition-colors duration-200 flex flex-col justify-between min-h-[240px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B71C22]"
              >
                <div>
                  <p className="text-[11px] tracking-[0.05em] text-[#555250]">{brand.origin}</p>
                  <h3 className="mt-2 font-display text-2xl sm:text-[1.75rem] font-medium text-[#141414] group-hover:text-[#B71C22] transition-colors">
                    {brand.name}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#45423E]">{brand.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E2DF] flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#141414]">{brand.signatureLine}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B71C22] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
