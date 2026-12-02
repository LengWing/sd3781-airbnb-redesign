import "./Hero.css";

export interface HeroProps {
  image: string;
  title: string;
}

export function Hero({ image, title }: HeroProps) {
  return (
    <div className="ds-hero" data-testid="ds-hero">
      <img className="ds-hero__image" src={image} alt={title} />
      <div className="ds-hero__overlay">
        <h1 className="ds-hero__title">{title}</h1>
      </div>
    </div>
  );
}
