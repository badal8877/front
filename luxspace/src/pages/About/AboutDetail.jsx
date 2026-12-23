
import { Link } from "react-router-dom";
import "./aboutDetail.css";

function AboutDetail({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  sections = [],
}) {
  return (
    <main className="about-detail-page">

      {/* Hero */}
      <section className="about-detail-hero">
        <div className="about-detail-heading">
          <p className="about-detail-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="about-detail-description">
            {description}
          </p>
        </div>
      </section>

      {/* Main Image */}
      {image && (
        <section className="about-detail-image-section">
          <img src={image} alt={imageAlt || title} />
        </section>
      )}

      {/* Content Sections */}
      <section className="about-detail-content">
        {sections.map((section, index) => (
          <article className="about-detail-content-row" key={index}>
            <div className="about-detail-number">
              0{index + 1}
            </div>

            <div className="about-detail-text">
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Back Navigation */}
      <div className="about-detail-footer">
        <Link to="/about" className="about-detail-back">
          ← Back to About
        </Link>
      </div>

    </main>
  );
}

export default AboutDetail;
