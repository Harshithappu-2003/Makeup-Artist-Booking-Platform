# GlamBook — Makeup Artist Booking Platform

A polished, mobile‑first mini web app built with Next.js 15 + TypeScript showcasing a simulated makeup artist booking flow. It includes a modern landing page, category browsing, artist listings with search/filters, a booking form, confirmation page, and a "My Bookings" history view (stored in localStorage).

## Screenshots
<img width="1918" height="1079" alt="Screenshot 2025-09-18 203224" src="https://github.com/user-attachments/assets/77b6632d-88d2-4d7b-a28f-fbf6c5141bb2" />
<img width="1918" height="1079" alt="Screenshot 2025-09-18 203231" src="https://github.com/user-attachments/assets/e9ad00fb-0fad-4bce-a76a-f655e0d16add" />
<img width="1913" height="1079" alt="Screenshot 2025-09-18 203241" src="https://github.com/user-attachments/assets/8b8cb424-e758-4a74-9312-5bfc8997ddc0" />
<img width="1919" height="1077" alt="Screenshot 2025-09-18 203300" src="https://github.com/user-attachments/assets/2a495cf4-4e7d-4b5c-9862-448599e5e575" />
<img width="1919" height="1079" alt="Screenshot 2025-09-18 203323" src="https://github.com/user-attachments/assets/8eb99d83-fea4-426e-af5e-addc451725ba" />
<img width="1917" height="1079" alt="Screenshot 2025-09-18 203417" src="https://github.com/user-attachments/assets/912c67be-ab9d-4471-8972-a44fc9b74419" />


## ✨ Features
- Modern hero with editorial imagery and gradient CTAs
- Creative category carousel with Unsplash backgrounds
- Artist listing by category with search + filters (subcategory, city)
- Elegant artist cards with ratings, pricing, city, and booking actions
- Booking form with auto‑filled artist/category, date/time inputs
- Confirmation page with booking details
- My Bookings page (persisted in browser localStorage)
- About and Contact pages
- Responsive navigation + professional footer

## 🧩 Tech Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Shadcn/UI components available in the project (selectively used)
- Local storage for demo persistence

## 🔧 Getting Started
1. Install dependencies
   - npm install
2. Run the dev server
   - npm run dev
3. Open
   - http://localhost:3000

No external environment variables are required.

## 🗺️ App Structure (key routes)
- / — Landing page (hero, categories, value props)
- /artists/[slug] — Artist listing for a category with filters
- /book/[id] — Booking form for a specific artist
- /confirm — Booking confirmation summary
- /bookings — My Bookings (history from localStorage)
- /about — About GlamBook
- /contact — Contact form (demo)

## 🧪 Demo Data
Mock JSON data for categories and artists lives in `src/lib/data.ts`. Images are sourced from Unsplash and rendered unoptimized to avoid Next image domain configuration.

## 🎨 Design Choices
- Industry‑appropriate look: editorial imagery, soft gradients, subtle shadows
- Mobile‑first layout with accessible tap targets and readable type scale
- Category presentation via horizontal carousel with overlays (beyond simple grids)
- Clear primary actions and supportive secondary navigation

## 🔍 Search & Filters (Bonus — Mandatory)
- Full‑text search by artist name/city
- Subcategory filter
- City filter (contextual by selected category)

## 💾 Persistence
- Bookings are stored in `localStorage` under the `bookings` key for demo purposes only.

## 📸 Image Credits
- All hero, category, and artist images are from Unsplash via direct links.



## 📄 License
This project is for demo/evaluation purposes.
