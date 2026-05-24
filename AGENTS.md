# AGENTS.md — Tampa Bay Charters

This document provides an overview of the project for developers and AI agents working on this codebase.

## Project Overview

A private boat trip booking website for a captain based in Tampa, Florida. Customers (locals and tourists) browse trip packages and book online with Stripe payment processing.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Payments | Stripe Checkout |
| Validation | Zod |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
src/
  components/
    Navbar.tsx          Fixed top navigation bar
    BookingForm.tsx     Passenger + date + contact form with Stripe redirect
  data/
    trips.ts            Static trip catalog (add trips here)
  lib/
    stripe.ts           Server functions: getStripeEnabled, createBookingSession
  routes/
    __root.tsx          Root layout — mounts Navbar, sets page <head> meta
    index.tsx           Homepage: hero, trips grid, about, contact, footer
    trips/
      $tripId.tsx       Trip detail page with BookingForm
    checkout/
      success.tsx       Post-payment confirmation page
      cancel.tsx        Cancelled payment page
  styles.css            All CSS — custom properties + component classes
```

## Key Concepts

### Adding a New Trip

Edit `src/data/trips.ts` and append a `Trip` object to the array. Fields:
- `id` — URL slug (used in `/trips/$tripId` route)
- `category` — `'cruise' | 'fishing' | 'relaxation'` (drives card gradient)
- `pricePerPerson` — charged × passenger count at checkout
- `maxPassengers` — enforced client-side (UI) and server-side (Stripe validation)

No DB, migrations, or route changes needed.

### Booking Flow

1. `BookingForm` collects passengers, date, name, email
2. Submits to `createBookingSession` server function (Zod-validated)
3. Server creates Stripe Checkout session, returns URL
4. Browser redirects to Stripe → `/checkout/success` or `/checkout/cancel`

### Styling Conventions

CSS custom properties defined in `:root` in `styles.css`:
- `--navy: #020266` — primary brand color
- `--steel: #5f758e` — secondary
- `--accent: #ff8c42` — CTA orange

Component classes are hand-written in `styles.css`. Tailwind utilities used only for `clamp()` font sizing. No component UI library.

## Security

- `netlify.toml` sets CSP, `X-Frame-Options: DENY`, HSTS, and other security headers
- All booking inputs validated server-side with Zod before Stripe is called
- Stripe secret key accessed only inside server functions — never sent to browser

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `STRIPE_SECRET_KEY` | For payments | Stripe secret (`sk_live_` or `sk_test_`) |
| `SITE_URL` | For payments | Deployed URL used in Stripe redirect URLs |
