import type { ReactElement } from "react";
import "./CategoryIcon.css";

export type CategoryIconType = "globe" | "home" | "luggage" | "balloon" | "bell";

export interface CategoryIconProps {
  type: CategoryIconType;
  className?: string;
}

const GlobeIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="20" r="14" stroke="#8B7355" strokeWidth="2" fill="#C4A882"/>
    <ellipse cx="24" cy="20" rx="6" ry="14" stroke="#8B7355" strokeWidth="1.5" fill="none"/>
    <path d="M10 20h28" stroke="#8B7355" strokeWidth="1.5"/>
    <path d="M12 14h24" stroke="#8B7355" strokeWidth="1"/>
    <path d="M12 26h24" stroke="#8B7355" strokeWidth="1"/>
    <rect x="22" y="34" width="4" height="8" fill="#8B7355"/>
    <rect x="18" y="40" width="12" height="3" rx="1" fill="#8B7355"/>
    <path d="M18 12c2-4 4-6 6-6s4 2 6 6" fill="#6B8E5A" stroke="#5A7A4A" strokeWidth="1"/>
  </svg>
);

const HomeIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 24L24 10L40 24V40H8V24Z" fill="#E8E8E8" stroke="#666" strokeWidth="1.5"/>
    <path d="M18 40V28H30V40" fill="#D4A574" stroke="#666" strokeWidth="1"/>
    <rect x="20" y="30" width="8" height="10" fill="#C4956A"/>
    <path d="M24 10L8 24" stroke="#666" strokeWidth="1.5"/>
    <path d="M24 10L40 24" stroke="#666" strokeWidth="1.5"/>
    <circle cx="36" cy="16" r="6" fill="#6B8E5A" stroke="#5A7A4A" strokeWidth="1"/>
    <path d="M34 14c1-2 2-3 3-3s2 1 3 3" fill="#5A7A4A"/>
  </svg>
);

const LuggageIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="18" width="20" height="16" rx="2" fill="#C4A050" stroke="#A08030" strokeWidth="1.5"/>
    <rect x="16" y="20" width="16" height="12" rx="1" fill="#D4B060"/>
    <rect x="20" y="14" width="8" height="4" rx="1" fill="#A08030"/>
    <circle cx="18" cy="38" r="3" fill="#666"/>
    <circle cx="30" cy="38" r="3" fill="#666"/>
    <rect x="16" y="34" width="2" height="4" fill="#666"/>
    <rect x="30" y="34" width="2" height="4" fill="#666"/>
    <rect x="22" y="22" width="4" height="6" rx="1" fill="#8B4513"/>
  </svg>
);

const BalloonIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="24" cy="18" rx="12" ry="14" fill="#E8734A" stroke="#C45A30" strokeWidth="1.5"/>
    <ellipse cx="24" cy="18" rx="12" ry="14" fill="url(#balloonGrad)"/>
    <path d="M20 32L24 40L28 32" fill="#C45A30"/>
    <rect x="22" y="38" width="4" height="4" rx="1" fill="#8B6914"/>
    <line x1="24" y1="32" x2="24" y2="38" stroke="#666" strokeWidth="1"/>
    <defs>
      <linearGradient id="balloonGrad" x1="12" y1="4" x2="36" y2="32">
        <stop offset="0%" stopColor="#F09060"/>
        <stop offset="100%" stopColor="#D4603A"/>
      </linearGradient>
    </defs>
  </svg>
);

const BellIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 30C14 22 18 16 24 16C30 16 34 22 34 30H14Z" fill="#C0C0C0" stroke="#999" strokeWidth="1.5"/>
    <path d="M14 30H34V32C34 33 33 34 32 34H16C15 34 14 33 14 32V30Z" fill="#A0A0A0"/>
    <circle cx="24" cy="36" r="3" fill="#999"/>
    <path d="M22 16V12C22 11 23 10 24 10C25 10 26 11 26 12V16" stroke="#999" strokeWidth="1.5" fill="none"/>
    <ellipse cx="24" cy="18" rx="4" ry="2" fill="#D0D0D0"/>
  </svg>
);

const iconMap: Record<CategoryIconType, () => ReactElement> = {
  globe: GlobeIcon,
  home: HomeIcon,
  luggage: LuggageIcon,
  balloon: BalloonIcon,
  bell: BellIcon,
};

export function CategoryIcon({ type, className }: CategoryIconProps) {
  const IconComponent = iconMap[type];
  return (
    <div className={`ds-category-icon ${className ?? ""}`} data-testid="ds-category-icon" data-type={type}>
      <IconComponent />
    </div>
  );
}
