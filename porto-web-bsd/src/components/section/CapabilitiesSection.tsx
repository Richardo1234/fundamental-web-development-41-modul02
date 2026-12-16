import "../../styles/capabilities.css";

const capabilities = [
  { title: "BRAND STRATEGY", items: ["Brand equity audit", "Audience analysis", "Competitive review", "Strategic direction"] },
  { title: "BRAND IDENTITY", items: ["Visual positioning", "Visual identity system", "Icon & illustration guides", "Brand application"] },
  { title: "COMMUNICATION STRATEGY", items: ["Verbal identity", "Tagline exploration", "Communication style guide"] },
];

export default function CapabilitiesSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">CAPABILITIES</h2>
          <p className="cap-intro">
            The result of our company branding process is a comprehensive brand
            guideline that can be used to design a <a href="#services">marketing</a> and
            other design assets like brand illustrations that reflect the new brand.
          </p>
        </div>
        <div className="cap-grid">
          {capabilities.map((card) => (
            <article key={card.title} className="cap-card">
              <h3>{card.title}</h3>
              <ul>
                {card.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}