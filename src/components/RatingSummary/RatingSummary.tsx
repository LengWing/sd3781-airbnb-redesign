import "./RatingSummary.css";

export interface RatingSummaryProps {
  rating?: number;
  reviewCount?: number;
  className?: string;
}

const StarIcon = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="#222222" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 0L7.5 4.5L12 4.5L8.5 7.5L10 12L6 9L2 12L3.5 7.5L0 4.5L4.5 4.5L6 0Z"/>
  </svg>
);

export function RatingSummary({ rating = 4.23, reviewCount = 493, className }: RatingSummaryProps) {
  return (
    <div className={`ds-rating-summary ${className ?? ""}`} data-testid="ds-rating-summary">
      <div className="ds-rating-summary__left">
        <span className="ds-rating-summary__score">{rating.toFixed(2)}</span>
        <div className="ds-rating-summary__stars">
          {[1, 2, 3, 4, 5].map((i) => (
            <StarIcon key={i} />
          ))}
        </div>
      </div>
      <div className="ds-rating-summary__divider" />
      <div className="ds-rating-summary__right">
        <span className="ds-rating-summary__count">{reviewCount}</span>
        <span className="ds-rating-summary__label">Reviews</span>
      </div>
    </div>
  );
}
