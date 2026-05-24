import { Link, createFileRoute } from '@tanstack/react-router'
import trips from '@/data/trips'
import { BookingForm } from '@/components/BookingForm'

export const Route = createFileRoute('/trips/$tripId')({
  component: TripDetailPage,
  loader: async ({ params }) => {
    const trip = trips.find((t) => t.id === params.tripId)
    if (!trip) {
      throw new Error('Trip not found')
    }
    return trip
  },
})

function TripDetailPage() {
  const trip = Route.useLoaderData()

  return (
    <div className="page">
      <div className="trip-detail-hero">
        <div className={`trip-detail-bg trip-header-${trip.category}`} />
        <div className="container">
          <Link to="/" className="back-link">← All Trips</Link>
          <div className="trip-detail-heading">
            <span className="trip-detail-emoji">{trip.emoji}</span>
            <div>
              <h1 className="trip-detail-title">{trip.name}</h1>
              <p className="trip-detail-tagline">{trip.tagline}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section section-light">
        <div className="container">
          <div className="trip-detail-grid">
            {/* Left column */}
            <div className="trip-detail-info">
              <p className="trip-detail-description">{trip.description}</p>

              <div className="trip-meta-grid">
                <div className="trip-meta-item">
                  <span className="meta-icon">⏱️</span>
                  <div>
                    <p className="meta-label">Duration</p>
                    <p className="meta-value">{trip.duration}</p>
                  </div>
                </div>
                <div className="trip-meta-item">
                  <span className="meta-icon">👥</span>
                  <div>
                    <p className="meta-label">Group Size</p>
                    <p className="meta-value">1–{trip.maxPassengers} people</p>
                  </div>
                </div>
                <div className="trip-meta-item">
                  <span className="meta-icon">💵</span>
                  <div>
                    <p className="meta-label">Starting From</p>
                    <p className="meta-value">${trip.pricePerPerson} / person</p>
                  </div>
                </div>
                <div className="trip-meta-item">
                  <span className="meta-icon">📍</span>
                  <div>
                    <p className="meta-label">Departure</p>
                    <p className="meta-value">Tampa Bay, FL</p>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">Highlights</h2>
                <ul className="detail-list">
                  {trip.highlights.map((h) => (
                    <li key={h} className="detail-list-item">
                      <span className="detail-check">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">What's Included</h2>
                <ul className="includes-list">
                  {trip.includes.map((item) => (
                    <li key={item} className="includes-item">
                      <span className="includes-icon">📦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right column — booking form */}
            <div className="trip-detail-booking">
              <BookingForm trip={trip} />

              <div className="booking-info-cards">
                <div className="info-card">
                  <span className="info-card-icon">🔒</span>
                  <div>
                    <p className="info-card-title">Secure Payment</p>
                    <p className="info-card-text">Payments processed by Stripe — bank-level encryption.</p>
                  </div>
                </div>
                <div className="info-card">
                  <span className="info-card-icon">📅</span>
                  <div>
                    <p className="info-card-title">Flexible Booking</p>
                    <p className="info-card-text">Need to reschedule? Contact us at least 48 hours in advance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-logo">
            <span>⚓</span>
            <span>Tampa Bay Charters</span>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} Tampa Bay Charters. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
