import { TabGroup } from "../../src/components/TabGroup/TabGroup";
import { SearchBar } from "../../src/components/Navigation/SearchBar";
import { StayCard } from "../../src/components/StayCard/StayCard";
import { ReservationCard } from "../../src/components/CalloutCard/CalloutCard";
import "./HomePage.css";

// Reservation data
const reservations = [
  {
    image: "/images/Tiny house.png",
    title: "tiny house",
    status: "CANCELED" as const,
    code: "GFGUJXBYT7G",
  },
  {
    image: "/images/Tiny farm.png",
    title: "tiny farm",
    status: "CANCELED" as const,
    code: "XMPQKAPZ6D",
  },
];

// Beach stays data
const beachStays = [
  {
    image: "/images/stay in balik 1.png",
    title: "Wooden Villa",
    rating: "4.91 (484)",
    location: "Room in Tampaksiring, Indonesia",
    dates: "Apr 17 – 22",
    price: "$150 night",
  },
  {
    image: "/images/Hawaii1.png",
    title: "Holomakai North shore ocean view",
    rating: "4.95",
    location: "Haleiwa, Hawaii",
    dates: "May 10 – 15",
    price: "$412.87 night",
  },
  {
    image: "/images/stay in bali 3.png",
    title: "Beachfront bungalow",
    rating: "4.93 (267)",
    location: "Seminyak, Bali",
    dates: "Jun 12 – 17",
    price: "$220 night",
  },
  {
    image: "/images/Hawaii2.png",
    title: "Ocean view retreat",
    rating: "4.88 (156)",
    location: "Kailua, Hawaii",
    dates: "Jul 8 – 13",
    price: "$385 night",
  },
];

// Mountain stays data
const mountainStays = [
  {
    image: "/images/snow1.png",
    title: "Charm apartment with sauna",
    rating: "4.99 (303)",
    location: "Mountain View, Colorado",
    dates: "Dec 15 – 20",
    price: "$150 night",
  },
  {
    image: "/images/snow2.png",
    title: "Cozy ski lodge",
    rating: "4.95 (218)",
    location: "Aspen, Colorado",
    dates: "Jan 5 – 10",
    price: "$280 night",
  },
  {
    image: "/images/snow3.png",
    title: "Alpine chalet with hot tub",
    rating: "4.97 (156)",
    location: "Whistler, Canada",
    dates: "Feb 1 – 6",
    price: "$320 night",
  },
  {
    image: "/images/snow4.png",
    title: "Mountain retreat",
    rating: "4.92 (89)",
    location: "Park City, Utah",
    dates: "Mar 10 – 15",
    price: "$195 night",
  },
];

// Bali stays data
const baliStays = [
  {
    image: "/images/stay in balik 1.png",
    title: "Wooden Villa",
    rating: "4.91 (484)",
    location: "Room in Tampaksiring, Indonesia",
    dates: "Apr 17 – 22",
    price: "$150 night",
  },
  {
    image: "/images/stay in bali 2.png",
    title: "Tropical paradise",
    rating: "4.88 (312)",
    location: "Ubud, Bali",
    dates: "May 5 – 10",
    price: "$180 night",
  },
  {
    image: "/images/stay in bali 3.png",
    title: "Beachfront bungalow",
    rating: "4.93 (267)",
    location: "Seminyak, Bali",
    dates: "Jun 12 – 17",
    price: "$220 night",
  },
  {
    image: "/images/stay in bali 4.png",
    title: "Rice terrace view",
    rating: "4.96 (198)",
    location: "Tegallalang, Bali",
    dates: "Jul 8 – 13",
    price: "$165 night",
  },
];

