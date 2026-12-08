import {useState} from 'react';
import {CollectionsAndArrivals} from './components/CollectionsAndArrivals';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProductDetailModal} from './components/ProductDetailModal';
import {TailoringAndStory} from './components/TailoringAndStory';
import {VisitGalleryFooter} from './components/VisitGalleryFooter';
import {CollectionCategory, HouseBrand, ProductItem} from './data/catalog';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CollectionCategory | 'All'>('All');
  const [selectedBrand, setSelectedBrand] = useState<HouseBrand | 'All'>('All');
  const [activeProduct, setActiveProduct] = useState<{product: ProductItem; colorwayIndex: number} | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleNavigateCategory = (category: CollectionCategory | 'All', sectionId: string) => {
    setSelectedCategory(category);
    setSelectedBrand('All');
    scrollToSection(sectionId);
  };

  const handleSelectBrandFilter = (brand: HouseBrand) => {
    setSelectedBrand(brand);
    setSelectedCategory('All');
    scrollToSection('arrivals');
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#141414]">
      <Navbar onNavigateCategory={handleNavigateCategory} />

      <main>
        <HeroSection />

        <CollectionsAndArrivals
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          onOpenProduct={(product, colorwayIndex) => setActiveProduct({product, colorwayIndex})}
        />

        <TailoringAndStory onSelectBrandFilter={handleSelectBrandFilter} />

        <VisitGalleryFooter onNavigateSection={scrollToSection} />
      </main>

      <ProductDetailModal
        product={activeProduct?.product ?? null}
        initialColorwayIndex={activeProduct?.colorwayIndex ?? 0}
        onClose={() => setActiveProduct(null)}
        onBookTailoring={() => scrollToSection('tailoring-form')}
      />
    </div>
  );
}
