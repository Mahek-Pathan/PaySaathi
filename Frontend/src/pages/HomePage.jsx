import { Link } from "react-router";
import FeatureCard from "../components/FeatureCard.jsx";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="welcome-panel" aria-labelledby="welcome-title">
        <div className="welcome-copy">
          <p className="eyebrow">YOUR FRIENDLY GUIDE TO DIGITAL PAYMENTS</p>
          <h1 id="welcome-title">Welcome to PaySaathi</h1>
          <p className="tagline">
            Understand before you tap. Stay confident with every digital
            payment.
          </p>
          <p className="welcome-note">
            Take your time, learn at your own pace, and feel more confident
            online.
          </p>
          <Link className="button button-primary" to="/learn">
            Start learning
          </Link>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <span className="art-sun" />
          <span className="art-shield">✓</span>
          <span className="art-spark art-spark-one">✦</span>
          <span className="art-spark art-spark-two">✦</span>
        </div>
      </section>

      <section className="section-block" aria-labelledby="explore-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SMALL STEPS, MORE CONFIDENCE</p>
            <h2 id="explore-title">What would you like to do?</h2>
          </div>
        </div>
        <div className="feature-grid">
          <FeatureCard
            to="/learn"
            icon="↗"
            title="Start learning"
            description="Explore simple guidance to help you understand digital payments."
            action="Explore learning"
          />
          <FeatureCard
            to="/practice"
            icon="◎"
            title="Practice payment safety"
            description="Learn to notice warning signs and make safer choices."
            action="Explore practice"
            variant="lavender"
          />
        </div>
      </section>

      <div className="support-grid">
        <section className="tip-card" aria-labelledby="tip-title">
          <div className="tip-icon" aria-hidden="true">
            <span>✦</span>
          </div>
          <div>
            <p className="eyebrow">A LITTLE REMINDER</p>
            <h2 id="tip-title">Your daily safety tip</h2>
            <p>
              Never share your OTP or UPI PIN with anyone—not even someone
              claiming to be from your bank.
            </p>
            <Link className="text-link" to="/safety">
              More safety guidance <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section
          className="help-card"
          id="emergency-help"
          aria-labelledby="help-title"
        >
          <div className="help-icon" aria-hidden="true">
            !
          </div>
          <div>
            <p className="eyebrow">HERE WHEN YOU NEED US</p>
            <h2 id="help-title">Need help right now?</h2>
            <p>
              If a payment or message feels suspicious, pause. Get guidance on
              what to do next.
            </p>
            <Link className="button button-light" to="/safety">
              Visit Safety Centre
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
