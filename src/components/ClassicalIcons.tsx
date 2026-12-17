import type { DimensionKey } from '../types/game';

interface DimensionIconProps {
  dimension: DimensionKey;
}

export function DimensionIcon({ dimension }: DimensionIconProps) {
  switch (dimension) {
    case 'livelihood':
      // 嘉禾纹 (Sprouting Millet / Grain)
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 21V8" />
          <path d="M12 13c-3.5 0-6-2.2-6-5.5 3.5 0 6 2.2 6 5.5Z" />
          <path d="M12 10c3.5 0 6-2.2 6-5.5-3.5 0-6 2.2-6 5.5Z" />
          <path d="M12 17c-3 0-5-1.8-5-4.5" />
          <path d="M12 15c3 0 5-1.8 5-4.5" />
        </svg>
      );
    case 'order':
      // 礼玉璧纹 (Ceremonial Jade Bi Disc)
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21" />
        </svg>
      );
    case 'martial':
      // 青铜戈纹 (Ancient Bronze Halberd)
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 20L19 4" />
          <path d="M13 6l6 1-3 5-5-2" />
          <path d="M8 13l3 3" />
        </svg>
      );
    case 'spirit':
      // 竹简史笔纹 (Bamboo Slip & Historian Brush)
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="5" height="16" rx="1" />
          <rect x="9" y="4" width="5" height="16" rx="1" />
          <path d="M18 4v11l-1.5 4.5L15 15V4z" />
          <path d="M3 8h12M3 16h12" />
        </svg>
      );
  }
}
