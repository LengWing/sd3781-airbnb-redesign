import { useState } from "react";
import "./StayCard.css";

export interface StayCardProps {
  image: string;
  title: string;
  rating: string;
  location: string;
  dates: string;
  price: string;
  onClick?: () => void;
}

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill={filled ? "#FF385C" : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M10 17S3 12 3 7.5C3 5 5 3 7.5 3C8.8 3 10 3.7 10 3.7S11.2 3 12.5 3C15 3 17 5 17 7.5C17 12 10 17 10 17Z" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="#222222" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 0L7.5 4.5L12 4.5L8.5 7.5L10 12L6 9L2 12L3.5 7.5L0 4.5L4.5 4.5L6 0Z"/>
  </svg>
);

export function StayCard({ image, title, rating, location, dates, price, onClick }: StayCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="ds-stay-card" data-testid="ds-stay-card" onClick={onClick}>
      <div className="ds-stay-card__image-wrapper">
        <img className="ds-stay-card__image" src={image} alt={title} />
        <button
          className="ds-stay-card__heart"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          type="button"
        >
          <HeartIcon filled={isFavorite} />
        </button>
      </div>
      <div className="ds-stay-card__body">
        <div className="ds-stay-card__title-row">
          <span className="ds-stay-card__title">{title}</span>
          <span className="ds-stay-card__rating"><StarIcon /> {rating}</span>
        </div>
        <div className="ds-stay-card__location">{location}</div>
        <div className="ds-stay-card__dates">{dates}</div>
        <div className="ds-stay-card__price"><span className="ds-stay-card__price-bold">{price}</span></div>
      </div>
    </div>
  );
}
