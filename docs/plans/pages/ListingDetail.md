---
kind: page
site: ListingDetail
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=335-2314
source_ref: my-docs/inbox/page-2-listing-detail.md; my-website/figma/ListingDetail.png
route: /listing-detail
title: Small Cozy Room - Cafe Stay above Yellow Halo
facts_complete: true
open_questions: 0
---

# ListingDetail Page Plan

## Page Info
- **Name**: ListingDetail
- **Route**: /listing-detail
- **Tab Title**: Small Cozy Room - Cafe Stay above Yellow Halo
- **Purpose**: Showing full details, guest reviews, host info, and booking options for a stay

## Sections (top to bottom)

### 1. Header
- Same header as Home page: logo "airbnb" (links to /), compact search bar ("Anywhere" · "Any week" · "Add guests" + search button), "Become a host", globe icon, user menu
- Uses inline header markup (same as Home page) to preserve #D03660 primary color

### 2. Listing Title
- h1: "Small Cozy Room - Cafe Stay above Yellow Halo"

### 3. Photo Gallery (5-photo grid)
- 1 large main photo on left: Main-window.png
- 4 smaller photos on right in 2x2 grid: Thai-1.png, Thai-2.png, Thai-3.png, Thai-4.png

### 4. Stay Overview & Booking Card (2-column layout)
- **Left column**:
  - Subtitle: "Room in Pattaya, Thailand"
  - Details: "1 bed · Private attached bathroom"
  - Guest favourite badge: "Guest favourite" · "One of the most loved homes on Airbnb, according to guests"
  - Rating: "4.23" · "493 Reviews" with star icons
  - 2 interior photos side-by-side: Thai-5.png (bedroom), Thai-6.png (dining/kitchen)
  - RatingBreakdown component: Cleanliness 4.9, Accuracy 4.8, Communication 4.8, Location 4.5, Check-in 4.6, Value 4.8
  - "About this space" heading + description paragraphs
- **Right column (Booking Card)**:
  - Card component with: "$500" (strikethrough) "$440 night" · "★ 4.89 (237 reviews)"
  - Check-in "22/11/2025", Checkout "27/11/2025", Guests "1 guest"
  - Button "Reserve" (variant=primary, links to /booking)
  - Note: "You won't be charged yet"
  - Price breakdown: "$440 x 5 nights" = "$2,200", "Long stay discount" = "-$200", "Cleaning fee" = "$400", "Service fee" = "$0", "Total before taxes" = "$2,400"

### 5. Guests Mention (Reviews Section)
- Filter pills using Tag component: "5 star", "4 star", "3 star", "2 star", "1 star"
- 6 ReviewCard components in 2-column grid:
  - Rowena: "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."
  - Mark: "The farm was a great place to stay. The cabin was cozy, clean, and had everything we needed. The hot tub was so relaxing! Great place for a family vacation."
  - Chloe: "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation."
  - David: "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation."
  - Sarah: "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation."
  - James: "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation."
- Button "Show more >" (placeholder, nothing happens)

### 6. Meet Your Host
- Left: host card with avatar (photohost.png), name "Jaru", "806 Reviews", "4.95 Rating", "1 Year hosting"
- Right: "Jaru is a Superhost", description, "Host details" ("Response rate: 100%", "Responds within an hour"), Button "Message host" (placeholder)

### 7. Footer
- Full-width footer image: footer area.png

## Images
- Gallery main: Main-window.png
- Gallery small: Thai-1.png, Thai-2.png, Thai-3.png, Thai-4.png
- Interior: Thai-5.png, Thai-6.png
- Host avatar: photohost.png
- Footer: footer area.png

## Interactions
- Header logo: links to /
- Booking Card "Reserve" button: links to /booking
- Star filter tags: filter/highlight reviews when clicked
- "Show more >" button: placeholder (nothing happens)
- "Message host" button: placeholder (nothing happens)

## Home Page Changes
- All StayCard components on the Home page get onClick handler to navigate to /listing-detail

## Parts Used
- Button (primary variant for "Reserve", secondary for "Message host", "Show more >")
- Badge (for "Guest favourite")
- Tag (for star filter pills)
- RatingBreakdown (for rating bars)
- ReviewCard (for guest reviews)
- Card (for booking card and host card)
- StayCard (with onClick for navigation)

