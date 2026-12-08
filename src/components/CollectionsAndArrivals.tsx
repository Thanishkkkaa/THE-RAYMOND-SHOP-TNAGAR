import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {
  CollectionCategory,
  FEATURED_COLLECTIONS,
  HouseBrand,
  NEW_ARRIVALS,
  ProductItem,
} from '../data/catalog';
import {EditorialPlate} from './EditorialPlate';

interface CollectionsAndArrivalsProps {
  selectedCategory: CollectionCategory | 'All';
  onSelectCategory: (category: CollectionCategory | 'All') => void;
  selectedBrand: HouseBrand | 'All';
  onSelectBrand: (brand: HouseBrand | 'All') => void;
  onOpenProduct: (product: ProductItem, colorwayIndex: number) => void;
}

const CATEGORIES: Array<CollectionCategory | 'All'> = [
  'All',
  'Formal Shirts',
  'Trousers',
  'Suits & Blazers',
  'Casualwear',
  'Premium Fabrics',
];

const BRANDS: Array<HouseBrand | 'All'> = ['All', 'Raymond', 'Park Avenue', 'ColorPlus', 'Parx'];

export function CollectionsAndArrivals({
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  onOpenProduct,
}: CollectionsAndArrivalsProps) {
  const [activeColorByProduct, setActiveColorByProduct] = useState<Record<string, number>>({});

  const filteredProducts = NEW_ARRIVALS.filter((item) => {
    const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchBrand = selectedBrand === 'All' || item.brand === selectedBrand;
    return matchCategory && matchBrand;
  });

  const handleCollectionCardClick = (category: CollectionCategory) => {
    onSelectCategory(category);
    onSelectBrand('All');
    const el = document.getElementById('arrivals');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      {/* 4. Featured Collections */}
      <section id="collections" className="scroll-mt-24 py-16 sm:py-20 lg:py-24 border-b border-[#E5E2DF] bg-[#FFFFFF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#B71C22] mb-2">Curated Departments</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141414] text-balance">
                Featured Collections
              </h2>
            </div>
            <p className="text-sm text-[#555250] max-w-md leading-relaxed">
              Five sartorial pillars across two floors at North Usman Road—from ready-to-wear shirting to bespoke suiting cut lengths.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {FEATURED_COLLECTIONS.map((collection, idx) => (
              <motion.button
                key={collection.id}
                type="button"
                onClick={() => handleCollectionCardClick(collection.title)}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1]}}
                className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B71C22]"
              >
                <div className="aspect-[3/4] w-full bg-[#F5F4F2] border border-[#E5E2DF] overflow-hidden mb-4">
                  <EditorialPlate
                    plateShape={collection.plateShape}
                    title={collection.title}
                    hex={collection.accentHex}
                    secondaryHex={collection.secondaryHex}
                    weave={collection.weave}
                    photoSrc={collection.photoSrc}
                    photoPosition={collection.photoPosition}
                    triptychPanel={collection.triptychPanel}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#141414] group-hover:text-[#B71C22] transition-colors">
                      {collection.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#555250]">{collection.subtitle}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#555250] group-hover:text-[#B71C22] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. New Arrivals Product Grid */}
      <section id="arrivals" className="scroll-mt-24 py-16 sm:py-20 lg:py-24 border-b border-[#E5E2DF] bg-[#FFFFFF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#B71C22] mb-2">
                New Arrivals · Illustrative Sample Prices
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141414] text-balance">
                Seasonal Edit &amp; Fabrics
              </h2>
            </div>

            <p className="text-xs text-[#555250] max-w-md leading-relaxed">
              Prices shown are editable illustrative samples for this academic showcase. Select any piece for fabric notes and colourways; purchases are made exclusively in-store.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E5E2DF]">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by collection">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#B71C22] text-[#FFFFFF]'
                        : 'bg-[#F5F4F2] text-[#3F3D3B] hover:text-[#B71C22] hover:bg-[#ECEAE7]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by brand">
              {BRANDS.map((brand) => {
                const active = selectedBrand === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => onSelectBrand(brand)}
                    className={`px-3 py-1.5 text-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                      active
                        ? 'border-[#B71C22] text-[#B71C22] font-medium bg-[#FFFFFF]'
                        : 'border-transparent text-[#555250] hover:text-[#B71C22]'
                    }`}
                  >
                    {brand === 'All' ? 'All Labels' : brand}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-[#F8F7F6] border border-[#E5E2DF] px-6">
              <p className="font-display text-2xl text-[#141414]">No pieces match this filter combination</p>
              <p className="mt-2 text-sm text-[#555250]">
                Reset the department or label filter to view all curated pieces.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All');
                  onSelectBrand('All');
                }}
                className="mt-5 px-5 py-2.5 text-xs font-medium bg-[#B71C22] text-[#FFFFFF] hover:bg-[#941419] cursor-pointer"
              >
                Show All Pieces
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {filteredProducts.map((product) => {
                const activeIndex = activeColorByProduct[product.id] ?? 0;
                const activeColor = product.colorways[activeIndex] ?? product.colorways[0];

                return (
                  <article key={product.id} className="group flex flex-col">
                    <div className="relative aspect-[3/4] w-full bg-[#F5F4F2] border border-[#E5E2DF] overflow-hidden mb-4">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product, activeIndex)}
                        aria-label={`Inspect ${product.name}`}
                        className="block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B71C22]"
                      >
                        <EditorialPlate
                          plateShape={product.plateShape}
                          title={`${product.brand} ${product.name} in ${activeColor.name}`}
                          hex={activeColor.hex}
                          secondaryHex={activeColor.secondaryHex}
                          weave={activeColor.weave}
                          photoSrc={activeColor.photoSrc}
                          photoPosition={activeColor.photoPosition}
                          triptychPanel={activeColor.triptychPanel}
                          preferPhoto={Boolean(activeColor.photoSrc)}
                          className="h-full w-full"
                          imgClassName="group-hover:scale-[1.03]"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenProduct(product, activeIndex)}
                        className="absolute bottom-3 right-3 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.03em] bg-[#FFFFFF]/95 text-[#141414] border border-[#E5E2DF] opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 transition-all duration-200 hover:bg-[#B71C22] hover:text-[#FFFFFF] hover:border-[#B71C22] cursor-pointer"
                      >
                        Quick View
                      </button>
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] tracking-[0.06em] uppercase text-[#555250]">
                          {product.brand} · {product.category}
                        </p>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product, activeIndex)}
                          className="mt-1 text-left text-[15px] font-semibold text-[#141414] hover:text-[#B71C22] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <p className="text-[14px] text-[#141414] tabular-nums">
                          ₹{product.samplePrice.toLocaleString('en-IN')}
                          <span className="text-xs text-[#555250]">
                            {product.priceUnit === 'metre' ? ' / m' : ''}
                          </span>
                        </p>

                        {/* Sibling colorway selector */}
                        <div className="flex items-center gap-1.5" role="group" aria-label={`Colourways for ${product.name}`}>
                          {product.colorways.map((color, idx) => {
                            const isSelected = idx === activeIndex;
                            return (
                              <button
                                key={color.name}
                                type="button"
                                onClick={() =>
                                  setActiveColorByProduct((prev) => ({...prev, [product.id]: idx}))
                                }
                                title={color.name}
                                aria-label={`Select ${color.name}`}
                                aria-pressed={isSelected}
                                className={`w-4 h-4 rounded-full cursor-pointer transition-transform duration-150 ${
                                  isSelected
                                    ? 'ring-1 ring-[#B71C22] ring-offset-2 ring-offset-[#FFFFFF] scale-110'
                                    : 'border border-[#141414]/20 hover:scale-110'
                                }`}
                                style={{backgroundColor: color.hex}}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
