import "./CalloutCard.css";

export interface ReservationCardProps {
  title: string;
  status: "CANCELED" | "UPCOMING" | "CONFIRMED";
  code?: string;
  image?: string;
}

export function ReservationCard({ title, status, code, image }: ReservationCardProps) {
  return (
    <div className="ds-callout-card" data-testid="ds-reservation-card">
      <h3 className="ds-callout-card__title">Your reservation</h3>
      <div className="ds-callout-card__content">
        {image ? (
          <img className="ds-callout-card__image" src={image} alt={title} />
        ) : (
          <div className="ds-callout-card__image-placeholder" />
        )}
        <div className="ds-callout-card__details">
          <span className={`ds-callout-card__status ds-callout-card__status--${status.toLowerCase()}`}>
            {status}
          </span>
          <span className="ds-callout-card__subtitle">{title}</span>
          {code && <span className="ds-callout-card__code">Reservation code: {code}</span>}
        </div>
      </div>
    </div>
  );
}

export interface RareFindCardProps {
  title: string;
  description: string;
}

export function RareFindCard({ title, description }: RareFindCardProps) {
  return (
    <div className="ds-callout-card ds-callout-card--rare-find" data-testid="ds-rare-find-card">
      <div className="ds-callout-card__text">
        <strong>{title}</strong> {description}
      </div>
      <div className="ds-callout-card__icon">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 2L22 10L30 16L22 22L16 30L10 22L2 16L10 10L16 2Z" stroke="#E31C5F" strokeWidth="1.5" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}
