import { createServerFn } from '@tanstack/react-start'
import trips from '@/data/trips'
import { z } from 'zod'

export const getStripeEnabled = createServerFn({ method: 'GET' }).handler(
  () => !!process.env.STRIPE_SECRET_KEY
)

const BookingInputSchema = z.object({
  tripId: z.string().min(1).max(100),
  passengers: z.number().int().min(1).max(13),
  date: z.string().min(1).max(50),
  guestName: z.string().min(1).max(200),
  guestEmail: z.string().email().max(300),
})

export type BookingInput = z.infer<typeof BookingInputSchema>

export const createBookingSession = createServerFn({
  method: 'POST',
})
  .inputValidator((input: BookingInput) => BookingInputSchema.parse(input))
  .handler(async ({ data }) => {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('Stripe is not configured')
    }
    const { default: Stripe } = await import('stripe')
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

    const trip = trips.find((t) => t.id === data.tripId)
    if (!trip) {
      throw new Error('Trip not found')
    }

    if (data.passengers > trip.maxPassengers) {
      throw new Error(`Maximum ${trip.maxPassengers} passengers for this trip`)
    }

    const totalAmount = trip.pricePerPerson * data.passengers

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: data.guestEmail,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${trip.name} — ${data.passengers} passenger${data.passengers > 1 ? 's' : ''}`,
              description: `Date: ${data.date} | Guest: ${data.guestName} | ${trip.duration}`,
            },
            unit_amount: totalAmount * 100,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.SITE_URL ?? 'http://localhost:3000'}/checkout/success`,
      cancel_url: `${process.env.SITE_URL ?? 'http://localhost:3000'}/checkout/cancel`,
      metadata: {
        tripId: data.tripId,
        passengers: data.passengers.toString(),
        date: data.date,
        guestName: data.guestName,
      },
    })

    return session.url
  })
