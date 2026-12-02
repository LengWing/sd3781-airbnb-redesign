import "./SearchBar.css";

export type SearchBarVariant = "compact" | "expanded-medium" | "expanded-large";

export interface SearchBarProps {
  variant?: SearchBarVariant;
}

const SearchIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
    <line x1="11" y1="11" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export function SearchBar({ variant = "compact" }: SearchBarProps) {
  if (variant === "compact") {
    return (
      <div className="ds-search ds-search--compact" data-testid="ds-search-bar">
        <div className="ds-search__fields">
          <span className="ds-search__field">Anywhere</span>
          <div className="ds-search__divider" />
          <span className="ds-search__field">Any week</span>
          <div className="ds-search__divider" />
          <span className="ds-search__field ds-search__field--muted">Add guests</span>
        </div>
        <button className="ds-search__button ds-search__button--sm" type="button" aria-label="Search">
          <SearchIcon size={14} />
        </button>
      </div>
    );
  }

  if (variant === "expanded-medium") {
    return (
      <div className="ds-search ds-search--expanded-md" data-testid="ds-search-bar">
        <div className="ds-search__fields">
          <div className="ds-search__section">
            <span className="ds-search__label">Where</span>
            <span className="ds-search__value ds-search__value--muted">Search destinations</span>
          </div>
          <div className="ds-search__divider-lg" />
          <div className="ds-search__section">
            <span className="ds-search__label">Check-in</span>
            <span className="ds-search__value ds-search__value--muted">Add dates</span>
          </div>
          <div className="ds-search__divider-lg" />
          <div className="ds-search__section">
            <span className="ds-search__label">Check-out</span>
            <span className="ds-search__value ds-search__value--muted">Add dates</span>
          </div>
          <div className="ds-search__divider-lg" />
          <div className="ds-search__section">
            <span className="ds-search__label">Who</span>
            <span className="ds-search__value ds-search__value--muted">Add guests</span>
          </div>
        </div>
        <button className="ds-search__button ds-search__button--md" type="button" aria-label="Search">
          <SearchIcon size={16} />
        </button>
      </div>
    );
  }

  // expanded-large
  return (
    <div className="ds-search ds-search--expanded-lg" data-testid="ds-search-bar">
      <div className="ds-search__fields">
        <div className="ds-search__section">
          <span className="ds-search__label">Where</span>
          <span className="ds-search__value ds-search__value--muted">Search destinations</span>
        </div>
        <div className="ds-search__divider-lg" />
        <div className="ds-search__section">
          <span className="ds-search__label">Check-in</span>
          <span className="ds-search__value ds-search__value--muted">Add dates</span>
        </div>
        <div className="ds-search__divider-lg" />
        <div className="ds-search__section">
          <span className="ds-search__label">Check-out</span>
          <span className="ds-search__value ds-search__value--muted">Add dates</span>
        </div>
        <div className="ds-search__divider-lg" />
        <div className="ds-search__section">
          <span className="ds-search__label">Who</span>
          <span className="ds-search__value ds-search__value--muted">Add guests</span>
        </div>
      </div>
      <button className="ds-search__button ds-search__button--lg" type="button" aria-label="Search">
        <SearchIcon size={18} />
      </button>
    </div>
  );
}
