# Tampa Bay Charters

A private boat booking website for a captain based in Tampa, Florida. Customers — locals and tourists alike — can browse trip packages and book online in minutes.

## What It Does

- Lists three trip types: 2-Hour Sunset Cruise, Full-Day Fishing Charter, and Relaxation Day Trip
- Each trip supports 1–13 passengers with per-person pricing
- Fully interactive booking form: select passengers, choose a date, enter contact details
- Secure Stripe checkout integration for payment processing
- Responsive design using brand colors Navy `#020266` and Steel Blue `#5F758E`

## Tech Stack

- **Framework:** TanStack Start (React, file-based routing)
- **Styling:** Tailwind CSS v4 + custom CSS variables
- **Payments:** Stripe Checkout (server-side session creation via TanStack server functions)
- **Validation:** Zod (input sanitization on booking data)
- **Platform:** Netlify (with security headers configured in `netlify.toml`)
- **Build Tool:** Vite

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set environment variables (create a `.env` file):
   ```
   STRIPE_SECRET_KEY=sk_test_...
   SITE_URL=http://localhost:3000
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

> Without `STRIPE_SECRET_KEY`, the booking form will display a "Booking Unavailable" state — all other pages work normally.
