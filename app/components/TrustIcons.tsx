const iconSize = 56;

const icons = [
  {
    label: "Hygienically Handmade",
    svg: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden>
        <path
          d="M20 28c0-2 2-6 6-6s6 4 6 6v4c0 4-2 8-6 10-4-2-6-6-6-10v-4z"
          fill="#E6A400"
          stroke="#3B2A1A"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M38 28c0-2 2-6 6-6s6 4 6 6v4c0 4-2 8-6 10-4-2-6-6-6-10v-4z"
          fill="#E6A400"
          stroke="#3B2A1A"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26 28v2M38 28v2"
          stroke="#3B2A1A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse cx="32" cy="42" rx="14" ry="4" fill="#E6A400" fillOpacity="0.4" stroke="#3B2A1A" strokeWidth="1" />
      </svg>
    ),
  },
  {
    label: "Premium Ingredients",
    svg: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden>
        <path
          d="M18 44V28c0-2 2-4 4-4h20c2 0 4 2 4 4v16"
          stroke="#3B2A1A"
          strokeWidth="1.5"
          fill="#E6A400"
          fillOpacity="0.6"
        />
        <path
          d="M22 40h20M22 36h14"
          stroke="#3B2A1A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M32 24v-6a4 4 0 1 1 0-8 4 4 0 0 1 0 8v6"
          stroke="#3B2A1A"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="44" cy="38" r="6" fill="none" stroke="#2d5016" strokeWidth="2" />
        <path d="M42 38l2 2 4-4" stroke="#2d5016" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path
          d="M28 18c-1 0-2 .5-2.5 1.2M36 18c1 0 2 .5 2.5 1.2"
          stroke="#3B2A1A"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Sun Dried in Barnis",
    svg: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden>
        <circle cx="32" cy="20" r="12" fill="#E6A400" stroke="#3B2A1A" strokeWidth="1.5" />
        <path d="M32 8v4M32 32v4M20 20h-4M44 20h4M24 24l-2.8 2.8M42.8 42.8L40 40M24 24l-2.8-2.8M42.8 37.2L40 40" stroke="#3B2A1A" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M28 44h8v6a4 4 0 01-8 0v-6z"
          fill="none"
          stroke="#3B2A1A"
          strokeWidth="1.5"
        />
        <path
          d="M24 38h16c2 0 4 2 4 4v4H20v-4c0-2 2-4 4-4z"
          fill="#F6E8C3"
          stroke="#3B2A1A"
          strokeWidth="1.5"
        />
        <path d="M28 38v-2a2 2 0 014 0v2" stroke="#3B2A1A" strokeWidth="1" fill="none" />
        <ellipse cx="32" cy="34" rx="3" ry="1.5" fill="#3B2A1A" fillOpacity="0.2" />
      </svg>
    ),
  },
  {
    label: "No Chemical Preservatives",
    svg: (
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden>
        <path
          d="M24 20h16l6 22H18l6-22z"
          fill="#E6A400"
          fillOpacity="0.5"
          stroke="#3B2A1A"
          strokeWidth="1.5"
        />
        <path d="M28 20V14a2 2 0 014 0v6M26 26h12" stroke="#3B2A1A" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="46" cy="44" r="10" fill="white" stroke="#3B2A1A" strokeWidth="2" />
        <path d="M41 44l10 10M51 44L41 54" stroke="#c53030" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function TrustIcons() {
  return (
    <section className="py-12 md:py-14 px-6 border-y border-text/10 bg-background" aria-label="Why trust Sudha Ghee">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {icons.map(({ label, svg }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-4"
            >
              <div
                className="rounded-full border-2 border-text/20 bg-cream/40 flex items-center justify-center text-text shrink-0"
                style={{ width: iconSize, height: iconSize }}
              >
                {svg}
              </div>
              <p className="text-text font-medium text-sm md:text-base leading-snug max-w-[140px] md:max-w-none">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
