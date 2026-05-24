import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: BookingSuccess,
})

function BookingSuccess() {
  return (
    <div className="page result-page">
      <div className="result-card result-card-success">
        <div className="result-icon result-icon-success">✓</div>
        <h1 className="result-title">Booking Confirmed!</h1>
        <p className="result-text">
          Your trip is booked and payment is confirmed. Check your email for a
          receipt and full trip details. We can't wait to see you on the water!
        </p>
        <div className="result-info">
          <p>📍 Departure: Tampa Bay, Florida</p>
          <p>📞 Questions? Call us: (813) 555-0190</p>
        </div>
        <Link to="/" className="result-btn">Back to Home</Link>
      </div>
    </div>
  )
}
