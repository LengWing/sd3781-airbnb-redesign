import "./GuestFavouriteBadge.css";

export interface GuestFavouriteBadgeProps {
  className?: string;
}

const LaurelWreath = ({ mirrored }: { mirrored?: boolean }) => (
  <svg
    width="28"
    height="46"
    viewBox="0 0 28 46"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={mirrored ? { transform: "scaleX(-1)" } : undefined}
  >
    <path d="M14 2C14 2 4 12 4 24C4 34 9 42 14 44" stroke="#B5C327" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <ellipse cx="7" cy="10" rx="5" ry="2.5" fill="#B5C327" transform="rotate(-40 7 10)"/>
    <ellipse cx="4" cy="18" rx="5" ry="2.5" fill="#B5C327" transform="rotate(-55 4 18)"/>
    <ellipse cx="3" cy="26" rx="5" ry="2.5" fill="#B5C327" transform="rotate(-70 3 26)"/>
    <ellipse cx="5" cy="34" rx="4.5" ry="2.5" fill="#B5C327" transform="rotate(-80 5 34)"/>
    <ellipse cx="9" cy="40" rx="4" ry="2" fill="#B5C327" transform="rotate(-85 9 40)"/>
  </svg>
);

export function GuestFavouriteBadge({ className }: GuestFavouriteBadgeProps) {
  return (
    <div className={`ds-guest-favourite ${className ?? ""}`} data-testid="ds-guest-favourite">
      <LaurelWreath />
      <div className="ds-guest-favourite__text">
        <span>Guest</span>
        <span>favourite</span>
      </div>
      <LaurelWreath mirrored />
    </div>
  );
}
