import "./Navbar.css";

const AirbnbLogo = () => (
  <svg width="30" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 1C13.1 1 10.6 3.1 8.8 6.8L3.1 18.8C1.7 21.8 1.5 24.4 2.6 26.6C3.7 28.8 6 30.2 8.7 30.2C11.4 30.2 13.9 28.8 16 26.5C18.1 28.8 20.6 30.2 23.3 30.2C26 30.2 28.3 28.8 29.4 26.6C30.5 24.4 30.3 21.8 28.9 18.8L23.2 6.8C21.4 3.1 18.9 1 16 1ZM16 24.1C14.1 21.9 13 19.8 13 18C13 16.3 14.3 15 16 15C17.7 15 19 16.3 19 18C19 19.8 17.9 21.9 16 24.1ZM27.3 25.5C26.6 27 25.1 27.9 23.3 27.9C21.2 27.9 19.2 26.8 17.4 24.8C19.8 22.1 21.2 19.7 21.2 18C21.2 15.1 18.9 12.8 16 12.8C13.1 12.8 10.8 15.1 10.8 18C10.8 19.7 12.2 22.1 14.6 24.8C12.8 26.8 10.8 27.9 8.7 27.9C6.9 27.9 5.4 27 4.7 25.5C3.9 24 4.1 22 5.2 19.7L10.9 7.7C12.3 4.8 14.1 3.3 16 3.3C17.9 3.3 19.7 4.8 21.1 7.7L26.8 19.7C27.9 22 28.1 24 27.3 25.5Z" fill="#FF385C"/>
  </svg>
);

const GlobeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="9" cy="9" r="7.5" stroke="#222222" strokeWidth="1.5"/>
    <ellipse cx="9" cy="9" rx="3.5" ry="7.5" stroke="#222222" strokeWidth="1.5"/>
    <line x1="1.5" y1="9" x2="16.5" y2="9" stroke="#222222" strokeWidth="1.5"/>
  </svg>
);

const MenuIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="2" y1="4" x2="14" y2="4" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="2" y1="8" x2="14" y2="8" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="2" y1="12" x2="14" y2="12" stroke="#222222" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

import { SearchBar } from "./SearchBar";

export function Navbar() {
  return (
    <nav className="ds-navbar" data-testid="ds-navbar">
      {/* Left: Brand Logo */}
      <div className="ds-navbar__brand">
        <AirbnbLogo />
        <span className="ds-navbar__wordmark">airbnb</span>
      </div>

      {/* Center: Compact Search Pill */}
      <div className="ds-navbar__search">
        <SearchBar variant="compact" />
      </div>

      {/* Right: Actions */}
      <div className="ds-navbar__actions">
        <a href="#" className="ds-navbar__host-link">Become a Host</a>
        <button className="ds-navbar__globe" type="button" aria-label="Language">
          <GlobeIcon />
        </button>
        <div className="ds-navbar__profile">
          <MenuIcon />
          <div className="ds-navbar__avatar">
            <svg viewBox="0 0 32 32" className="ds-navbar__avatar-icon">
              <path d="M16 .7C7.56.7.7 7.56.7 16S7.56 31.3 16 31.3 31.3 24.44 31.3 16 24.44.7 16 .7zm0 28c-4.02 0-7.6-1.88-9.93-4.81a12.43 12.43 0 0 1 6.45-4.4A6.5 6.5 0 0 1 9.5 14a6.5 6.5 0 0 1 13 0 6.51 6.51 0 0 1-3.02 5.5 12.42 12.42 0 0 1 6.45 4.4A12.67 12.67 0 0 1 16 28.7z" fill="#FFFFFF"/>
            </svg>
            <span className="ds-navbar__avatar-dot" />
          </div>
        </div>
      </div>
    </nav>
  );
}
