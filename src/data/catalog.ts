export type CollectionCategory =
  | 'Formal Shirts'
  | 'Trousers'
  | 'Suits & Blazers'
  | 'Casualwear'
  | 'Premium Fabrics';

export type HouseBrand = 'Raymond' | 'Park Avenue' | 'ColorPlus' | 'Parx';

export type TriptychPanel = 'left' | 'center' | 'right';

export type PlateShape =
  | 'photo-editorial'
  | 'photo-showroom'
  | 'photo-fabrics'
  | 'photo-storefront'
  | 'shirt-silhouette'
  | 'trouser-silhouette'
  | 'blazer-silhouette'
  | 'casual-polo'
  | 'fabric-bolt'
  | 'folded-stack';

export interface Colorway {
  name: string;
  hex: string;
  secondaryHex: string;
  weave: 'poplin' | 'twill' | 'herringbone' | 'houndstooth' | 'linen' | 'pique';
  photoSrc?: string;
  photoPosition?: string;
  triptychPanel?: TriptychPanel;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: HouseBrand;
  category: CollectionCategory;
  /** Editable illustrative sample price in INR */
  samplePrice: number;
  priceUnit: 'garment' | 'metre';
  fabric: string;
  fit: string;
  description: string;
  tailoringNote: string;
  sizes: string[];
  plateShape: PlateShape;
  colorways: Colorway[];
}

export interface CollectionMeta {
  id: string;
  title: CollectionCategory;
  subtitle: string;
  anchorId: string;
  plateShape: PlateShape;
  accentHex: string;
  secondaryHex: string;
  weave: Colorway['weave'];
  photoSrc?: string;
  photoPosition?: string;
  triptychPanel?: TriptychPanel;
}

export interface BrandShowcase {
  name: HouseBrand;
  origin: string;
  focus: string;
  description: string;
  signatureLine: string;
}

export interface GalleryItem {
  id: string;
  caption: string;
  tag: string;
  plateShape: PlateShape;
  photoSrc?: string;
  photoPosition?: string;
  triptychPanel?: TriptychPanel;
  hex: string;
  secondaryHex: string;
  weave: Colorway['weave'];
}

const BASE = import.meta.env.BASE_URL;

export const LOCAL_ASSETS = {
  editorialModel: `${BASE}assets/aistudio/image_95fd242f.png`,
  showroomFloor: `${BASE}assets/aistudio/image_aea04a17.png`,
  fabricLibrary: `${BASE}assets/aistudio/image_010c9d6f.png`,
  storefront: `${BASE}assets/aistudio/image_4700bc62.png`,
  casualShowroom: `${BASE}assets/aistudio/image_cdc87a28.png`,
  triptychLookbook: `${BASE}assets/aistudio/image_bb9b1a97.png`,
};

export const STORE_INFO = {
  brandName: 'THE RAYMOND SHOP',
  fullTitle: 'The Raymond Shop',
  branch: 'North Usman Road, T. Nagar',
  address: '136, N Usman Road, near Panagal Park, T. Nagar, Chennai, Tamil Nadu 600017, India',
  shortAddress: '136, N Usman Road, near Panagal Park, T. Nagar, Chennai 600017',
  phoneDisplay: '+91 80 4493 9669',
  phoneHref: 'tel:+918044939669',
  hours: '10:30 AM – 9:30 PM Daily',
  mapsUrl: 'https://www.google.com/maps/place/?q=place_id%3AChIJAQAA1FVmUjoRUEn2Pg4ZHeE',
  branchWebsite: 'https://nusmanroad-t-nagar.myraymond.com/',
};

