# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=335-2314
- Mood words: Clean, warm, trustworthy

### Token intent

- Main action: Primary color #D03660 (from: documents state "primary color #D03660 for the Airbnb logo and 'Reserve' button")
- Text: [NEEDS CLARIFICATION: What should text colors do? No text color guidance in the documents.]
- Notes from the documents: Follow existing Design System color tokens. Primary color #D03660.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation (Navbar, SearchBar) | Header with logo, search bar, nav links | Story 1, FR-004 |
| Image | Listing photos, host avatar, footer image | Story 1 |
| Card | Booking card, host card, review cards | Story 1 |
| Button | "Reserve", "Message host", "Show more >" | Story 1, Story 3, FR-002 |
| Badge | Guest favourite badge, Superhost badge | Story 1 |
| Tag | Star filter pills ("5 star" to "1 star") | Story 1, FR-003 |
| RatingBreakdown | Rating breakdown bars (Cleanliness, Accuracy, etc.) | Story 1 |
| ReviewCard | Guest review cards (Rowena, Mark, Chloe, David, Sarah, James) | Story 1 |
| Avatar | Host avatar picture | Story 1 |
| Gallery (build from Figma) | 5-photo grid (1 large + 4 smaller) on listing detail page | Story 1 |
| Map (build from Figma) | Map view on search results page | Story 3 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Airbnb | Vacation rentals, cabins, beach houses, & more | Browse available listings | Story 2 |
| ListingDetail | /listing-detail | Small Cozy Room - Cafe Stay above Yellow Halo | Show full details, guest reviews, host info, and booking options for a stay | Story 1, Story 3 |
| Booking | /booking | Confirm and pay - Airbnb | Booking summary with trip details, price breakdown, and a confirm button | Story 4 |
| Search | /search | Airbnb \| Search results | Map + listing cards grid with filters | Story 3 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation (Navbar, SearchBar) | Logo: "airbnb" · Search bar: "Anywhere" · "Any week" · "Add guests" · Right: "Become a host", globe icon, user menu |
| Hero search | [NEEDS CLARIFICATION: What does the hero search section look like? What copy does it show?] | [NEEDS CLARIFICATION] |
| Category tabs | TabGroup | [NEEDS CLARIFICATION: What categories are shown? User will send a Figma link for the home page.] |
| Stay cards grid | StayCard | [NEEDS CLARIFICATION: Which stay cards and what data do they show?] |
| Footer | Image | [NEEDS CLARIFICATION: What does the footer show?] |

#### ListingDetail (/listing-detail)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation (Navbar, SearchBar) | Logo: "airbnb" · Search bar: "Anywhere" · "Any week" · "Add guests" · Right: "Become a host", globe icon, user menu |
| Listing Title & Photo Gallery | Image, Gallery (build from Figma) | Title: "Small Cozy Room - Cafe Stay above Yellow Halo" · Photos: Main window photo + 4 cafe/interior photos |
| Stay Overview & Booking Card (2-column) | Card, Button, Badge, RatingBreakdown | Left: "Room in Pattaya, Thailand" · "1 bed · Private attached bathroom" · "Guest favourite" · "One of the most loved homes on Airbnb, according to guests" · "4.23" · "403 Reviews" · Rating bars: Cleanliness 4.9, Accuracy 4.8, Communication 4.8, Location 4.5, Check-in 4.6, Value 4.8 · "About this space" · Right: "$500" (strikethrough) "$440 night" · "★ 4.89 (237 reviews)" · Check-in "22/11/2025" · Checkout "27/11/2025" · Guests "1 guest" · "Reserve" · "You won't be charged yet" · "$440 x 5 nights" = "$2,200" · "Long stay discount" = "-$200" · "Cleaning fee" = "$400" · "Service fee" = "$0" · "Total before taxes" = "$2,400" |
| Guests mention (Reviews) | Tag, ReviewCard | Filter pills: "5 star", "4 star", "3 star", "2 star", "1 star" · 6 review cards (Rowena, Mark, Chloe, David, Sarah, James) · "Show more >" |
| Meet your host | Avatar, Card, Button | Host: "Jaru" · "806 Reviews" · "4.95 Rating" · "1 Year hosting" · "Jaru is a Superhost" · "Host details" · "Response rate: 100%" · "Responds within an hour" · "Message host" |
| Footer | Image | Full-width footer image |

#### Booking (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation (Navbar, SearchBar) | Same as other pages |
| Booking summary | Card, Button | [NEEDS CLARIFICATION: What exact copy and layout does the booking summary show?] |
| Trip details | Card | [NEEDS CLARIFICATION: What trip details are shown?] |
| Price breakdown | Card | [NEEDS CLARIFICATION: What price breakdown items are shown?] |
| Confirm button | Button | [NEEDS CLARIFICATION: What does the confirm button say?] |

#### Search (/search)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation (Navbar, SearchBar) | Same as other pages |
| Filters | Tag, Dropdown | [NEEDS CLARIFICATION: What filters are available?] |
| Map | Map (build from Figma) | [NEEDS CLARIFICATION: What does the map show? Waiting for Figma link.] |
| Listing cards grid | StayCard | [NEEDS CLARIFICATION: What listing cards are shown?] |

### Data and actions

- Header, logo "airbnb": goes to /
- Booking Card, "Reserve" button: goes to /booking
- Guests mention, star filter buttons ("5 star" to "1 star"): filters or highlights reviews when clicked
- Guests mention, "Show more >" button: placeholder button (nothing happens when clicked)
- Meet your host, "Message host" button: placeholder button (nothing happens when clicked)
- All data is demo data.
