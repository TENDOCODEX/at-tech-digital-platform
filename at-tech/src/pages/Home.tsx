import assistanceImage from "../assets/assistance-help.jpg";
import { Link } from "react-router-dom";
import "./Home.css";


export default function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">
            WHERE TECH MEETS ACCESS
          </p>

          <h1>
            Making Assistive Technology Accessible to Everyone.
          </h1>

          <p className="hero-subtitle">
            Connecting people with disabilities to assistive
            products, trusted suppliers and donors wherever
            they live.
          </p>

          <div className="hero-actions">
            <Link to="/marketplace" className="hero-btn primary">
              Explore Marketplace <span>→</span>
            </Link>

            <Link to="/find-assistance" className="hero-btn secondary">
              Find Assistance <span>→</span>
            </Link>
          </div>

          <p className="hero-description">
            At AT Tech, we make assistive technology easier to
            discover and support, especially for people in rural
            and underserved communities, so everyone can live
            with dignity, independence and greater opportunity.
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src={assistanceImage}
              alt="A wheelchair user discussing documents with a support professional"
            />
          </div>

          <div className="hero-note">
            <span>Access.</span>
            <span>Choice.</span>
            <span>Inclusion.</span>
          </div>

          <div className="hero-flower" aria-hidden="true">✿</div>
        </div>
      </section>
    </main>
  );
}