export const FEATURED_COLLECTIONS: CollectionMeta[] = [
  {
    id: 'formal-shirts',
    title: 'Formal Shirts',
    subtitle: 'Long-staple cotton poplins, fine twills & dress collars',
    anchorId: 'arrivals',
    plateShape: 'photo-showroom',
    photoSrc: LOCAL_ASSETS.showroomFloor,
    photoPosition: '22% 38%',
    accentHex: '#DCE5EF',
    secondaryHex: '#C5D2E0',
    weave: 'poplin',
  },
  {
    id: 'trousers',
    title: 'Trousers',
    subtitle: 'Pleated wool blends, side-tab silhouettes & formal chinos',
    anchorId: 'arrivals',
    plateShape: 'photo-editorial',
    photoSrc: LOCAL_ASSETS.editorialModel,
    photoPosition: '36% 62%',
    accentHex: '#8E8B84',
    secondaryHex: '#6E6B65',
    weave: 'houndstooth',
  },
  {
    id: 'suits-blazers',
    title: 'Suits & Blazers',
    subtitle: 'Structured two-piece suiting & ceremonial jackets',
    anchorId: 'arrivals',
    plateShape: 'blazer-silhouette',
    photoSrc: LOCAL_ASSETS.triptychLookbook,
    triptychPanel: 'left',
    accentHex: '#252B36',
    secondaryHex: '#181C24',
    weave: 'herringbone',
  },
  {
    id: 'casualwear',
    title: 'Casualwear',
    subtitle: 'Breathable linen shirts, knits & relaxed weekend tailoring',
    anchorId: 'arrivals',
    plateShape: 'casual-polo',
    photoSrc: LOCAL_ASSETS.casualShowroom,
    photoPosition: '46% 35%',
    accentHex: '#C8B9A2',
    secondaryHex: '#A6957D',
    weave: 'linen',
  },
  {
    id: 'premium-fabrics',
    title: 'Premium Fabrics',
    subtitle: 'Super 120s merino wool, linen & shirting cut lengths',
    anchorId: 'arrivals',
    plateShape: 'photo-fabrics',
    photoSrc: LOCAL_ASSETS.fabricLibrary,
    photoPosition: '42% 45%',
    accentHex: '#2C3748',
    secondaryHex: '#4F282C',
    weave: 'twill',
  },
];

/**
 * Editable sample catalog for demonstration at The Raymond Shop, T. Nagar.
 * Adjust `samplePrice` values directly below to update displayed illustrative prices.
 */
