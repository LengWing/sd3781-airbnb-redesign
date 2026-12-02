import "./ReviewCard.css";

export interface ReviewCardProps {
  name: string;
  date: string;
  comment: string;
  avatarUrl?: string;
}

export function ReviewCard({ name, date, comment, avatarUrl }: ReviewCardProps) {
  return (
    <div className="ds-review-card" data-testid="ds-review-card">
      <div className="ds-review-card__header">
        {avatarUrl ? (
          <img
            className="ds-review-card__avatar"
            src={avatarUrl}
            alt={`${name}'s avatar`}
            width="48"
            height="48"
          />
        ) : (
          <div className="ds-review-card__avatar-placeholder" />
        )}
        <div className="ds-review-card__info">
          <span className="ds-review-card__name">{name}</span>
          <span className="ds-review-card__date">{date}</span>
        </div>
      </div>
      <p className="ds-review-card__comment">{comment}</p>
    </div>
  );
}
