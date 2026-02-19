"use client";

type Props = { className?: string; size?: number };

export function OvalJarIcon({ className = "", size = 80 }: Props) {
  return (
    <svg
      viewBox="0 0 64 80"
      className={className}
      style={{ width: size, height: size * (80 / 64) }}
      aria-hidden
    >
      {/* Oval jar body - cream/glass */}
      <ellipse cx="32" cy="52" rx="20" ry="22" fill="#F6E8C3" stroke="#3B2A1A" strokeWidth="1.5" />
      {/* Ghee inside */}
      <ellipse cx="32" cy="52" rx="16" ry="18" fill="#E6A400" fillOpacity="0.9" />
      {/* Golden cap */}
      <ellipse cx="32" cy="22" rx="14" ry="8" fill="#E6A400" stroke="#3B2A1A" strokeWidth="1.2" />
      <path d="M18 22 Q32 14 46 22" fill="none" stroke="#3B2A1A" strokeWidth="1" strokeLinecap="round" />
      {/* Cap band */}
      <ellipse cx="32" cy="24" rx="12" ry="3" fill="#c48900" fillOpacity="0.6" />
      {/* Jar neck */}
      <path d="M22 28 L20 38 L44 38 L42 28 Z" fill="#F6E8C3" stroke="#3B2A1A" strokeWidth="1.2" />
    </svg>
  );
}