export const NEW_ARRIVALS: ProductItem[] = [
  {
    id: 'rm-poplin-shirt',
    name: 'Fine Cotton Poplin Dress Shirt',
    brand: 'Raymond',
    category: 'Formal Shirts',
    samplePrice: 3295,
    priceUnit: 'garment',
    fabric: '100% Two-Ply Giza Cotton Poplin',
    fit: 'Contemporary Tailored Fit',
    description:
      'Cut with a balanced semi-spread collar and mother-of-pearl style buttons for crisp all-day wear in warm Chennai weather.',
    tailoringNote: 'Sleeve length & waist dart adjustments available in-store.',
    sizes: ['39', '40', '42', '44'],
    plateShape: 'shirt-silhouette',
    colorways: [
      {
        name: 'Ice Blue',
        hex: '#D6E2EE',
        secondaryHex: '#B6C9DC',
        weave: 'poplin',
        photoSrc: LOCAL_ASSETS.editorialModel,
        photoPosition: '36% 24%',
      },
      {
        name: 'Warm Ivory',
        hex: '#EDEAE2',
        secondaryHex: '#D8D2C5',
        weave: 'poplin',
      },
      {
        name: 'Slate Mist',
        hex: '#9BA4AE',
        secondaryHex: '#7D8691',
        weave: 'twill',
      },
    ],
  },
  {
    id: 'rm-pleated-trouser',
    name: 'Side-Tab Pleated Check Trouser',
    brand: 'Raymond',
    category: 'Trousers',
    samplePrice: 4495,
    priceUnit: 'garment',
    fabric: 'Super 100s Wool & Poly-Viscose Blend',
    fit: 'High-Rise Tapered Silhouette',
    description:
      'Single-pleat front with extended button waistband and clean drape designed to pair effortlessly with crisp shirting.',
    tailoringNote: 'Unfinished hem tailored to exact shoe break at our North Usman Road counter.',
    sizes: ['30', '32', '34', '36', '38'],
    plateShape: 'trouser-silhouette',
    colorways: [
      {
        name: 'Ash Houndstooth',
        hex: '#9B9890',
        secondaryHex: '#6E6B64',
        weave: 'houndstooth',
        photoSrc: LOCAL_ASSETS.editorialModel,
        photoPosition: '35% 68%',
      },
      {
        name: 'Deep Charcoal',
        hex: '#323230',
        secondaryHex: '#1F1F1E',
        weave: 'twill',
      },
      {
        name: 'Stone Taupe',
        hex: '#B4AA99',
        secondaryHex: '#928775',
        weave: 'herringbone',
      },
    ],
  },
  {
    id: 'pa-navy-blazer',
    name: 'Structured Two-Button Suiting Blazer',
    brand: 'Park Avenue',
    category: 'Suits & Blazers',
    samplePrice: 12995,
    priceUnit: 'garment',
    fabric: 'Breathable Merino Wool-Rich Twill',
    fit: 'Modern Architectural Cut',
    description:
      'Clean notched lapel, soft shoulder construction, and double back vents suited for boardroom meetings and evening receptions.',
    tailoringNote: 'Sleeve cuff and torso suppression fitted by master tailors.',
    sizes: ['38', '40', '42', '44'],
    plateShape: 'blazer-silhouette',
    colorways: [
      {
        name: 'Midnight Navy',
        hex: '#222A38',
        secondaryHex: '#161B24',
        weave: 'twill',
        photoSrc: LOCAL_ASSETS.triptychLookbook,
        triptychPanel: 'left',
      },
      {
        name: 'Evening Charcoal',
        hex: '#2B2A29',
        secondaryHex: '#191817',
        weave: 'herringbone',
        photoSrc: LOCAL_ASSETS.triptychLookbook,
        triptychPanel: 'right',
      },
      {
        name: 'Oatmeal Hopsack',
        hex: '#C4B7A1',
        secondaryHex: '#A1937B',
        weave: 'linen',
      },
    ],
  },
  {
    id: 'cp-linen-shirt',
    name: 'Micro-Check Smart-Casual Shirt',
    brand: 'ColorPlus',
    category: 'Casualwear',
    samplePrice: 3495,
    priceUnit: 'garment',
    fabric: '100% Fine Combed Cotton',
    fit: 'Relaxed Smart-Casual',
    description:
      'Pre-washed for soft handle and natural breathability, ideal for coastal afternoons and informal social gatherings.',
    tailoringNote: 'Complimentary collar & cuff press service in-store.',
    sizes: ['S', 'M', 'L', 'XL'],
    plateShape: 'folded-stack',
    colorways: [
      {
        name: 'Crimson Indigo Check',
        hex: '#7C434F',
        secondaryHex: '#333F59',
        weave: 'linen',
        photoSrc: LOCAL_ASSETS.triptychLookbook,
        triptychPanel: 'center',
      },
      {
        name: 'Sandstone',
        hex: '#D6C8B4',
        secondaryHex: '#B6A58F',
        weave: 'linen',
      },
      {
        name: 'Chalk White',
        hex: '#F1EFE9',
        secondaryHex: '#DAD6CC',
        weave: 'poplin',
      },
    ],
  },
  {
    id: 'px-pique-polo',
    name: 'Mercerised Cotton Knit Polo',
    brand: 'Parx',
    category: 'Casualwear',
    samplePrice: 2195,
    priceUnit: 'garment',
    fabric: '100% Mercerised Fine Pique Cotton',
    fit: 'Slim Clean Silhouette',
    description:
      'Minimalist rib-collar knit with contrast placket trim and clean hem, bridging effortless weekend comfort and understated polish.',
    tailoringNote: 'Ready-to-wear in multiple colourways on the showroom floor.',
    sizes: ['S', 'M', 'L', 'XL'],
    plateShape: 'casual-polo',
    colorways: [
      {
        name: 'Cobalt Azure',
        hex: '#0E8AD8',
        secondaryHex: '#0A67A3',
        weave: 'pique',
        photoSrc: LOCAL_ASSETS.casualShowroom,
        photoPosition: '44% 28%',
      },
      {
        name: 'Forest Olive',
        hex: '#3F4B3E',
        secondaryHex: '#2C352B',
        weave: 'pique',
      },
      {
        name: 'Marine Ink',
        hex: '#28364A',
        secondaryHex: '#1B2534',
        weave: 'pique',
      },
    ],
  },
  {
    id: 'rm-super120-fabric',
    name: 'Super 120s Australian Merino Suiting',
    brand: 'Raymond',
    category: 'Premium Fabrics',
    samplePrice: 2850,
    priceUnit: 'metre',
    fabric: '100% Super 120s Fine Merino Wool',
    fit: 'Bespoke Cut Length (3.0 m Recommended)',
    description:
      'Spun from ultra-fine merino yarns for fluid drape, natural crease recovery, and refined lustre across two-piece and three-piece suits.',
    tailoringNote: 'Selected directly from our North Usman Road suiting wall.',
    sizes: ['1.2m (Trouser)', '3.0m (2-Pc Suit)', '3.5m (3-Pc Suit)'],
    plateShape: 'fabric-bolt',
    colorways: [
      {
        name: 'Royal Indigo',
        hex: '#222F4A',
        secondaryHex: '#161F33',
        weave: 'herringbone',
        photoSrc: LOCAL_ASSETS.fabricLibrary,
        photoPosition: '28% 40%',
      },
      {
        name: 'Oxblood Claret',
        hex: '#54262B',
        secondaryHex: '#3B181C',
        weave: 'twill',
      },
      {
        name: 'Graphite Grey',
        hex: '#4D4F52',
        secondaryHex: '#35373A',
        weave: 'herringbone',
      },
    ],
  },
  {
    id: 'pa-twill-shirt',
    name: 'Micro-Herringbone Business Shirt',
    brand: 'Park Avenue',
    category: 'Formal Shirts',
    samplePrice: 2795,
    priceUnit: 'garment',
    fabric: '100% Fine Combed Cotton Herringbone',
    fit: 'Tailored Slim Fit',
    description:
      'Subtle tonal texture woven into an easy-iron formal shirting cloth, tailored with a crisp single-button barrel cuff.',
    tailoringNote: 'Explore matching silk ties and pocket squares in-store.',
    sizes: ['39', '40', '42', '44'],
    plateShape: 'shirt-silhouette',
    colorways: [
      {
        name: 'Showroom Edit',
        hex: '#E4E7EB',
        secondaryHex: '#C8CFD8',
        weave: 'herringbone',
        photoSrc: LOCAL_ASSETS.showroomFloor,
        photoPosition: '20% 35%',
      },
      {
        name: 'Pearl White',
        hex: '#F2F0EB',
        secondaryHex: '#DEDAD0',
        weave: 'herringbone',
      },
      {
        name: 'Powder Chambray',
        hex: '#B8C7D6',
        secondaryHex: '#96AAC0',
        weave: 'herringbone',
      },
    ],
  },
  {
    id: 'cp-flatfront-chino',
    name: 'Brushed Cotton-Stretch Tailored Chino',
    brand: 'ColorPlus',
    category: 'Trousers',
    samplePrice: 3195,
    priceUnit: 'garment',
    fabric: '98% Long-Staple Cotton · 2% Elastane',
    fit: 'Tapered Everyday Fit',
    description:
      'Soft-peached twill trouser built with clean slant pockets and refined stitching for smart-casual weekday transitions.',
    tailoringNote: 'Complimentary length hemming included with every trouser.',
    sizes: ['30', '32', '34', '36'],
    plateShape: 'trouser-silhouette',
    colorways: [
      {
        name: 'Indigo & Slate Edit',
        hex: '#252E3D',
        secondaryHex: '#181F2B',
        weave: 'twill',
        photoSrc: LOCAL_ASSETS.casualShowroom,
        photoPosition: '50% 78%',
      },
      {
        name: 'Warm Khaki',
        hex: '#C4B396',
        secondaryHex: '#A59375',
        weave: 'twill',
      },
      {
        name: 'Olive Slate',
        hex: '#5E6254',
        secondaryHex: '#464A3E',
        weave: 'twill',
      },
    ],
  },
];

