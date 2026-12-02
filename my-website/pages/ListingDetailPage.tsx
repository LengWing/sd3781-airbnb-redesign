import { useState } from "react";
import { Button } from "../../src/components/Button/Button";
import { Badge } from "../../src/components/Badge/Badge";
import { Tag } from "../../src/components/Tag/Tag";
import { RatingBreakdown } from "../../src/components/RatingBreakdown/RatingBreakdown";
import { ReviewCard } from "../../src/components/ReviewCard/ReviewCard";
import { Card } from "../../src/components/Card/Card";
import "./ListingDetailPage.css";

// Review data
const reviews = [
  { name: "Rowena", date: "January 2023", comment: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee." },
  { name: "Mark", date: "December 2022", comment: "The farm was a great place to stay. The cabin was cozy, clean, and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." },
  { name: "Chloe", date: "November 2022", comment: "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." },
  { name: "David", date: "October 2022", comment: "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." },
  { name: "Sarah", date: "September 2022", comment: "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." },
  { name: "James", date: "August 2022", comment: "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." },
];

const ratingBreakdown = [
  { label: "Cleanliness", score: 4.9 },
  { label: "Accuracy", score: 4.8 },
  { label: "Communication", score: 4.8 },
  { label: "Location", score: 4.5 },
  { label: "Check-in", score: 4.6 },
  { label: "Value", score: 4.8 },
];

const starFilters = ["5 star", "4 star", "3 star", "2 star", "1 star"];

export function ListingDetail() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredReviews = activeFilter
    ? reviews.filter((_, i) => {
        const starMap: Record<string, number> = { "5 star": 0, "4 star": 1, "3 star": 2, "2 star": 3, "1 star": 4 };
        return i === starMap[activeFilter];
      })
    : reviews;

  return (
    <div className="ds-listing-detail">
      {/* Header */}
      <header className="ds-listing-detail__header">
        <a href="/" className="ds-listing-detail__logo">
          <svg width="30" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 1C13.1 1 10.6 3.1 8.8 6.8L3.1 18.8C1.7 21.8 1.5 24.4 2.6 26.6C3.7 28.8 6 30.2 8.7 30.2C11.4 30.2 13.9 28.8 16 26.5C18.1 28.8 20.6 30.2 23.3 30.2C26 30.2 28.3 28.8 29.4 26.6C30.5 24.4 30.3 21.8 28.9 18.8L23.2 6.8C21.4 3.1 18.9 1 16 1ZM16 24.1C14.1 21.9 13 19.8 13 18C13 16.3 14.3 15 16 15C17.7 15 19 16.3 19 18C19 19.8 17.9 21.9 16 24.1ZM27.3 25.5C26.6 27 25.1 27.9 23.3 27.9C21.2 27.9 19.2 26.8 17.4 24.8C19.8 22.1 21.2 19.7 21.2 18C21.2 15.1 18.9 12.8 16 12.8C13.1 12.8 10.8 15.1 10.8 18C10.8 19.7 12.2 22.1 14.6 24.8C12.8 26.8 10.8 27.9 8.7 27.9C6.9 27.9 5.4 27 4.7 25.5C3.9 24 4.1 22 5.2 19.7L10.9 7.7C12.3 4.8 14.1 3.3 16 3.3C17.9 3.3 19.7 4.8 21.1 7.7L26.8 19.7C27.9 22 28.1 24 27.3 25.5Z" fill="#D03660"/>
          </svg>
          <span className="ds-listing-detail__wordmark">airbnb</span>
        </a>
        <div className="ds-listing-detail__header-actions">
          <a href="#" className="ds-listing-detail__host-link" onClick={(e) => e.preventDefault()}>Become a host</a>
          <button className="ds-listing-detail__globe-btn" type="button" aria-label="Language">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="9" cy="9" r="7.5" stroke="#222222" strokeWidth="1.5"/>
              <ellipse cx="9" cy="9" rx="3.5" ry="7.5" stroke="#222222" strokeWidth="1.5"/>
              <line x1="1.5" y1="9" x2="16.5" y2="9" stroke="#222222" strokeWidth="1.5"/>
            </svg>
          </button>
          <div className="ds-listing-detail__profile-menu">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="2" y1="4" x2="14" y2="4" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2" y1="8" x2="14" y2="8" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2" y1="12" x2="14" y2="12" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div className="ds-listing-detail__avatar">
              <svg viewBox="0 0 32 32" className="ds-listing-detail__avatar-icon">
                <path d="M16 .7C7.56.7.7 7.56.7 16S7.56 31.3 16 31.3 31.3 24.44 31.3 16 24.44.7 16 .7zm0 28c-4.02 0-7.6-1.88-9.93-4.81a12.43 12.43 0 0 1 6.45-4.4A6.5 6.5 0 0 1 9.5 14a6.5 6.5 0 0 1 13 0 6.51 6.51 0 0 1-3.02 5.5 12.42 12.42 0 0 1 6.45 4.4A12.67 12.67 0 0 1 16 28.7z" fill="#717171"/>
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Listing Title */}
      <section className="ds-listing-detail__title-section">
        <h1 className="ds-listing-detail__title">Small Cozy Room - Cafe Stay above Yellow Halo</h1>
      </section>

      {/* Photo Gallery */}
      <section className="ds-listing-detail__gallery">
        <img src="/images/Thai-1.png" alt="Main window view of the cafe stay" className="ds-listing-detail__gallery-main" />
        <img src="/images/Thai-2.png" alt="Cafe interior photo 1" />
        <img src="/images/Thai-3.png" alt="Cafe interior photo 2" />
        <img src="/images/Thai-4.png" alt="Cafe interior photo 3" />
        <img src="/images/Thai-5.png" alt="Cafe interior photo 4" />
      </section>

      {/* Stay Overview & Booking Card */}
      <section className="ds-listing-detail__overview">
        <div className="ds-listing-detail__overview-left">
          <div className="ds-listing-detail__subtitle-group">
            <h2 className="ds-listing-detail__subtitle">Room in Pattaya, Thailand</h2>
            <p className="ds-listing-detail__details">1 bed · Private attached bathroom</p>
          </div>

          <div className="ds-listing-detail__favourite-card">
            <img src="/icons/Frame 5.svg" alt="Guest favourite" className="ds-listing-detail__favourite-badge-img" />
            <p className="ds-listing-detail__favourite-description">One of the most loved homes on Airbnb, according to guests</p>
            <div className="ds-listing-detail__favourite-rating">
              <span className="ds-listing-detail__favourite-score">4.23</span>
              <div className="ds-listing-detail__favourite-stars">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} width="10" height="10" viewBox="0 0 12 12" fill="#222222" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 0L7.5 4.5L12 4.5L8.5 7.5L10 12L6 9L2 12L3.5 7.5L0 4.5L4.5 4.5L6 0Z"/>
                  </svg>
                ))}
              </div>
            </div>
            <div className="ds-listing-detail__favourite-reviews">
              <span className="ds-listing-detail__favourite-count">403</span>
              <span className="ds-listing-detail__favourite-label">Reviews</span>
            </div>
          </div>

          <div className="ds-listing-detail__interior-rating">
            <div className="ds-listing-detail__interior-left">
              <img src="/images/Thai-6.png" alt="Bedroom interior photo" className="ds-listing-detail__interior-bedroom" />
            </div>
            <div className="ds-listing-detail__interior-right">
              <img src="/images/Thai-7.png" alt="Dining and kitchen interior photo" className="ds-listing-detail__interior-dining" />
              <div className="ds-listing-detail__rating-breakdown-compact">
                <RatingBreakdown ratings={ratingBreakdown} />
              </div>
            </div>
          </div>

          <div className="ds-listing-detail__about">
            <h2 className="ds-listing-detail__about-heading">About this space</h2>
            <p className="ds-listing-detail__about-text">
              Each room has a cozy bed, designed like a train berth. Each is 10×60cm with a fan.
            </p>
            <p className="ds-listing-detail__about-text">
              The café and cozy shop is open for comfortable stays above Yellow Halo Café — perfect for travelers who relax and enjoy a coffee and a snack.
            </p>
            <p className="ds-listing-detail__about-text">
              Enjoy a relaxed stay, and start your day with great coffee and pastry just downstairs.
            </p>
            <p className="ds-listing-detail__about-text">
              The building itself was once a traditional Thai shophouse. Now carefully renovated into a cozy stay, while preserving some of its original character and charm.
            </p>
          </div>
        </div>

        <div className="ds-listing-detail__overview-right">
          <div className="ds-listing-detail__booking-card">
              <div className="ds-listing-detail__booking-header">
                <div className="ds-listing-detail__booking-price">
                  <span className="ds-listing-detail__price-old">$500</span>
                  <span className="ds-listing-detail__price-new">$440 night</span>
                </div>
                <div className="ds-listing-detail__booking-rating">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="#222222" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 0L7.5 4.5L12 4.5L8.5 7.5L10 12L6 9L2 12L3.5 7.5L0 4.5L4.5 4.5L6 0Z"/>
                  </svg>
                  <span>4.89 (237 reviews)</span>
                </div>
              </div>

              <div className="ds-listing-detail__booking-dates">
                <div className="ds-listing-detail__date-field">
                  <label>Check-in</label>
                  <span>22/11/2025</span>
                </div>
                <div className="ds-listing-detail__date-field">
                  <label>Checkout</label>
                  <span>27/11/2025</span>
                </div>
                <div className="ds-listing-detail__date-field">
                  <label>Guests</label>
                  <span>1 guest</span>
                </div>
              </div>

              <Button variant="primary" onClick={() => { alert("Reservation confirmed! (placeholder)"); }}>Reserve</Button>
              <p className="ds-listing-detail__booking-note">You won't be charged yet</p>

              <div className="ds-listing-detail__price-breakdown">
                <div className="ds-listing-detail__price-row">
                  <span>$440 x 5 nights</span>
                  <span>$2,200</span>
                </div>
                <div className="ds-listing-detail__price-row">
                  <span>Long stay discount</span>
                  <span>-$200</span>
                </div>
                <div className="ds-listing-detail__price-row">
                  <span>Cleaning fee</span>
                  <span>$400</span>
                </div>
                <div className="ds-listing-detail__price-row">
                  <span>Service fee</span>
                  <span>$0</span>
                </div>
                <div className="ds-listing-detail__price-row ds-listing-detail__price-total">
                  <span>Total before taxes</span>
                  <span>$2,400</span>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* Reviews Section */}
      <section className="ds-listing-detail__reviews">
        <h2 className="ds-listing-detail__reviews-heading">Guests mention</h2>
        <div className="ds-listing-detail__star-filters">
          {starFilters.map((filter) => (
            <Tag
              key={filter}
              tone={activeFilter === filter ? "info" : "neutral"}
              className="ds-listing-detail__filter-tag"
              onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
            >
              {filter}
            </Tag>
          ))}
        </div>
        <div className="ds-listing-detail__reviews-grid">
          {filteredReviews.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </div>
        <Button variant="secondary" onClick={() => {}}>Show more &gt;</Button>
      </section>

      {/* Meet Your Host */}
      <section className="ds-listing-detail__host">
        <h2 className="ds-listing-detail__host-heading">Meet your host</h2>
        <div className="ds-listing-detail__host-content">
          <div className="ds-listing-detail__host-card">
            <div className="ds-listing-detail__host-card-left">
              <img src="/images/photohost.png" alt="Host Jaru avatar" className="ds-listing-detail__host-avatar" />
              <h3 className="ds-listing-detail__host-name">Jaru</h3>
            </div>
            <div className="ds-listing-detail__host-card-right">
              <div className="ds-listing-detail__host-stat">
                <span className="ds-listing-detail__host-stat-value">606</span>
                <span className="ds-listing-detail__host-stat-label">Reviews</span>
              </div>
              <div className="ds-listing-detail__host-stat">
                <span className="ds-listing-detail__host-stat-value">4.95</span>
                <span className="ds-listing-detail__host-stat-label">Rating</span>
              </div>
              <div className="ds-listing-detail__host-stat ds-listing-detail__host-stat--last">
                <span className="ds-listing-detail__host-stat-value">1</span>
                <span className="ds-listing-detail__host-stat-label">Year hosting</span>
              </div>
            </div>
          </div>
          <div className="ds-listing-detail__host-info">
            <p className="ds-listing-detail__superhost">Jaru is a Superhost</p>
            <p className="ds-listing-detail__host-description">
              Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests.
            </p>
            <div className="ds-listing-detail__host-details">
              <h4>Host details</h4>
              <p>Response rate: 100%</p>
              <p>Responds within an hour</p>
            </div>
            <button className="ds-listing-detail__message-btn" type="button" onClick={() => {}}>Message Host</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="ds-listing-detail__footer">
        <img src="/images/footer area.png" alt="Footer area" className="ds-listing-detail__footer-image" />
      </footer>
    </div>
  );
}

export default ListingDetail;
