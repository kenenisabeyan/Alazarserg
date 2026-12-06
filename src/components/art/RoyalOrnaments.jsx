import React from 'react';

/**
 * Reusable Royal Gold Filigree Section Divider
 * Renders tapered champagne-gold hairlines, subtle botanical curls, and a central faceted diamond jewel.
 */
export function RoyalSectionDivider({ className = 'my-5', variant = 'light' }) {
  const strokeColor = variant === 'dark' ? '#E5C98E' : '#B89B72';
  const accentColor = variant === 'dark' ? '#FAF0D7' : '#8E744A';

  return (
    <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 280 28"
        className="h-6 w-52 sm:w-64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Tapered Left & Right Hairlines */}
        <path
          d="M 10 14 L 106 14"
          stroke={strokeColor}
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M 174 14 L 270 14"
          stroke={strokeColor}
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Symmetrical Filigree Curls */}
        <path
          d="M 106 14 C 114 14, 118 6, 125 8 C 130 9.5, 128 16, 122 15.5 C 117 15, 119 10, 124 11"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M 174 14 C 166 14, 162 6, 155 8 C 150 9.5, 152 16, 158 15.5 C 163 15, 161 10, 156 11"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Delicate Flanking Leaves */}
        <path
          d="M 108 14 C 102 10, 95 10, 92 14 C 95 18, 102 18, 108 14 Z"
          fill={strokeColor}
          fillOpacity="0.32"
        />
        <path
          d="M 172 14 C 178 10, 185 10, 188 14 C 185 18, 178 18, 172 14 Z"
          fill={strokeColor}
          fillOpacity="0.32"
        />

        {/* Central Faceted Diamond Emblem */}
        <path
          d="M 140 6 L 148 14 L 140 22 L 132 14 Z"
          stroke={accentColor}
          strokeWidth="1.15"
          fill={strokeColor}
          fillOpacity="0.22"
        />
        <circle cx="140" cy="14" r="2.1" fill={accentColor} />
        <circle cx="84" cy="14" r="1.2" fill={strokeColor} fillOpacity="0.65" />
        <circle cx="196" cy="14" r="1.2" fill={strokeColor} fillOpacity="0.65" />
      </svg>
    </div>
  );
}

/**
 * Delicate Corner Filigree Scroll for Wedding Stationery Cards
 */
function CornerFlourishSvg({ className = '', stroke = '#B89B72' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Crisp Architectural Double Frame Corner */}
      <path d="M 6 44 L 6 10 C 6 7.8 7.8 6 10 6 L 44 6" stroke={stroke} strokeOpacity="0.52" strokeWidth="1.15" />
      <path d="M 11 32 L 11 11 L 32 11" stroke={stroke} strokeOpacity="0.3" strokeWidth="0.85" />
      {/* Botanical Scroll Curl */}
      <path
        d="M 11 26 C 11 16, 17 11, 26 11 M 14 21 C 20 20, 22 15, 20 12"
        stroke={stroke}
        strokeOpacity="0.68"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Corner Leaf & Pearl Dot */}
      <path
        d="M 8 8 C 12 10, 15 13, 13 17 C 9 15, 8 12, 8 8 Z"
        fill={stroke}
        fillOpacity="0.35"
      />
      <circle cx="6" cy="6" r="2.2" fill={stroke} fillOpacity="0.72" />
    </svg>
  );
}

export function StationeryCornerFiligree({ color = '#B89B72', sizeClass = 'h-11 w-11 sm:h-14 sm:w-14' }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <CornerFlourishSvg
        stroke={color}
        className={`absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 ${sizeClass}`}
      />
      <CornerFlourishSvg
        stroke={color}
        className={`absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 -scale-x-100 ${sizeClass}`}
      />
      <CornerFlourishSvg
        stroke={color}
        className={`absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 -scale-y-100 ${sizeClass}`}
      />
      <CornerFlourishSvg
        stroke={color}
        className={`absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 -scale-x-100 -scale-y-100 ${sizeClass}`}
      />
    </div>
  );
}

/**
 * Botanical Olive & Gold-Leaf Crown Flourish
 * Placed above formal headers like the Blessing card title or Closing Banner.
 */
export function CrestFlourish({ className = 'mx-auto mb-3 h-9 w-36', variant = 'light' }) {
  const gold = variant === 'dark' ? '#E8D4AE' : '#B89B72';
  const leaf = variant === 'dark' ? '#D4B47C' : '#8A967E';

  return (
    <svg
      viewBox="0 0 180 44"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left Sweeping Olive Branch */}
      <path
        d="M 86 28 C 66 28, 44 22, 22 14"
        stroke={gold}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
      <path d="M 68 25 C 62 18, 54 18, 52 24 C 58 26, 63 26, 68 25 Z" fill={leaf} fillOpacity="0.58" />
      <path d="M 48 21 C 43 13, 35 13, 33 19 C 38 22, 43 22, 48 21 Z" fill={leaf} fillOpacity="0.52" />
      <path d="M 59 27 C 54 33, 46 33, 44 27 C 50 25, 55 25, 59 27 Z" fill={gold} fillOpacity="0.45" />

      {/* Right Sweeping Olive Branch */}
      <path
        d="M 94 28 C 114 28, 136 22, 158 14"
        stroke={gold}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
      <path d="M 112 25 C 118 18, 126 18, 128 24 C 122 26, 117 26, 112 25 Z" fill={leaf} fillOpacity="0.58" />
      <path d="M 132 21 C 137 13, 145 13, 147 19 C 142 22, 137 22, 132 21 Z" fill={leaf} fillOpacity="0.52" />
      <path d="M 121 27 C 126 33, 134 33, 136 27 C 130 25, 125 25, 121 27 Z" fill={gold} fillOpacity="0.45" />

      {/* Central Royal Fleur & Pearl Halo */}
      <path
        d="M 90 6 C 94 14, 96 20, 90 25 C 84 20, 86 14, 90 6 Z"
        fill={gold}
        fillOpacity="0.82"
      />
      <path
        d="M 87 24 C 78 16, 70 19, 75 26 C 79 30, 85 27, 87 24 Z"
        stroke={gold}
        strokeWidth="1.15"
        fill={gold}
        fillOpacity="0.24"
      />
      <path
        d="M 93 24 C 102 16, 110 19, 105 26 C 101 30, 95 27, 93 24 Z"
        stroke={gold}
        strokeWidth="1.15"
        fill={gold}
        fillOpacity="0.24"
      />
      <circle cx="90" cy="27" r="2.8" fill={gold} />
      <circle cx="72" cy="14" r="1.3" fill={gold} fillOpacity="0.7" />
      <circle cx="108" cy="14" r="1.3" fill={gold} fillOpacity="0.7" />
    </svg>
  );
}
