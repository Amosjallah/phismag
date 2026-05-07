# Phismag — Luxury eCommerce (Next.js)

Premium African lifestyle brand storefront: jewellery, décor, and furniture. Built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion**.

## Prerequisites

- [Node.js](https://nodejs.org/) 20+ (LTS recommended)
- npm (bundled with Node)

## Setup

```bash
cd pisamg
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app uses the App Router under `src/app/`.

## Production build

```bash
npm run build
npm start
```

## Project structure

| Path | Purpose |
|------|---------|
| `src/app/` | Routes: home, shop, product `[slug]`, collections, about, contact, checkout |
| `src/components/layout/` | Sticky navbar, footer, cart drawer |
| `src/components/home/` | Hero (video + CTA), homepage sections |
| `src/components/shop/` | Product cards, shop filters & search |
| `src/components/product/` | PDP gallery, zoom, AI recommendations, virtual room (furniture) |
| `src/context/` | Cart, wishlist, preferences (currency, locale, theme) |
| `src/lib/products.ts` | Product & collection data (replace with CMS/API in production) |

## Features (overview)

- **Commerce:** cart drawer, checkout UI (demo — wire your PSP), wishlist, inventory hints  
- **Shop:** category filters, search query, sort by popularity/price, price range  
- **PDP:** image gallery + lightbox zoom, specs, reviews, related products  
- **Luxury UX:** glassmorphism, dark/light theme, loading screen, motion, live chat widget (UI), consultation booking modal  
- **Advanced (concept / UI):** currency switcher (GHS/USD/EUR), EN/FR labels, AI-style recommendations, furniture virtual room preview  

## Assets

Placeholder imagery uses [Unsplash](https://unsplash.com) (configured in `next.config.ts`). Hero video uses a [Pexels](https://pexels.com) sample file; swap for your own hosted asset in `src/components/home/home-hero.tsx`.

## Brand contact (content)

- **Location:** Tesano, Greater Accra, Ghana  
- **Phone:** 0553425844  
- **Web:** [www.phismag.online](https://www.phismag.online)  

Update details in `src/lib/site.ts`.
