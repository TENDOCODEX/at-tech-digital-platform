
import "./About.css";

const principles = [
  {
    icon: "◎",
    title: "Our Mission",
    description:
      "To connect people with disabilities to assistive technology, trusted suppliers and potential donors, making access easier and more inclusive.",
    link: "#mission",
  },
  {
    icon: "◉",
    title: "Our Vision",
    description:
      "A Zimbabwe where everyone can access the assistive technology they need to participate more fully in everyday life.",
    link: "#vision",
  },
  {
    icon: "♡",
    title: "Our Values",
    description:
      "Accessibility, dignity, inclusion, collaboration and transparency guide everything we do.",
    link: "#values",
  },
];

export default function About() {
  return (
    <main className="about-page">
      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-intro">
          <p className="about-tagline">WHERE TECH MEETS ACCESS</p>

          <h1>
            About <span>Us</span>
          </h1>

          <div className="about-underline" />

          <p className="about-description">
            AT Tech is a digital platform connecting people with
            disabilities to assistive technology, trusted suppliers
            and donors. We believe everyone should have the tools
            and opportunities to live independently and participate
            fully in society.
          </p>

          <a href="#our-purpose" className="about-learn-button">
            Learn More <span>→</span>
          </a>
        </div>

        <div className="about-image-area">
          <div className="about-image-shape" />

          <img
            src="/images/ass.jpg"
            alt="People working together to support inclusion and accessibility"
            className="about-main-image"
          />

          <div className="about-image-dot-pattern" />
        </div>
      </section>

      {/* MISSION, VISION AND VALUES */}
      <section className="about-principles" id="our-purpose">
        <div className="about-principles-grid">
          {principles.map((item, index) => (
            <article className="about-principle-card" key={item.title}>
              <div className={`about-principle-icon icon-${index + 1}`}>
                {item.icon}
              </div>

              <h2>{item.title}</h2>

              <p>{item.description}</p>

              <a href={item.link} className="about-card-link">
                Learn more <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* MORE ABOUT AT TECH */}
    </main>
  );
}


