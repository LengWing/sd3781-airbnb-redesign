# Spec: Airbnb

## User stories

### Story 1 — View listing details (Priority: P1)

As a guest, I want to see full details of a listing so that I can decide whether to book it.

Why P1: The documents describe a detailed listing page with photos, description, reviews, and host info as the core content.

Acceptance scenarios:

1. Given I am on the listing detail page, When I look at the page, Then I see the listing title "Small Cozy Room - Cafe Stay above Yellow Halo", a 5-photo gallery, stay overview, booking card, guest reviews, and host info.
2. Given I am on the listing detail page, When I look at the booking card, Then I see the price "$440 night", rating "★ 4.89 (237 reviews)", check-in and checkout dates, guest count, a "Reserve" button, and a price breakdown.
3. Given I am on the listing detail page, When I look at the reviews section, Then I see filter pills ("5 star", "4 star", "3 star", "2 star", "1 star") and 6 review cards in a 2-column grid with a "Show more >" button.
4. Given I am on the listing detail page, When I look at the host section, Then I see the host avatar, name "Jaru", "806 Reviews", "4.95 Rating", "1 Year hosting", superhost badge, description, host details, and a "Message host" button.

### Story 2 — Browse listings on the home page (Priority: P1)

As a guest, I want to browse available listings on the home page so that I can find a place to stay.

Why P1: The home page has a header, hero search, category tabs, stay cards grid, and footer.

Acceptance scenarios:

1. Given I visit the home page, When I look at the page, Then I see a header with search, a hero search section, category tabs, a grid of stay cards, and a footer.

### Story 3 — Search for listings (Priority: P1)

As a guest, I want to search for listings so that I can find stays matching my criteria.

Why P1: The search bar in the header implies a search flow leading to a search results page.

Acceptance scenarios:

1. Given I am on any page, When I use the search bar, Then I go to the search results page (/search).

### Story 4 — Reserve a listing (Priority: P2)

As a guest, I want to reserve a listing so that I can book my stay.

Acceptance scenarios:

1. Given I am on the listing detail page, When I click "Reserve", Then I go to /booking.

## Edge cases

- [NEEDS CLARIFICATION: What happens when reviews are empty or there are no reviews matching a star filter?]
- [NEEDS CLARIFICATION: What happens when the listing photos are not available?]

## Functional requirements

- FR-001: The site MUST display a listing detail page with photos, description, reviews, host info, and a booking card.
- FR-002: Users MUST be able to navigate from the listing detail page to the booking page via the "Reserve" button.
- FR-003: Users MUST be able to filter reviews by star rating (5 star to 1 star).
- FR-004: The header MUST include a logo linking to /, a compact search bar, and navigation links ("Become a host", globe icon, user menu).
- FR-005: The "Show more >" button and "Message host" button are placeholder buttons (nothing happens when clicked).

## Key entities

- Listing: title, subtitle, location, price, rating, review count, photos, description, amenities
- Review: guest name, star rating, review text
- Host: name, avatar, review count, rating, hosting duration, superhost status, response rate, response time

## Success criteria

- SC-001: A guest can view a listing and click Reserve to reach the booking page

## Clarifications

### Session 2026-12-02

- Q: What is the name of the project? → A: Airbnb (chosen in chat)
- Q: What is the project in one sentence? → A: An accommodation booking site for finding and reserving stays (chosen in chat)
- Q: Who are the main users? → A: Travelers looking for places to stay (chosen in chat)
- Q: What do they want to do? → A: Browse listings, read reviews, and book accommodations (chosen in chat)
- Q: What are 3–5 principles? → A: Clean design, Trustworthy, Guest-focused (chosen in chat)
- Q: What is the voice and tone? → A: Friendly, clear, and welcoming (chosen in chat)
- Q: What are the mood words? → A: Clean, warm, trustworthy (chosen in chat)
- Q: What is out of scope? → A: Host signup and listing management (chosen in chat)
- Q: What sections and content are on the home page? → A: Header, hero search, category tabs, stay cards grid, footer (chosen in chat)
- Q: How will you know the website works? → A: A guest can view a listing and click Reserve to reach the booking page (chosen in chat)
- Q: No kit part for photo gallery: build one from Figma, or leave it out? → A: Build a Gallery part from Figma (chosen in chat)
- Q: What are pages 3–4? → A: Booking page (/booking) and Search results page (/search) (chosen in chat)
- Q: What is the home page title? → A: Airbnb | Vacation rentals, cabins, beach houses, & more (chosen in chat)
- Q: What categories appear in the category tabs on the home page? → A: User will send a Figma link for the home page (chosen in chat)
- Q: What does the booking page (/booking) show? → A: Booking summary with trip details, price breakdown, and a confirm button (chosen in chat)
- Q: What does the search results page (/search) show? → A: A map + listing cards grid with filters (chosen in chat)
- Q: What is the booking page title? → A: Confirm and pay - Airbnb (chosen in chat)
- Q: What is the search results page title? → A: Airbnb | Search results (chosen in chat)
- Q: The search page needs a map. No kit part exists for it. What should we do? → A: Build a Map part from Figma (chosen in chat)
