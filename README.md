# DASHORA

**Freshness Meets Speed.** DASHORA is a polished, responsive quick-commerce application for everyday groceries, inspired by the convenience of hyperlocal delivery and built with its own brand and visual identity. The `userauth` branch adds local customer registration, sign-in, and profile management.

## Application overview

Browse neighbourhood groceries, filter by category, search products, build a persistent cart, and complete a simulated checkout. Customers can create an account, sign in, and save their contact and delivery details to a local SQLite database. The confirmation view includes an order ID and a 10-minute delivery estimate. Checkout is for demonstration only; no real payment or delivery is initiated.

## Technology

- React 18 and Vite
- JavaScript, HTML5, and custom responsive CSS
- React Router for page navigation
- Lucide React icons and Framer Motion animations
- Local JavaScript product data and `localStorage` cart persistence
- Python 3.10+ standard-library authentication API and SQLite
- PBKDF2-HMAC password hashing and `HttpOnly`, `SameSite=Lax` session cookies
- Unsplash-hosted product photography (internet connection required for photos)

## Project structure

```text
src/
  api/          Browser client for the authentication API
  components/   Header, hero, product card, cart drawer, footer, brand mark
  context/      Persistent cart and authenticated-customer state
  data/         Categories and sample grocery catalogue
  pages/        Home, checkout, order confirmation, sign-in, registration, profile
  App.jsx       Routes and shared application state
  main.jsx      React entry point and providers
  styles.css    Brand styles, components, and responsive layouts
backend/
  auth_server.py          Local authentication API and SQLite persistence
  tests/test_auth_server.py  Authentication API tests
```

## Installation and running locally

Install Node.js 20 or newer and Python 3.10 or newer, then run:

```bash
npm install
npm run dev
```

This starts the Vite website and the local authentication API together. Open the Vite URL (usually `http://localhost:5173`). The SQLite database is created automatically at `backend/data/dashora.sqlite3` and is excluded from Git.

Run the authentication tests with:

```bash
npm run test:auth
```

Create a production frontend build with:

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
- Email registration, sign-in, sign-out, session restoration, and a protected customer profile
- Editable name, mobile number, and delivery address; saved details prefill checkout
- Keyboard-labelled interactive controls, image fallbacks, and reduced-motion support

## Current limitations

Product and category data are local mock data. Authentication runs only in the local development API and SQLite database; it is not configured for public deployment. Add HTTPS, production-grade session storage and cookie configuration, rate limiting, email verification, account recovery, and a production database before exposing it to the internet. Orders, payment, maps, and actual delivery are not connected. Product photography is served by Unsplash and needs an internet connection.

## Future development roadmap

The authentication foundation is on `userauth`. Keep later work isolated in feature branches: production backend APIs and database, admin and inventory dashboard, order tracking, payment integration, recommendations, and delivery-partner management.

Suggested next branch names: `feature/backend-api`, `feature/admin-dashboard`, `feature/order-tracking`, `feature/payment-integration`, `feature/recommendation-system`, and `feature/delivery-management`.
