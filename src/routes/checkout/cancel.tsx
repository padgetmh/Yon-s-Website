import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: BookingCancel,
})

function BookingCancel() {
  return (
    <div className="page result-page">
      <div className="result-card result-card-cancel">
        <div className="result-icon result-icon-cancel">✕</div>
        <h1 className="result-title">Booking Cancelled</h1>
        <p className="result-text">
          No worries — your payment was cancelled and you were not charged.
          Head back and try again whenever you're ready.
        </p>
        <Link to="/" className="result-btn">Browse Trips</Link>
      </div>
    </div>
  )
}
