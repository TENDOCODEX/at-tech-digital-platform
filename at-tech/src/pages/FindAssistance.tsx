
import { Link } from "react-router-dom";
import "./FindAssistance.css";

export default function FindAssistance() {
  return (
    <main className="find-assistance-page">
      <section className="assistance-hero">
        <div className="assistance-visual">
          <img
            src="/images/assistance.jpg"
            alt="A person with a disability receiving support"
          />

          <div className="visual-caption">
            <span className="caption-dot"></span>
            Access. Choice. Inclusion.
          </div>
        </div>

        <div className="assistance-content">
          <p className="assistance-eyebrow">
            AT TECH <span></span> WHERE TECH MEETS ACCESS
          </p>

          <h1>
            Find the support <span>you need.</span>
          </h1>

          <p className="assistance-description">
            Everyone deserves access to assistive technology.
            Connect with donors and partners who can help you
            find the devices you need to live more independently.
          </p>

          <div className="assistance-benefits">
            <div>
              <span className="benefit-icon">✓</span>
              Request assistive devices
            </div>

            <div>
              <span className="benefit-icon">✓</span>
              Connect with potential donors
            </div>

            <div>
              <span className="benefit-icon">✓</span>
              Track your assistance requests
            </div>
          </div>

          <Link
            to="/register"
            className="assistance-register-button"
          >
            Register to Find Assistance <span>→</span>
          </Link>

          <p className="assistance-login">
            Already have an account?{" "}
            <Link to="/login">Log in</Link>
          </p>

          <p className="assistance-note">
            Your journey to greater independence starts here.
          </p>
        </div>
      </section>
    </main>
  );
}
