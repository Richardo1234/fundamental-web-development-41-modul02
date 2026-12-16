import "../../styles/services.css";

const services = ["Branding", "Development", "Consultancy", "Marketing"];

export default function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="service-grid">
          {services.map((name, index) => (
            <article key={name} className="service-card">
              <span className="service-number">0{index + 1}</span>
              <h3>{name}</h3>
              <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
              <a href="#contact">LEARN MORE</a>
            </article>
          ))}
        </div>
        <p className="credit service-credit">back to <a href="#">UTAMA</a></p>
      </div>
    </section>
  );
}