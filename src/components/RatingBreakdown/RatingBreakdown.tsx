import "./RatingBreakdown.css";

export interface RatingItem {
  label: string;
  score: number;
}

export interface RatingBreakdownProps {
  ratings?: RatingItem[];
}

const defaultRatings: RatingItem[] = [
  { label: "Cleanliness", score: 4.8 },
  { label: "Accuracy", score: 4.8 },
  { label: "Communication", score: 4.8 },
  { label: "Location", score: 4.8 },
  { label: "Check-in", score: 4.8 },
  { label: "Value", score: 4.8 },
];

export function RatingBreakdown({ ratings = defaultRatings }: RatingBreakdownProps) {
  return (
    <div className="ds-rating-breakdown" data-testid="ds-rating-breakdown">
      {ratings.map((item) => {
        const percentage = (item.score / 5) * 100;
        return (
          <div key={item.label} className="ds-rating-breakdown__row">
            <span className="ds-rating-breakdown__label">{item.label}</span>
            <div className="ds-rating-breakdown__bar">
              <div
                className="ds-rating-breakdown__fill"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="ds-rating-breakdown__score">{item.score.toFixed(1)}</span>
          </div>
        );
      })}
    </div>
  );
}
