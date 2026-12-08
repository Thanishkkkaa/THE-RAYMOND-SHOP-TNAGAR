import {ExternalLink, Phone, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {ProductItem, STORE_INFO} from '../data/catalog';
import {EditorialPlate} from './EditorialPlate';

interface ProductDetailModalProps {
  product: ProductItem | null;
  initialColorwayIndex: number;
  onClose: () => void;
  onBookTailoring: () => void;
}

export function ProductDetailModal({
  product,
  initialColorwayIndex,
  onClose,
  onBookTailoring,
}: ProductDetailModalProps) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(initialColorwayIndex);
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    setSelectedColorIndex(initialColorwayIndex);
    if (product && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product, initialColorwayIndex]);

  useEffect(() => {
    if (!product) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.colorways[selectedColorIndex] ?? product.colorways[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-[#141414]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div
        className="bg-[#FFFFFF] w-full max-w-4xl h-full sm:h-auto sm:max-h-[90vh] overflow-y-auto border border-[#E5E2DF] shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Product Visual Plate */}
        <div className="md:col-span-6 bg-[#F5F4F2] aspect-[4/5] md:aspect-auto md:min-h-[520px] relative">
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
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product detail"
            className="md:hidden absolute top-4 right-4 w-10 h-10 bg-[#FFFFFF]/90 text-[#141414] border border-[#E5E2DF] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Right Contiguous Product Details Module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#B71C22]">
                {product.brand} · {product.category}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product detail"
                className="hidden md:inline-flex p-1.5 text-[#555250] hover:text-[#141414] hover:bg-[#F5F4F2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 id="pdp-modal-title" className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#141414]">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3">
              <p className="text-lg font-medium text-[#141414] tabular-nums">
                ₹{product.samplePrice.toLocaleString('en-IN')}
                {product.priceUnit === 'metre' ? ' / metre' : ''}
              </p>
              <span className="text-xs text-[#555250]">Illustrative sample price</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#45423E]">{product.description}</p>

            {/* Sibling Colourway Selector */}
            <div className="mt-6 pt-5 border-t border-[#E5E2DF]">
              <p className="text-xs font-medium text-[#141414] mb-3">
                Colourway: <span className="font-normal text-[#555250]">{activeColor.name}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.colorways.map((color, idx) => {
                  const isSelected = idx === selectedColorIndex;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#B71C22] bg-[#FFFFFF] text-[#B71C22] font-medium'
                          : 'border-[#D8D4D0] text-[#555250] hover:border-[#141414]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-[#141414]/20 shrink-0"
                        style={{backgroundColor: color.hex}}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size / Cut Length Selector */}
            <div className="mt-5">
              <p className="text-xs font-medium text-[#141414] mb-2.5">
                {product.priceUnit === 'metre' ? 'Recommended Cut Length' : 'Standard Sizes'}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 text-xs tabular-nums border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#B71C22] text-[#FFFFFF] border-[#B71C22]'
                          : 'bg-[#FFFFFF] text-[#141414] border-[#D8D4D0] hover:border-[#B71C22]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specifications */}
            <dl className="mt-6 pt-5 border-t border-[#E5E2DF] space-y-2.5 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-[#555250]">Fabric</dt>
                <dd className="text-[#141414] font-medium text-right">{product.fabric}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#555250]">Silhouette</dt>
                <dd className="text-[#141414] font-medium text-right">{product.fit}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#555250]">In-Store Service</dt>
                <dd className="text-[#141414] text-right max-w-[230px]">{product.tailoringNote}</dd>
              </div>
            </dl>
          </div>

          {/* In-Store Actions */}
          <div className="mt-8 pt-5 border-t border-[#E5E2DF] space-y-3">
            <p className="text-[11px] text-[#555250]">
              Available for in-person viewing and fitting at 136 North Usman Road, T. Nagar. Online checkout is not
              enabled on this concept site.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookTailoring();
                }}
                className="flex-1 px-5 py-3 text-xs font-medium bg-[#B71C22] text-[#FFFFFF] hover:bg-[#941419] transition-colors cursor-pointer"
              >
                Request In-Store Fitting
              </button>

              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium border border-[#141414] text-[#141414] hover:border-[#B71C22] hover:text-[#B71C22] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Store</span>
              </a>

              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-medium border border-[#D8D4D0] text-[#141414] hover:border-[#B71C22] hover:text-[#B71C22] transition-colors"
              >
                <span>Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