export const FEATURED_BRANDS: BrandShowcase[] = [
  {
    name: 'Raymond',
    origin: 'Since 1925 · Fine Textiles & Tailoring',
    focus: 'Bespoke Suiting, Shirting & Formalwear',
    description:
      'The cornerstone of the showroom: worsted woollen suiting bolts, fine Giza cotton shirting, and custom tailoring heritage.',
    signatureLine: 'Super 100s–150s Suiting & Ceremonial',
  },
  {
    name: 'Park Avenue',
    origin: 'Modern Executive Wardrobe',
    focus: 'Structured Suits, Blazers & Work Shirts',
    description:
      'Clean architectural silhouettes crafted for contemporary business dressing, crisp boardroom shirts, and tailored trousers.',
    signatureLine: 'Executive Formalwear & Blazers',
  },
  {
    name: 'ColorPlus',
    origin: 'Smart-Casual Craftsmanship',
    focus: 'Linen Shirts, Chinos & Weekend Wear',
    description:
      'Relaxed precision in breathable linens, garment-washed cotton chinos, and soft natural palettes suited to Chennai.',
    signatureLine: 'Linen Shirting & Tailored Chinos',
  },
  {
    name: 'Parx',
    origin: 'Contemporary Casual Essentials',
    focus: 'Polos, Casual Shirts & Everyday Layering',
    description:
      'Effortless off-duty staples with clean fits, mercerised knitwear, and versatile weekend shirts.',
    signatureLine: 'Mercerised Polos & Casual Shirting',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    caption: 'Ice-blue formal shirting paired with pleated houndstooth trousers.',
    tag: 'Formalwear Edit',
    plateShape: 'photo-editorial',
    photoSrc: LOCAL_ASSETS.editorialModel,
    photoPosition: '50% 25%',
    hex: '#D6E2EE',
    secondaryHex: '#9B9890',
    weave: 'poplin',
  },
  {
    id: 'gal-2',
    caption: 'Floor-to-ceiling worsted suiting bolts at our North Usman Road library.',
    tag: 'Bespoke Fabrics',
    plateShape: 'photo-fabrics',
    photoSrc: LOCAL_ASSETS.fabricLibrary,
    photoPosition: '50% 50%',
    hex: '#222F4A',
    secondaryHex: '#54262B',
    weave: 'herringbone',
  },
  {
    id: 'gal-3',
    caption: 'Curated ready-to-wear shirting and trouser gallery, T. Nagar.',
    tag: 'Showroom Floor',
    plateShape: 'photo-showroom',
    photoSrc: LOCAL_ASSETS.showroomFloor,
    photoPosition: '48% 50%',
    hex: '#EFECE6',
    secondaryHex: '#8B7355',
    weave: 'poplin',
  },
  {
    id: 'gal-4',
    caption: 'Flagship facade on North Usman Road near Panagal Park.',
    tag: 'Chennai Flagship',
    plateShape: 'photo-storefront',
    photoSrc: LOCAL_ASSETS.storefront,
    photoPosition: '50% 35%',
    hex: '#B71C22',
    secondaryHex: '#FFFFFF',
    weave: 'twill',
  },
  {
    id: 'gal-5',
    caption: 'Midnight navy three-piece tailored suit with contrast waistcoat.',
    tag: 'Suits & Blazers',
    plateShape: 'blazer-silhouette',
    photoSrc: LOCAL_ASSETS.triptychLookbook,
    triptychPanel: 'left',
    hex: '#222A38',
    secondaryHex: '#161B24',
    weave: 'twill',
  },
  {
    id: 'gal-6',
    caption: 'Casualwear knitwear, weekend shirts, and denim & chino display table.',
    tag: 'Casualwear Floor',
    plateShape: 'casual-polo',
    photoSrc: LOCAL_ASSETS.casualShowroom,
    photoPosition: '50% 45%',
    hex: '#0E8AD8',
    secondaryHex: '#252E3D',
    weave: 'pique',
  },
  {
    id: 'gal-7',
    caption: 'Fine micro-check cotton shirting styled for smart-casual occasions.',
    tag: 'Smart Casual',
    plateShape: 'shirt-silhouette',
    photoSrc: LOCAL_ASSETS.triptychLookbook,
    triptychPanel: 'center',
    hex: '#7C434F',
    secondaryHex: '#333F59',
    weave: 'linen',
  },
  {
    id: 'gal-8',
    caption: 'Evening ceremonial blazer with satin lapel and silk bow tie.',
    tag: 'Ceremonial Edit',
    plateShape: 'blazer-silhouette',
    photoSrc: LOCAL_ASSETS.triptychLookbook,
    triptychPanel: 'right',
    hex: '#2B2A29',
    secondaryHex: '#191817',
    weave: 'herringbone',
  },
];
