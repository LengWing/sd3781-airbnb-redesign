import "./Cards.css";

/* ── Shared Icons ── */
const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 17S3 12 3 7.5C3 5 5 3 7.5 3C8.8 3 10 3.7 10 3.7S11.2 3 12.5 3C15 3 17 5 17 7.5C17 12 10 17 10 17Z" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="#222222" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 0L7.5 4.5L12 4.5L8.5 7.5L10 12L6 9L2 12L3.5 7.5L0 4.5L4.5 4.5L6 0Z"/>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ── Card 1: Standard Listing Card ── */
export function ListingCard() {
  return (
    <div className="ds-card ds-card--listing" data-testid="ds-listing-card">
      <div className="ds-card__image">
        <div className="ds-card__heart"><HeartIcon /></div>
        <div className="ds-card__dots">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`ds-card__dot ${i === 0 ? "ds-card__dot--active" : ""}`} />)}
        </div>
      </div>
      <div className="ds-card__body">
        <div className="ds-card__title-row">
          <span className="ds-card__title">Groveland, California</span>
          <span className="ds-card__rating"><StarIcon /> 4.91</span>
        </div>
        <div className="ds-card__subtitle">Yosemite National Park</div>
        <div className="ds-card__dates">Oct 23 – 28</div>
        <div className="ds-card__price"><span className="ds-card__price-bold">$289</span> night</div>
      </div>
    </div>
  );
}

/* ── Card 2: Superhost Listing Card ── */
export function SuperhostCard() {
  return (
    <div className="ds-card ds-card--listing" data-testid="ds-superhost-card">
      <div className="ds-card__image">
        <span className="ds-card__badge">Superhost</span>
        <div className="ds-card__heart"><HeartIcon /></div>
        <div className="ds-card__dots">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`ds-card__dot ${i === 0 ? "ds-card__dot--active" : ""}`} />)}
        </div>
      </div>
      <div className="ds-card__body">
        <div className="ds-card__title-row">
          <span className="ds-card__title">Private room in San Francisco</span>
          <span className="ds-card__rating"><StarIcon /> 4.91 (484)</span>
        </div>
        <div className="ds-card__subtitle">Private Room & Balcony, Sweet Bed...</div>
        <div className="ds-card__dates">1 queen bed · Oct 23 – 28</div>
        <div className="ds-card__price">
          <span className="ds-card__price-strike">$320</span>
          <span className="ds-card__price-bold">$289</span> night · <span className="ds-card__price-bold">$1,250</span> total
        </div>
      </div>
    </div>
  );
}

/* ── Card 3: Compact Listing Card ── */
export function CompactCard() {
  return (
    <div className="ds-card ds-card--compact" data-testid="ds-compact-card">
      <div className="ds-card__image ds-card__image--landscape">
        <div className="ds-card__circle-icon" />
        <div className="ds-card__heart"><HeartIcon /></div>
        <div className="ds-card__dots">
          {[0, 1, 2, 3].map((i) => <span key={i} className={`ds-card__dot ${i === 0 ? "ds-card__dot--active" : ""}`} />)}
        </div>
      </div>
      <div className="ds-card__body">
        <div className="ds-card__title-row">
          <span className="ds-card__title">Groveland, California</span>
          <span className="ds-card__rating"><StarIcon /> 4.91</span>
        </div>
        <div className="ds-card__price-single">$289 night · Apr 17–22</div>
      </div>
    </div>
  );
}

/* ── Card 4: Bedroom Info Card ── */
export function BedroomCard() {
  return (
    <div className="ds-card ds-card--bedroom" data-testid="ds-bedroom-card">
      <div className="ds-card__image" />
      <div className="ds-card__body">
        <div className="ds-card__bedroom-title">Bedroom 2</div>
        <div className="ds-card__bedroom-beds">2 single beds</div>
      </div>
    </div>
  );
}