## Design Rules
- Follow existing Design System color tokens (primary #D03660)
- No changes to Home page layout or Design System tokens
- Header uses same inline markup as Home page (not Navbar component) to preserve #D03660

```page-spec
{
  "title": "Small Cozy Room - Cafe Stay above Yellow Halo",
  "locale": "en",
  "catalog": {},
  "pages": [
    {
      "name": "ListingDetail",
      "path": "/listing-detail",
      "evidence": "Figma node 335:2314, student spec page-2-listing-detail.md",
      "responsive": "Desktop first, responsive at 1024px and 640px",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "header-logo",
              "component": "a",
              "props": { "href": "/" },
              "children": ["airbnb"]
            }
          ]
        },
        {
          "id": "title",
          "items": [
            {
              "id": "listing-title",
              "component": "h1",
              "children": ["Small Cozy Room - Cafe Stay above Yellow Halo"]
            }
          ]
        },
        {
          "id": "gallery",
          "items": [
            {
              "id": "gallery-main",
              "image": "Main-window",
              "alt": "Main window view of the cafe stay"
            },
            {
              "id": "gallery-photo-1",
              "image": "Thai-1",
              "alt": "Cafe interior photo 1"
            },
            {
              "id": "gallery-photo-2",
              "image": "Thai-2",
              "alt": "Cafe interior photo 2"
            },
            {
              "id": "gallery-photo-3",
              "image": "Thai-3",
              "alt": "Cafe interior photo 3"
            },
            {
              "id": "gallery-photo-4",
              "image": "Thai-4",
              "alt": "Cafe interior photo 4"
            }
          ]
        },
        {
          "id": "stay-overview",
          "items": [
            {
              "id": "subtitle",
              "component": "h2",
              "children": ["Room in Pattaya, Thailand"]
            },
            {
              "id": "details",
              "component": "p",
              "children": ["1 bed · Private attached bathroom"]
            },
            {
              "id": "guest-favourite",
              "component": "Badge",
              "props": { "tone": "neutral" },
              "children": ["Guest favourite"]
            },
            {
              "id": "rating",
              "component": "div",
              "children": ["4.23 · 493 Reviews"]
            },
            {
              "id": "interior-photo-1",
              "image": "Thai-5",
              "alt": "Bedroom interior photo"
            },
            {
              "id": "interior-photo-2",
              "image": "Thai-6",
              "alt": "Dining and kitchen interior photo"
            },
            {
              "id": "rating-breakdown",
              "component": "RatingBreakdown",
              "props": {}
            },
            {
              "id": "about-heading",
              "component": "h2",
              "children": ["About this space"]
            },
            {
              "id": "about-description",
              "component": "p",
              "children": ["Each room has a cozy bed, designed like a train berth. Each is 10×60cm with a fan. The café and cozy shop is open for comfortable stays above Yellow Halo Café — perfect for travelers who relax and enjoy a coffee and a snack. Enjoy a relaxed stay, and start your day with great coffee and pastry just downstairs. The building itself was once a traditional Thai shophouse. Now carefully renovated into a cozy stay, while preserving some of its original character and charm."]
            }
          ]
        },
        {
          "id": "booking-card",
          "items": [
            {
              "id": "booking-card-container",
              "component": "Card",
              "props": {}
            }
          ]
        },
        {
          "id": "reviews",
          "items": [
            {
              "id": "star-filter-5",
              "component": "Tag",
              "props": { "tone": "neutral" },
              "children": ["5 star"]
            },
            {
              "id": "star-filter-4",
              "component": "Tag",
              "props": { "tone": "neutral" },
              "children": ["4 star"]
            },
            {
              "id": "star-filter-3",
              "component": "Tag",
              "props": { "tone": "neutral" },
              "children": ["3 star"]
            },
            {
              "id": "star-filter-2",
              "component": "Tag",
              "props": { "tone": "neutral" },
              "children": ["2 star"]
            },
            {
              "id": "star-filter-1",
              "component": "Tag",
              "props": { "tone": "neutral" },
              "children": ["1 star"]
            },
            {
              "id": "review-rowena",
              "component": "ReviewCard",
              "props": { "name": "Rowena", "date": "January 2023", "comment": "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee." }
            },
            {
              "id": "review-mark",
              "component": "ReviewCard",
              "props": { "name": "Mark", "date": "December 2022", "comment": "The farm was a great place to stay. The cabin was cozy, clean, and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." }
            },
            {
              "id": "review-chloe",
              "component": "ReviewCard",
              "props": { "name": "Chloe", "date": "November 2022", "comment": "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." }
            },
            {
              "id": "review-david",
              "component": "ReviewCard",
              "props": { "name": "David", "date": "October 2022", "comment": "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." }
            },
            {
              "id": "review-sarah",
              "component": "ReviewCard",
              "props": { "name": "Sarah", "date": "September 2022", "comment": "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." }
            },
            {
              "id": "review-james",
              "component": "ReviewCard",
              "props": { "name": "James", "date": "August 2022", "comment": "We had a great time! The cabin was clean and had everything we needed. The hot tub was so relaxing! Great place for a family vacation." }
            },
            {
              "id": "show-more-btn",
              "component": "Button",
              "props": { "variant": "secondary" },
              "children": ["Show more >"]
            }
          ]
        },
        {
          "id": "host",
          "items": [
            {
              "id": "host-avatar",
              "image": "photohost",
              "alt": "Host Jaru avatar"
            },
            {
              "id": "host-name",
              "component": "h3",
              "children": ["Jaru"]
            },
            {
              "id": "host-stats",
              "component": "div",
              "children": ["806 Reviews · 4.95 Rating · 1 Year hosting"]
            },
            {
              "id": "superhost-badge",
              "component": "p",
              "children": ["Jaru is a Superhost"]
            },
            {
              "id": "host-details",
              "component": "div",
              "children": ["Response rate: 100% · Responds within an hour"]
            },
            {
              "id": "message-host-btn",
              "component": "Button",
              "props": { "variant": "secondary" },
              "children": ["Message host"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-image",
              "image": "footer area",
              "alt": "Footer area"
            }
          ]
        }
      ],
      "layout": {},
      "media": ["Main-window", "Thai-1", "Thai-2", "Thai-3", "Thai-4", "Thai-5", "Thai-6", "photohost", "footer area"]
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | Figma node 335:2314, spec page-2-listing-detail.md | All sections mapped from spec | |
| Parts, public props, eligible scope and versions | Button, Badge, Tag, RatingBreakdown, ReviewCard, Card, StayCard | All unchanged starter parts, full API eligible | |
| Routes, events, and real/demo outcomes | /listing-detail route, /booking link, / link | Demo data, placeholder buttons | |
| Layout tokens, viewports and responsive behavior | Desktop first, 2-column layout | Responsive at 1024px and 640px | |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | | | resolved |