// Kyoto stays data
const kyotoStays = [
  {
    image: "/images/kyoto1.png",
    title: "Traditional machiya",
    rating: "4.94 (276)",
    location: "Gion, Kyoto",
    dates: "Oct 1 – 6",
    price: "$210 night",
  },
  {
    image: "/images/kaoto 2.png",
    title: "Zen garden house",
    rating: "4.97 (189)",
    location: "Arashiyama, Kyoto",
    dates: "Nov 15 – 20",
    price: "$245 night",
  },
  {
    image: "/images/kyoto3.png",
    title: "Modern Japanese home",
    rating: "4.91 (145)",
    location: "Higashiyama, Kyoto",
    dates: "Dec 5 – 10",
    price: "$195 night",
  },
  {
    image: "/images/kyoto4.png",
    title: "Temple view apartment",
    rating: "4.89 (203)",
    location: "Fushimi, Kyoto",
    dates: "Jan 20 – 25",
    price: "$175 night",
  },
];

export function Home() {
  return (
    <div className="ds-home">
      {/* Header - Solid white bar at top */}
      <header className="ds-home__header">
        <div className="ds-home__logo">
          <svg width="30" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 1C13.1 1 10.6 3.1 8.8 6.8L3.1 18.8C1.7 21.8 1.5 24.4 2.6 26.6C3.7 28.8 6 30.2 8.7 30.2C11.4 30.2 13.9 28.8 16 26.5C18.1 28.8 20.6 30.2 23.3 30.2C26 30.2 28.3 28.8 29.4 26.6C30.5 24.4 30.3 21.8 28.9 18.8L23.2 6.8C21.4 3.1 18.9 1 16 1ZM16 24.1C14.1 21.9 13 19.8 13 18C13 16.3 14.3 15 16 15C17.7 15 19 16.3 19 18C19 19.8 17.9 21.9 16 24.1ZM27.3 25.5C26.6 27 25.1 27.9 23.3 27.9C21.2 27.9 19.2 26.8 17.4 24.8C19.8 22.1 21.2 19.7 21.2 18C21.2 15.1 18.9 12.8 16 12.8C13.1 12.8 10.8 15.1 10.8 18C10.8 19.7 12.2 22.1 14.6 24.8C12.8 26.8 10.8 27.9 8.7 27.9C6.9 27.9 5.4 27 4.7 25.5C3.9 24 4.1 22 5.2 19.7L10.9 7.7C12.3 4.8 14.1 3.3 16 3.3C17.9 3.3 19.7 4.8 21.1 7.7L26.8 19.7C27.9 22 28.1 24 27.3 25.5Z" fill="#D03660"/>
          </svg>
          <span className="ds-home__wordmark">airbnb</span>
        </div>
        <div className="ds-home__header-actions">
          <a href="#" className="ds-home__host-link" onClick={(e) => e.preventDefault()}>Become a host</a>
          <button className="ds-home__globe-btn" type="button" aria-label="Language">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="9" cy="9" r="7.5" stroke="#222222" strokeWidth="1.5"/>
              <ellipse cx="9" cy="9" rx="3.5" ry="7.5" stroke="#222222" strokeWidth="1.5"/>
              <line x1="1.5" y1="9" x2="16.5" y2="9" stroke="#222222" strokeWidth="1.5"/>
            </svg>
          </button>
          <div className="ds-home__profile-menu">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="2" y1="4" x2="14" y2="4" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2" y1="8" x2="14" y2="8" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2" y1="12" x2="14" y2="12" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div className="ds-home__avatar">
              <svg viewBox="0 0 32 32" className="ds-home__avatar-icon">
                <path d="M16 .7C7.56.7.7 7.56.7 16S7.56 31.3 16 31.3 31.3 24.44 31.3 16 24.44.7 16 .7zm0 28c-4.02 0-7.6-1.88-9.93-4.81a12.43 12.43 0 0 1 6.45-4.4A6.5 6.5 0 0 1 9.5 14a6.5 6.5 0 0 1 13 0 6.51 6.51 0 0 1-3.02 5.5 12.42 12.42 0 0 1 6.45 4.4A12.67 12.67 0 0 1 16 28.7z" fill="#717171"/>
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="ds-home__hero">
        <img className="ds-home__hero-image" src="/images/Main-window.png" alt="Hero background" />
        <div className="ds-home__hero-overlay">
          {/* Hero Content */}
          <div className="ds-home__hero-content">
            <h1 className="ds-home__hero-title">
              <span>Start Your Trip With</span>
              <span>Airbnb</span>
            </h1>

            {/* Tab Group */}
            <div className="ds-home__tab-group">
              <TabGroup />
            </div>

            {/* Search Bar */}
            <div className="ds-home__search-bar">
              <SearchBar variant="expanded-large" />
            </div>
          </div>
        </div>
      </section>

      {/* Your Reservations Section */}
      <section className="ds-home__reservations">
        <div className="ds-home__reservations-grid">
          {reservations.map((reservation, index) => (
            <ReservationCard
              key={index}
              title={reservation.title}
              status={reservation.status}
              code={reservation.code}
              image={reservation.image}
            />
          ))}
        </div>
      </section>

      {/* Beach Banner - Full Bleed Left */}
      <section className="ds-home__banner ds-home__banner--fullbleed">
        <div className="ds-home__banner-image-wrapper">
          <img className="ds-home__banner-image" src="/images/sea.png" alt="Beach winter escape" />
        </div>
        <div className="ds-home__banner-content">
          <h2 className="ds-home__banner-title">Say Goodbye to the Cold: Top Winter Escape Stays</h2>
          <p className="ds-home__banner-description">
            Dreaming of a winter where you don't need a heavy puffy jacket? We've picked the perfect warm destinations for winter travel. Enjoy breathtaking ocean views, glorious sunshine, and amazing stays. Treat yourself to a spontaneous warm winter getaway!
          </p>
        </div>
      </section>

      {/* Beach Stay List */}
      <section className="ds-home__section">
        <div className="ds-home__section-header">
          <a href="#" className="ds-home__link" onClick={(e) => e.preventDefault()}>Show more &gt;</a>
        </div>
        <div className="ds-home__grid">
          {beachStays.map((stay, index) => (
            <StayCard key={index} {...stay} onClick={() => { window.location.href = "/listing-detail"; }} />
          ))}
        </div>
      </section>

      {/* Mountain Banner - Full Bleed Left */}
      <section className="ds-home__banner ds-home__banner--fullbleed">
        <div className="ds-home__banner-image-wrapper">
          <img className="ds-home__banner-image" src="/images/Mainsnow.png" alt="Mountain winter stays" />
        </div>
        <div className="ds-home__banner-content">
          <h2 className="ds-home__banner-title">Hit the Slopes: Top Winter Mountain Stays</h2>
          <p className="ds-home__banner-description">
            Ready for the snow season? Discover cozy mountain retreats with stunning views, hot tubs, and easy access to the best ski resorts.
          </p>
        </div>
      </section>

      {/* Winter Mountain List */}
      <section className="ds-home__section">
        <div className="ds-home__section-header">
          <a href="#" className="ds-home__link" onClick={(e) => e.preventDefault()}>Show more &gt;</a>
        </div>
        <div className="ds-home__grid">
          {mountainStays.map((stay, index) => (
            <StayCard key={index} {...stay} onClick={() => { window.location.href = "/listing-detail"; }} />
          ))}
        </div>
      </section>

      {/* Bali List */}
      <section className="ds-home__section">
        <div className="ds-home__section-header">
          <a href="#" className="ds-home__link" onClick={(e) => e.preventDefault()}>Stay in Bali &gt;</a>
        </div>
        <div className="ds-home__grid">
          {baliStays.map((stay, index) => (
            <StayCard key={index} {...stay} onClick={() => { window.location.href = "/listing-detail"; }} />
          ))}
        </div>
      </section>

      {/* Kyoto List */}
      <section className="ds-home__section">
        <div className="ds-home__section-header">
          <a href="#" className="ds-home__link" onClick={(e) => e.preventDefault()}>Homes in Kyoto &gt;</a>
        </div>
        <div className="ds-home__grid">
          {kyotoStays.map((stay, index) => (
            <StayCard key={index} {...stay} onClick={() => { window.location.href = "/listing-detail"; }} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="ds-home__footer">
        <img className="ds-home__footer-image" src="/images/footer area.png" alt="Footer" />
      </footer>
    </div>
  );
}

export default Home;
