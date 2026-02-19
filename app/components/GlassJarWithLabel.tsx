"use client";

type Product = { id: string; netWt: string };

const labelFont = "Georgia, serif";

export function GlassJarWithLabel({ product, className = "" }: { product: Product; className?: string }) {
  const pid = product.id.replace(/\s/g, "");
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg
        viewBox="0 0 140 220"
        className="w-[100px] md:w-[120px] h-[157px] md:h-[189px]"
        aria-hidden
        style={{ fontFamily: labelFont }}
      >
        <defs>
          {/* Drop shadow */}
          <filter id={`shadow-${pid}`} x="-20%" y="-10%" width="140%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#3B2A1A" floodOpacity="0.2" />
          </filter>
          <filter id={`shadowCap-${pid}`} x="-30%" y="-20%" width="160%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#3B2A1A" floodOpacity="0.25" />
          </filter>
          {/* Glass: left highlight + right dark edge + transparent center */}
          <linearGradient id={`glassBody-${pid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="18%" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#E8E4DC" stopOpacity="0.12" />
            <stop offset="82%" stopColor="#c4b8a8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#8a7f72" stopOpacity="0.35" />
          </linearGradient>
          {/* Strong left-edge highlight (glass reflection) */}
          <linearGradient id={`glassHighlight-${pid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
            <stop offset="15%" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="35%" stopColor="#fff" stopOpacity="0" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </linearGradient>
          {/* Ghee: depth with meniscus highlight */}
          <linearGradient id={`gheeFill-${pid}`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#b8860b" stopOpacity="0.98" />
            <stop offset="40%" stopColor="#E6A400" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#d4a010" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id={`gheeTop-${pid}`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#E6A400" stopOpacity="0.4" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </linearGradient>
          {/* Golden cap: 3D with top highlight */}
          <linearGradient id={`capTop-${pid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f5d056" />
            <stop offset="35%" stopColor="#E6A400" />
            <stop offset="70%" stopColor="#c48900" />
            <stop offset="100%" stopColor="#a67c00" />
          </linearGradient>
          <linearGradient id={`capRim-${pid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c48900" />
            <stop offset="100%" stopColor="#8b6914" />
          </linearGradient>
          {/* Label: subtle inner shadow */}
          <linearGradient id={`labelBg-${pid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8F0D8" />
            <stop offset="100%" stopColor="#F6E8C3" />
          </linearGradient>
          {/* Neck glass */}
          <linearGradient id={`glassNeck-${pid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#F6E8C3" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#a89f8e" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Drop shadow under jar */}
        <ellipse cx="70" cy="208" rx="28" ry="8" fill="#3B2A1A" opacity="0.15" filter={`url(#shadow-${pid})`} />

        {/* Jar body - glass with realistic gradient */}
        <path
          d="M 42 62 L 35 192 Q 35 212 70 212 Q 105 212 105 192 L 98 62 Z"
          fill={`url(#glassBody-${pid})`}
          stroke="#6b5b4d"
          strokeWidth="0.8"
          strokeOpacity="0.4"
        />
        {/* Left-edge highlight (reflection streak) */}
        <path
          d="M 42 62 L 38 192 Q 38 208 70 208 Q 78 208 78 192 L 76 62 Z"
          fill={`url(#glassHighlight-${pid})`}
          stroke="none"
        />

        {/* Ghee inside jar */}
        <path
          d="M 43 128 L 36 188 Q 36 204 70 204 Q 104 204 104 188 L 97 128 Z"
          fill={`url(#gheeFill-${pid})`}
          stroke="#3B2A1A"
          strokeWidth="0.5"
          strokeOpacity="0.15"
        />
        {/* Ghee meniscus highlight (top curve) */}
        <path
          d="M 50 128 Q 70 122 90 128 L 97 132 L 43 132 Z"
          fill={`url(#gheeTop-${pid})`}
          stroke="none"
        />

        {/* Oval label on jar (with subtle gradient) */}
        <ellipse cx="70" cy="108" rx="22" ry="30" fill={`url(#labelBg-${pid})`} stroke="#E6A400" strokeWidth="1.8" />
        <ellipse cx="70" cy="108" rx="20" ry="28" fill="none" stroke="#E6A400" strokeWidth="1" strokeOpacity="0.5" />
        <text x="70" y="98" textAnchor="middle" fill="#3B2A1A" fontSize="7" fontWeight="bold" fontFamily={labelFont}>
          SUDHA GHEE
        </text>
        <line x1="52" y1="103" x2="88" y2="103" stroke="#E6A400" strokeWidth="1" />
        <text x="70" y="111" textAnchor="middle" fill="#3B2A1A" fontSize="4.5" fontFamily="system-ui, sans-serif">
          Traditional Buffalo Milk Ghee
        </text>
        <text x="70" y="117" textAnchor="middle" fill="#3B2A1A" fontSize="3.5" opacity="0.9" fontFamily="system-ui, sans-serif">
          Rich · Aromatic · Homemade Style
        </text>
        {/* Net Wt. in inner golden band */}
        <ellipse cx="70" cy="128" rx="16" ry="5" fill="#E6A400" fillOpacity="0.25" stroke="#E6A400" strokeWidth="0.8" strokeOpacity="0.5" />
        <text x="70" y="129" textAnchor="middle" fill="#3B2A1A" fontSize="5" fontWeight="600" fontFamily="system-ui, sans-serif">
          Net Wt. {product.netWt}
        </text>

        {/* Golden cap - 3D pill shape with highlight */}
        <g filter={`url(#shadowCap-${pid})`}>
          <ellipse cx="70" cy="34" rx="26" ry="12" fill={`url(#capTop-${pid})`} stroke="#8b6914" strokeWidth="0.9" strokeOpacity="0.6" />
          <path d="M 44 34 Q 70 22 96 34" fill="none" stroke="#f5d056" strokeWidth="1.5" strokeOpacity="0.8" />
          <ellipse cx="70" cy="36" rx="22" ry="4" fill="#c48900" fillOpacity="0.4" />
          {/* Cap rim (below cap) */}
          <path d="M 46 44 L 44 52 L 96 52 L 94 44 Z" fill={`url(#capRim-${pid})`} stroke="#6b5510" strokeWidth="0.7" strokeOpacity="0.5" />
        </g>

        {/* Jar neck - glass */}
        <path d="M 50 52 L 48 62 L 92 62 L 90 52 Z" fill={`url(#glassNeck-${pid})`} stroke="#6b5b4d" strokeWidth="0.7" strokeOpacity="0.35" />
      </svg>
    </div>
  );
}
