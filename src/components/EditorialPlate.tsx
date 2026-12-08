import {useId, useState} from 'react';
import {Colorway, PlateShape, TriptychPanel} from '../data/catalog';

interface EditorialPlateProps {
  plateShape: PlateShape;
  title: string;
  hex?: string;
  secondaryHex?: string;
  weave?: Colorway['weave'];
  photoSrc?: string;
  photoPosition?: string;
  triptychPanel?: TriptychPanel;
  className?: string;
  imgClassName?: string;
  preferPhoto?: boolean;
  eager?: boolean;
}

const TRIPTYCH_SHIFT: Record<TriptychPanel, string> = {
  left: 'translate-x-0',
  center: '-translate-x-1/3',
  right: '-translate-x-2/3',
};

export function EditorialPlate({
  plateShape,
  title,
  hex = '#D6E2EE',
  secondaryHex = '#B6C9DC',
  weave = 'poplin',
  photoSrc,
  photoPosition = '50% 35%',
  triptychPanel,
  className = '',
  imgClassName = '',
  preferPhoto = true,
  eager = false,
}: EditorialPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const patternId = useId().replace(/:/g, '');

  const showPhoto = preferPhoto && Boolean(photoSrc) && !imgFailed;

  if (showPhoto && photoSrc) {
    if (triptychPanel) {
      return (
        <div className={`relative overflow-hidden bg-[#F5F4F2] ${className}`}>
          <div className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}>
            <img
              src={photoSrc}
              alt={title}
              referrerPolicy="no-referrer"
              loading={eager ? 'eager' : 'lazy'}
              fetchPriority={eager ? 'high' : 'auto'}
              onError={() => setImgFailed(true)}
              className={`h-full w-[300%] max-w-none object-cover object-top ${TRIPTYCH_SHIFT[triptychPanel]}`}
            />
          </div>
        </div>
      );
    }

    return (
      <div className={`relative overflow-hidden bg-[#F5F4F2] ${className}`}>
        <img
          src={photoSrc}
          alt={title}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          onError={() => setImgFailed(true)}
          style={{objectPosition: photoPosition}}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#F5F4F2] flex items-center justify-center ${className}`}
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 500"
        className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`${patternId}-studio`} cx="50%" cy="40%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EAE8E5" />
          </radialGradient>

          <pattern id={`${patternId}-weave`} width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill={hex} />
            {weave === 'poplin' && (
              <>
                <line x1="0" y1="3" x2="12" y2="3" stroke={secondaryHex} strokeWidth="0.6" strokeOpacity="0.35" />
                <line x1="6" y1="0" x2="6" y2="12" stroke="#FFFFFF" strokeWidth="0.5" strokeOpacity="0.3" />
              </>
            )}
            {weave === 'twill' && (
              <>
                <path d="M-2,12 L12,-2 M0,14 L14,0" stroke={secondaryHex} strokeWidth="1.2" strokeOpacity="0.45" />
                <path d="M4,12 L12,4" stroke="#FFFFFF" strokeWidth="0.5" strokeOpacity="0.18" />
              </>
            )}
            {weave === 'herringbone' && (
              <>
                <path d="M0,6 L6,0 L12,6" fill="none" stroke={secondaryHex} strokeWidth="1.1" strokeOpacity="0.5" />
                <path d="M0,12 L6,6 L12,12" fill="none" stroke="#FFFFFF" strokeWidth="0.6" strokeOpacity="0.22" />
              </>
            )}
            {weave === 'houndstooth' && (
              <>
                <path d="M0,0 H6 V6 H0 Z M6,6 H12 V12 H6 Z" fill={secondaryHex} fillOpacity="0.42" />
                <path d="M3,3 L9,9" stroke="#FFFFFF" strokeWidth="0.7" strokeOpacity="0.28" />
              </>
            )}
            {weave === 'linen' && (
              <>
                <line x1="0" y1="4" x2="12" y2="4" stroke={secondaryHex} strokeWidth="0.8" strokeOpacity="0.28" />
                <line x1="4" y1="0" x2="4" y2="12" stroke={secondaryHex} strokeWidth="0.7" strokeOpacity="0.22" />
                <line x1="0" y1="10" x2="12" y2="10" stroke="#FFFFFF" strokeWidth="0.6" strokeOpacity="0.32" />
              </>
            )}
            {weave === 'pique' && (
              <>
                <circle cx="3" cy="3" r="1.1" fill={secondaryHex} fillOpacity="0.45" />
                <circle cx="9" cy="9" r="1.1" fill={secondaryHex} fillOpacity="0.45" />
              </>
            )}
          </pattern>

          <linearGradient id={`${patternId}-shade`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        <rect width="400" height="500" fill={`url(#${patternId}-studio)`} />
        <ellipse cx="200" cy="432" rx="115" ry="12" fill="#141414" fillOpacity="0.06" />

        {plateShape === 'shirt-silhouette' && (
          <g>
            <path
              d="M118,118 L162,92 L200,104 L238,92 L282,118 L314,225 L278,236 L264,172 L264,412 Q200,424 136,412 L136,172 L122,236 L86,225 Z"
              fill={`url(#${patternId}-weave)`}
              stroke="#141414"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <path
              d="M118,118 L162,92 L200,104 L238,92 L282,118 L314,225 L278,236 L264,172 L264,412 Q200,424 136,412 L136,172 L122,236 L86,225 Z"
              fill={`url(#${patternId}-shade)`}
            />
            <path
              d="M162,92 L200,136 L170,148 L150,106 Z"
              fill={`url(#${patternId}-weave)`}
              stroke="#141414"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
            <path
              d="M238,92 L200,136 L230,148 L250,106 Z"
              fill={`url(#${patternId}-weave)`}
              stroke="#141414"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
            <line x1="200" y1="136" x2="200" y2="414" stroke="#141414" strokeOpacity="0.18" strokeWidth="1" />
            {[156, 198, 240, 282, 324, 366].map((y) => (
              <circle key={y} cx="200" cy={y} r="2.6" fill="#FFFFFF" stroke="#141414" strokeOpacity="0.35" strokeWidth="0.7" />
            ))}
          </g>
        )}

        {plateShape === 'blazer-silhouette' && (
          <g>
            <path
              d="M108,124 L160,94 L200,148 L240,94 L292,124 L322,292 L286,298 L272,188 L274,414 L204,418 L200,256 L196,418 L126,414 L128,188 L114,298 L78,292 Z"
              fill={`url(#${patternId}-weave)`}
              stroke="#141414"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <path
              d="M108,124 L160,94 L200,148 L240,94 L292,124 L322,292 L286,298 L272,188 L274,414 L204,418 L200,256 L196,418 L126,414 L128,188 L114,298 L78,292 Z"
              fill={`url(#${patternId}-shade)`}
            />
            <circle cx="200" cy="266" r="4.2" fill="#2A2521" stroke="#FFFFFF" strokeOpacity="0.3" />
            <circle cx="200" cy="316" r="4.2" fill="#2A2521" stroke="#FFFFFF" strokeOpacity="0.3" />
          </g>
        )}

        {plateShape === 'trouser-silhouette' && (
          <g>
            <path
              d="M138,94 H262 L272,418 H216 L200,214 L184,418 H128 Z"
              fill={`url(#${patternId}-weave)`}
              stroke="#141414"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <path
              d="M138,94 H262 L272,418 H216 L200,214 L184,418 H128 Z"
              fill={`url(#${patternId}-shade)`}
            />
          </g>
        )}

        {plateShape === 'casual-polo' && (
          <g>
            <path
              d="M126,120 L166,94 L200,104 L234,94 L274,120 L310,186 L278,200 L262,164 L262,404 H138 L138,164 L122,200 L90,186 Z"
              fill={`url(#${patternId}-weave)`}
              stroke="#141414"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <path
              d="M126,120 L166,94 L200,104 L234,94 L274,120 L310,186 L278,200 L262,164 L262,404 H138 L138,164 L122,200 L90,186 Z"
              fill={`url(#${patternId}-shade)`}
            />
          </g>
        )}

        {(plateShape === 'fabric-bolt' || plateShape === 'photo-fabrics') && (
          <g>
            <rect x="92" y="96" width="216" height="316" rx="2" fill={`url(#${patternId}-weave)`} stroke="#141414" strokeOpacity="0.16" />
            <line x1="296" y1="108" x2="296" y2="411" stroke="#FFFFFF" strokeDasharray="3 3" strokeOpacity="0.7" strokeWidth="1.2" />
            <line x1="301" y1="108" x2="301" y2="411" stroke="#B71C22" strokeOpacity="0.85" strokeWidth="1.4" />
          </g>
        )}

        {(plateShape === 'folded-stack' ||
          plateShape === 'photo-editorial' ||
          plateShape === 'photo-showroom' ||
          plateShape === 'photo-storefront') && (
          <g>
            <rect x="88" y="310" width="224" height="58" rx="4" fill={secondaryHex} stroke="#141414" strokeOpacity="0.16" />
            <rect x="94" y="242" width="212" height="62" rx="4" fill={`url(#${patternId}-weave)`} stroke="#141414" strokeOpacity="0.18" />
            <rect x="102" y="168" width="196" height="68" rx="4" fill={`url(#${patternId}-weave)`} stroke="#141414" strokeOpacity="0.2" />
          </g>
        )}
      </svg>
    </div>
  );
}
