import { Link, createFileRoute } from '@tanstack/react-router'
import trips from '@/data/trips'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Tampa Bay, Florida</div>
          <h1 className="hero-title">
            Your Adventure<br />Starts on the Water
          </h1>
          <p className="hero-subtitle">
            Private boat trips for 1–13 people. Sunset cruises, fishing charters,
            and relaxation day trips — all guided by a local Tampa captain who
            knows every wave.
          </p>
          <div className="hero-actions">
            <a href="#trips" className="hero-btn-primary">View Trips</a>
            <a href="#about" className="hero-btn-secondary">Meet the Captain</a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-value">13</span>
              <span className="stat-label">Max Passengers</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="stat-value">3</span>
              <span className="stat-label">Trip Types</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="stat-value">100%</span>
              <span className="stat-label">Private Charter</span>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f0f4f8" />
          </svg>
        </div>
      </section>

      {/* Trips */}
      <section id="trips" className="section section-light">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Choose Your Adventure</h2>
            <p className="section-subtitle">
              Three ways to experience the beautiful waters around Tampa Bay —
              all fully private, all unforgettable.
            </p>
          </div>
          <div className="trips-grid">
            {trips.map((trip) => (
              <div key={trip.id} className="trip-card">
                <div className={`trip-card-header trip-header-${trip.category}`}>
                  <span className="trip-emoji">{trip.emoji}</span>
                  <div className="trip-duration-badge">{trip.duration}</div>
                </div>
                <div className="trip-card-body">
                  <h3 className="trip-name">{trip.name}</h3>
                  <p className="trip-tagline">{trip.tagline}</p>
                  <p className="trip-description">{trip.description.slice(0, 130) + '…'}</p>
                  <ul className="trip-highlights">
                    {trip.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="trip-highlight">
                        <span className="highlight-dot" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="trip-footer">
                    <div className="trip-price">
                      <span className="trip-price-amount">${trip.pricePerPerson}</span>
                      <span className="trip-price-label">per person</span>
                    </div>
                    <Link
                      to="/trips/$tripId"
                      params={{ tripId: trip.id }}
                      className="trip-book-btn"
                    >
                      Book Now
                    </Link>
                  </div>
                  <p className="trip-capacity">
                    Up to {trip.maxPassengers} passengers
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section section-navy">
        <div className="container">
          <div className="about-grid">
            <div className="about-visual">
              <div className="about-icon-circle">⚓</div>
            </div>
            <div className="about-content">
              <div className="section-badge-light">Meet the Captain</div>
              <h2 className="about-title">Local Knowledge,<br />Unforgettable Trips</h2>
              <p className="about-text">
                Based right here in Tampa, the captain has spent years navigating
                Tampa Bay, the Gulf of Mexico, and all the hidden gems in between.
                Whether you're a local looking for a weekend escape or a tourist
                wanting the full Florida experience, every trip is personal,
                safe, and packed with memories.
              </p>
              <p className="about-text">
                Groups of 1 to 13 people are welcome — perfect for families,
                friend groups, corporate outings, or a romantic sunset cruise
                for two.
              </p>
              <div className="about-badges">
                <span className="about-badge">✓ Licensed Captain</span>
                <span className="about-badge">✓ USCG Certified</span>
                <span className="about-badge">✓ Fully Insured</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Book With Us?</h2>
          </div>
          <div className="features-grid">
            {[
              { icon: '🔒', title: 'Fully Private', desc: 'Your group, your boat, your experience — no strangers aboard.' },
              { icon: '🗺️', title: 'Local Expert', desc: 'The best spots in Tampa Bay — only a local captain knows them.' },
              { icon: '⚡', title: 'Easy Booking', desc: 'Choose your trip, pick a date, pay securely — done in minutes.' },
              { icon: '🐬', title: 'Wildlife Abundant', desc: 'Dolphins, manatees, and sea birds are regular companions.' },
              { icon: '🎣', title: 'All Equipment', desc: 'Fishing gear, snorkeling equipment, floats — all included.' },
              { icon: '📱', title: '24/7 Support', desc: 'Questions before or after? The captain is always reachable.' },
            ].map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section section-steel">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h2 className="contact-title">Ready to Set Sail?</h2>
              <p className="contact-text">
                Questions about a trip? Custom group requests? Reach out and the
                captain will get back to you quickly.
              </p>
              <div className="contact-items">
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>Tampa, Florida</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <span>captain@tampabaycharterco.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>(813) 555-0190</span>
                </div>
              </div>
            </div>
            <div className="cta-box">
              <h3 className="cta-box-title">Ready to go?</h3>
              <p className="cta-box-text">Browse all available trips and book your spot today.</p>
              <a href="#trips" className="cta-box-btn">See All Trips</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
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
