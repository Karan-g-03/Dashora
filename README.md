# DASHORA

**Freshness Meets Speed.** DASHORA is a polished, responsive quick-commerce demo for everyday groceries, inspired by the convenience of hyperlocal delivery and built with its own brand and visual identity.

## Application overview

Browse neighbourhood groceries, filter by category, search products, build a persistent cart, and complete a simulated checkout. The confirmation view includes an order ID and a 10-minute delivery estimate. Checkout is for demonstration only; no real payment or delivery is initiated.

## Technology

- React 18 and Vite
- JavaScript, HTML5, and custom responsive CSS
- React Router for page navigation
- Lucide React icons and Framer Motion animations
- Local JavaScript product data and `localStorage` cart persistence
- Unsplash-hosted product photography (internet connection required for photos)

## Project structure

```text
src/
  components/   Header, hero, product card, cart drawer, footer, brand mark
  context/      Persistent shopping cart state
  data/         Categories and sample grocery catalogue
  pages/        Home, checkout, order confirmation
  App.jsx       Routes and shared application state
  main.jsx      React entry point and providers
  styles.css    Brand styles, components, and responsive layouts
```

## Installation and running locally

Install Node.js 20 or newer, then run:

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Create a production build with:

```bash
npm run build
```

## MVP features

- Original DASHORA logo, dark-indigo/lime palette, and animated responsive storefront
- Eight interactive grocery categories and 24 sample products
- Live product/category search and clear empty states
- Add, increment, decrement, and remove cart items with item count, subtotal, delivery fee, and total
- Cart saved in local storage; free delivery on orders of ₹499 or more
- Validated demo checkout, unique order ID, and order confirmation page
- Keyboard-labelled interactive controls, image fallbacks, and reduced-motion support

## Current limitations

Product and category data are local mock data. Location, profile, and social links are demonstration UI; authentication, inventory, order history, payment, maps, and actual delivery are not connected. Product photography is served by Unsplash and needs an internet connection.

## Future development roadmap

Keep future work isolated in feature branches: user authentication, backend APIs and database, admin and inventory dashboard, order tracking, payment integration, recommendations, and delivery-partner management.

Suggested branch names: `feature/user-authentication`, `feature/backend-api`, `feature/admin-dashboard`, `feature/order-tracking`, `feature/payment-integration`, `feature/recommendation-system`, and `feature/delivery-management`.