/* ── Card 5: Booking / Reserve Checkout Card ── */
export function BookingCard() {
  return (
    <div className="ds-card ds-card--booking" data-testid="ds-booking-card">
      <div className="ds-booking__header">
        <div className="ds-booking__price">
          <span className="ds-booking__price-strike">$500</span>
          <span className="ds-booking__price-main">$440</span>
          <span className="ds-booking__price-unit">night</span>
        </div>
        <div className="ds-booking__reviews"><StarIcon /> 4.92 · 237 reviews</div>
      </div>

      <div className="ds-booking__inputs">
        <div className="ds-booking__input-row">
          <div className="ds-booking__input-cell">
            <span className="ds-booking__input-label">CHECK-IN</span>
            <span className="ds-booking__input-value">7/21/2023</span>
          </div>
          <div className="ds-booking__input-cell ds-booking__input-cell--right">
            <span className="ds-booking__input-label">CHECKOUT</span>
            <span className="ds-booking__input-value">7/26/2023</span>
          </div>
        </div>
        <div className="ds-booking__input-row ds-booking__input-row--bottom">
          <div className="ds-booking__input-cell">
            <span className="ds-booking__input-label">GUESTS</span>
            <span className="ds-booking__input-value">1 guest <ChevronDownIcon /></span>
          </div>
        </div>
      </div>

      <button className="ds-booking__reserve" type="button">Reserve</button>
      <div className="ds-booking__caption">You won't be charged yet</div>

      <div className="ds-booking__breakdown">
        <div className="ds-booking__line">
          <span className="ds-booking__line-label">$500 x 5 nights</span>
          <span>$2,500</span>
        </div>
        <div className="ds-booking__line">
          <span className="ds-booking__line-label">Long stay discount</span>
          <span className="ds-booking__line-discount">-$500</span>
        </div>
        <div className="ds-booking__line">
          <span className="ds-booking__line-label">Cleaning fee</span>
          <span>$200</span>
        </div>
        <div className="ds-booking__line">
          <span className="ds-booking__line-label">Service fee</span>
          <span>$0</span>
        </div>
        <div className="ds-booking__divider" />
        <div className="ds-booking__line ds-booking__line--total">
          <span className="ds-booking__line-label">Total before taxes</span>
          <span>$2,200</span>
        </div>
      </div>
    </div>
  );
}

/* ── Card 6: Order Summary / Price Details Card ── */
export function OrderSummaryCard() {
  return (
    <div className="ds-card ds-card--order" data-testid="ds-order-card">
      <div className="ds-order__listing">
        <div className="ds-order__thumb" />
        <div className="ds-order__listing-info">
          <div className="ds-order__listing-type">Entire cabin</div>
          <div className="ds-order__listing-name">Bunker Pines Cabin (Close to Hot Tub, Wood Stov...</div>
          <div className="ds-order__listing-rating"><StarIcon /> 4.95 (110 reviews) · Superhost</div>
        </div>
      </div>

      <div className="ds-order__divider" />
      <div className="ds-order__aircover">
        Your booking is protected by <span className="ds-order__air">air</span><span className="ds-order__cover">cover</span>
      </div>

      <div className="ds-order__divider" />
      <div className="ds-order__heading">Price details</div>

      <div className="ds-order__breakdown">
        <div className="ds-order__line">
          <span className="ds-order__line-label">$500 x 5 nights</span>
          <span>$2,500</span>
        </div>
        <div className="ds-order__line">
          <span className="ds-order__line-label">Long stay discount</span>
          <span className="ds-order__line-discount">-$300</span>
        </div>
        <div className="ds-order__line">
          <span className="ds-order__line-label">Cleaning fee</span>
          <span>$200</span>
        </div>
        <div className="ds-order__line">
          <span className="ds-order__line-label">Service fee</span>
          <span>$0</span>
        </div>
        <div className="ds-order__divider" />
        <div className="ds-order__line ds-order__line--total">
          <span className="ds-order__line-label">Total (USD)</span>
          <span>$2,400</span>
        </div>
      </div>
    </div>
  );
}

/* ── Host Profile Card ── */
export function HostCard() {
  return (
    <div className="ds-card ds-card--host" data-testid="ds-host-card">
      <div className="ds-host__avatar">
        <div className="ds-host__avatar-circle" />
        <div className="ds-host__name">Jaru</div>
      </div>
      <div className="ds-host__stats">
        <div className="ds-host__stat">
          <span className="ds-host__stat-value">606</span>
          <span className="ds-host__stat-label">Reviews</span>
        </div>
        <div className="ds-host__divider" />
        <div className="ds-host__stat">
          <span className="ds-host__stat-value">4.95</span>
          <span className="ds-host__stat-label">Rating</span>
        </div>
        <div className="ds-host__divider" />
        <div className="ds-host__stat">
          <span className="ds-host__stat-value">1</span>
          <span className="ds-host__stat-label">Year hosting</span>
        </div>
      </div>
    </div>
  );
}
