import "./Banner.css";

export interface BannerProps {
  image: string;
  title: string;
  description?: string;
  imagePosition?: "left" | "right";
}

export function Banner({ image, title, description, imagePosition = "left" }: BannerProps) {
  return (
    <div className={`ds-banner ds-banner--${imagePosition}`} data-testid="ds-banner">
      <div className="ds-banner__image-wrapper">
        <img className="ds-banner__image" src={image} alt={title} />
      </div>
      <div className="ds-banner__content">
        <h2 className="ds-banner__title">{title}</h2>
        {description && <p className="ds-banner__description">{description}</p>}
      </div>
    </div>
  );
}
