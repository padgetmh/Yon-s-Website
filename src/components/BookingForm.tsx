import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { createBookingSession, getStripeEnabled } from '@/lib/stripe'
import { useEffect } from 'react'
import type { Trip } from '@/data/trips'

interface BookingFormProps {
  trip: Trip
}

export function BookingForm({ trip }: BookingFormProps) {
  const navigate = useNavigate()
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const today = new Date().toISOString().split('T')[0]
  const maxDate = new Date()
  maxDate.setFullYear(maxDate.getFullYear() + 1)
  const maxDateStr = maxDate.toISOString().split('T')[0]

  const [form, setForm] = useState({
    passengers: 2,
    date: '',
    guestName: '',
    guestEmail: '',
  })

  useEffect(() => {
    getStripeEnabled().then(setStripeEnabled)
  }, [])

  const total = trip.pricePerPerson * form.passengers

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.date) {
      setError('Please select a date for your trip.')
      return
    }
    if (!form.guestName.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!form.guestEmail.trim()) {
      setError('Please enter your email address.')
      return
    }

    setLoading(true)
    try {
      const url = await createBookingSession({
        data: {
          tripId: trip.id,
          passengers: form.passengers,
          date: form.date,
          guestName: form.guestName.trim(),
          guestEmail: form.guestEmail.trim(),
        },
      })
      if (url) {
        window.location.href = url
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="booking-form-card">
      <div className="booking-form-header">
        <h3 className="booking-form-title">Book This Trip</h3>
        <div className="booking-price-badge">
          <span className="price-amount">${trip.pricePerPerson}</span>
          <span className="price-per">/ person</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="booking-form" noValidate>
        {/* Passengers */}
        <div className="form-group">
          <label className="form-label">
            Passengers
            <span className="form-hint">Max {trip.maxPassengers}</span>
          </label>
          <div className="passenger-picker">
            <button
              type="button"
              className="passenger-btn"
              onClick={() => setForm((f) => ({ ...f, passengers: Math.max(1, f.passengers - 1) }))}
              aria-label="Decrease passengers"
            >
              −
            </button>
            <span className="passenger-count">{form.passengers}</span>
            <button
              type="button"
              className="passenger-btn"
              onClick={() =>
                setForm((f) => ({ ...f, passengers: Math.min(trip.maxPassengers, f.passengers + 1) }))
              }
              aria-label="Increase passengers"
            >
              +
            </button>
          </div>
        </div>

        {/* Date */}
        <div className="form-group">
          <label htmlFor="trip-date" className="form-label">Trip Date</label>
          <input
            id="trip-date"
            type="date"
            className="form-input"
            min={today}
            max={maxDateStr}
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            required
          />
        </div>

        {/* Name */}
        <div className="form-group">
          <label htmlFor="guest-name" className="form-label">Your Name</label>
          <input
            id="guest-name"
            type="text"
            className="form-input"
            placeholder="First and last name"
            maxLength={200}
            value={form.guestName}
            onChange={(e) => setForm((f) => ({ ...f, guestName: e.target.value }))}
            required
            autoComplete="name"
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="guest-email" className="form-label">Email Address</label>
          <input
            id="guest-email"
            type="email"
            className="form-input"
            placeholder="you@example.com"
            maxLength={300}
            value={form.guestEmail}
            onChange={(e) => setForm((f) => ({ ...f, guestEmail: e.target.value }))}
            required
            autoComplete="email"
          />
        </div>

        {/* Total */}
        <div className="booking-total">
          <span className="total-label">Total</span>
          <span className="total-amount">${total.toLocaleString()}</span>
        </div>

        {error && <p className="booking-error" role="alert">{error}</p>}

        {stripeEnabled === false ? (
          <button type="button" disabled className="book-btn book-btn-disabled">
            Booking Unavailable
          </button>
        ) : (
          <button
            type="submit"
            disabled={loading || stripeEnabled === null}
            className="book-btn"
          >
            {loading ? 'Redirecting to Payment…' : 'Confirm & Pay'}
          </button>
        )}

        <p className="booking-secure-note">
          🔒 Secure checkout via Stripe. Your data is encrypted.
        </p>
      </form>
    </div>
  )
}
