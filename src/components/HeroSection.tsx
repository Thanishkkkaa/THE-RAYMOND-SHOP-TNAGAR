import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {LOCAL_ASSETS, STORE_INFO} from '../data/catalog';
import {EditorialPlate} from './EditorialPlate';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section id="home" className="scroll-mt-24 bg-[#FFFFFF] border-b border-[#E5E2DF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-8"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#B71C22] mb-5">
                {STORE_INFO.fullTitle} · {STORE_INFO.branch}
              </p>

              <h1 className="font-display text-[clamp(2.5rem,4.6vw,4.35rem)] leading-[1.02] tracking-[0.015em] font-medium text-[#141414] text-balance max-w-xl">
                THE ART OF DRESSING WELL
              </h1>

              <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#45423E] max-w-lg">
                Fine suiting cloths, tailored formalwear, and unhurried bespoke measurements in the heart of T. Nagar.
                Explore Raymond, Park Avenue, ColorPlus, and Parx under one roof.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => scrollToSection('collections')}
                  className="inline-flex items-center gap-3 px-7 py-3.5 text-sm font-medium tracking-[0.02em] bg-[#B71C22] text-[#FFFFFF] hover:bg-[#941419] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B71C22]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('tailoring')}
                  className="text-sm font-medium text-[#141414] underline underline-offset-4 decoration-[#B71C22] hover:text-[#B71C22] transition-colors cursor-pointer py-2 whitespace-nowrap shrink-0"
                >
                  Custom Tailoring Service
                </button>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#E5E2DF] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#555250] tabular-nums">
              <span>Near Panagal Park, Chennai 600017</span>
              <span aria-hidden="true">·</span>
              <span>{STORE_INFO.hours}</span>
              <span aria-hidden="true">·</span>
              <a href={STORE_INFO.phoneHref} className="text-[#B71C22] font-medium hover:underline underline-offset-4">
                {STORE_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Photography (4:5 portrait framing preserves full model & Raymond mark) */}
          <motion.div
            initial={{opacity: 0, scale: 0.985}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[540px] lg:max-w-none aspect-[4/5] lg:aspect-auto lg:h-[620px] bg-[#F5F4F2] overflow-hidden border border-[#E5E2DF]">
              <EditorialPlate
                plateShape="photo-editorial"
                title="Raymond editorial menswear look — pale blue dress shirt and pleated houndstooth tailored trousers"
                photoSrc={LOCAL_ASSETS.editorialModel}
                photoPosition="50% 25%"
                eager
                className="h-full w-full"
                imgClassName="hover:scale-[1.02]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
