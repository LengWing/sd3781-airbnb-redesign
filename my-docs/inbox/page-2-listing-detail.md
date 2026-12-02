# Page 2: Listing Detail

## 1. Page
- Listing Detail
- Address: /listing-detail
- Tab title: Small Cozy Room - Cafe Stay above Yellow Halo
- For: showing full details, guest reviews, host info, and booking options for a stay

## 2. Figma link
https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=335-2314&t=sVdMfGmF0boIt7cc-4

## 3. Sections (from top to bottom)
1. Header: white header bar with primary color logo "airbnb" on the left, compact search bar ("Anywhere" · "Any week" · "Add guests" + primary search button) in the center, and "Become a host", globe icon, user menu on the right
2. Listing Title & Photo Gallery: title "Small Cozy Room - Cafe Stay above Yellow Halo", 5-photo grid (1 large main window photo on the left + 4 smaller cafe/interior photos on the right)
3. Stay Overview & Booking Card (2-column layout):
   - Left column:
     - Subtitle "Room in Pattaya, Thailand", details "1 bed · Private attached bathroom"
     - Guest favourite badge: "Guest favourite" · "One of the most loved homes on Airbnb, according to guests" · "4.23" rating · "403 Reviews"
     - 2 interior photos side-by-side (bedroom photo and dining/kitchen photo) + rating breakdown bars (Cleanliness 4.9, Accuracy 4.8, Communication 4.8, Location 4.5, Check-in 4.6, Value 4.8)
     - "About this space" description paragraphs
   - Right column (Booking Card):
     - Price "$500" (strikethrough) "$440 night" · "★ 4.89 (237 reviews)"
     - Check-in "22/11/2025", Checkout "27/11/2025", Guests "1 guest"
     - Primary button "Reserve"
     - Note "You won't be charged yet"
     - Price breakdown: "$440 x 5 nights" = "$2,200", "Long stay discount" = "-$200", "Cleaning fee" = "$400", "Service fee" = "$0", "Total before taxes" = "$2,400"
4. Guests mention (Reviews Section):
   - Filter pills ("5 star", "4 star", "3 star", "2 star", "1 star")
   - 6 review cards in a 2-column grid (Rowena, Mark, Chloe, David, Sarah, James) + "Show more >" button
5. Meet your host:
   - Left host card: avatar picture, name "Jaru", "806 Reviews", "4.95 Rating", "1 Year hosting"
   - Right host info: "Jaru is a Superhost", description, "Host details" ("Response rate: 100%", "Responds within an hour"), "Message host" button
6. Footer: full-width footer image

## Things the pages show (Pictures in @my-assets/images)
- Check @my-assets/images for the newly uploaded Detail page photos (window main photo, 4 cafe gallery photos, bedroom and dining interior photos, host Jaru avatar, and `footer area.png`).

## 4. What each thing does
- Header, logo "airbnb": goes back to /
- Booking Card, "Reserve" button: goes to /booking
- Guests mention, star filter buttons ("5 star" to "1 star"): filters or highlights reviews when clicked
- Guests mention, "Show more >" button: placeholder button (nothing happens when clicked)
- Meet your host, "Message host" button: placeholder button (nothing happens when clicked)

## 5. Design rules
- Follow our existing Design System color tokens (including primary color #D03660 for the Airbnb logo and "Reserve" button) and match my Figma screenshot (@my-docs/inbox/detail-screen.png).
