---
kind: page
site: Home
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=337-2825
source_ref: https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=337-2825
route: /
title: Airbnb
facts_complete: true
open_questions: 0
---

# Home Page Plan

## Page Info
- **Name**: Home
- **Route**: /
- **Tab Title**: Airbnb
- **Purpose**: Showing stays you can book

## Sections (top to bottom)

### 1. Header
- Logo text "airbnb" (clicks to homepage)
- Search bar with: "Where", "Check in", "Check out", "Who"

### 2. Hero
- Big background picture (Main-window.png)
- Big title "Start Your Trip With Airbnb"

### 3. Mountain Banner
- Left: big picture (Mainsnow.png)
- Right: title "Hit the Slopes: Top Winter Mountain Stays", paragraph "Ready for the snow season?..."
- Not clickable (display only)

### 4. Winter Mountain List
- Link "Show more >" (placeholder, clicks but no navigation)
- 4 stay cards with: picture, heart icon, title, rating, location, dates, price
- Cards: snow1.png, snow2.png, snow3.png, snow4.png

### 5. Bali List
- Title link "Stay in Bali >"
- 4 stay cards with: picture, heart icon, title, rating, location, dates, price
- Cards: stay in bali 1.png, stay in bali 2.png, stay in bali 3.png, stay in bali 4.png

### 6. Kyoto List
- Title link "Homes in Kyoto >"
- 4 stay cards with: picture, heart icon, title, rating, location, dates, price
- Cards: kyoto1.png, kaoto 2.png, kyoto3.png, kyoto4.png

### 7. Footer
- Text links "Inspiration for future getaways"

## Images
- Hero: Main-window.png
- Mountain Banner: Mainsnow.png
- Mountain cards: snow1.png, snow2.png, snow3.png, snow4.png
- Bali cards: stay in bali 1.png, stay in bali 2.png, stay in bali 3.png, stay in bali 4.png
- Kyoto cards: kyoto1.png, kaoto 2.png, kyoto3.png, kyoto4.png

## Interactions
- Logo: clicks to homepage
- Stay cards: click to open detail page (placeholder)
- Heart icons: toggle favorite/save
- "Show more >" links: placeholder links (no navigation)
- Banners: display only, not clickable

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {},
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "Figma node 337:2825, student spec page-1-home.md",
      "responsive": "Desktop first, responsive at 1024px and 640px",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "navbar",
              "component": "Navbar",
              "props": {}
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-image",
              "image": "Main-window",
              "alt": "Hero background image"
            },
            {
              "id": "hero-title",
              "component": "h1",
              "children": ["Start Your Trip With Airbnb"]
            }
          ]
        },
        {
          "id": "mountain-banner",
          "items": [
            {
              "id": "banner-image",
              "image": "Mainsnow",
              "alt": "Mountain winter scene"
            },
            {
              "id": "banner-title",
              "component": "h2",
              "children": ["Hit the Slopes: Top Winter Mountain Stays"]
            },
            {
              "id": "banner-description",
              "component": "p",
              "children": ["Ready for the snow season? Discover cozy mountain retreats."]
            }
          ]
        },
        {
          "id": "mountain-list",
          "items": [
            {
              "id": "show-more-link",
              "component": "a",
              "children": ["Show more >"]
            }
          ]
        },
        {
          "id": "bali-list",
          "items": [
            {
              "id": "bali-link",
              "component": "a",
              "children": ["Stay in Bali >"]
            }
          ]
        },
        {
          "id": "kyoto-list",
          "items": [
            {
              "id": "kyoto-link",
              "component": "a",
              "children": ["Homes in Kyoto >"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-links",
              "component": "a",
              "children": ["Inspiration for future getaways"]
            }
          ]
        }
      ],
      "layout": {},
      "media": ["Main-window", "Mainsnow", "snow1", "snow2", "snow3", "snow4", "stay in bali 1", "stay in bali 2", "stay in bali 3", "stay in bali 4", "kyoto1", "kaoto 2", "kyoto3", "kyoto4"]
    }
  ]
}
```

## Q&A
- No open questions
