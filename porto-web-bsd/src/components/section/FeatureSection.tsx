import { FaRegLightbulb, FaRegFlag, FaRegPaperPlane } from "react-icons/fa";
import "../../styles/feature.css";

const icons = [FaRegLightbulb, FaRegFlag, FaRegPaperPlane];

export default function FeatureSection() {
  return (
    <section className="feature-section">
      <img
        src="/images/iphone.avif"
        alt="Aplikasi belajar bahasa di ponsel"
        className="feature-image"
      />
      <div className="feature-list">
        {icons.map((Icon, index) => (
          <div key={index} className="feature-item">
            <span className="feature-icon">
              <Icon />
            </span>
            <div>
              <h3>Development</h3>
              <p>
                I'm a Junior Full-Stack Web Developer skilled in building
                responsive user interfaces, developing RESTful APIs, and
                managing relational databases using HTML, CSS, JavaScript,
                React, Node.js, Express.js, MySQL, and PostgreSQL.
              </p>
            </div>
          </div>
        ))}
        <p className="credit feature-credit">
          back to <a href="#">UTAMA</a>
        </p>
      </div>
    </section>
  );
}
