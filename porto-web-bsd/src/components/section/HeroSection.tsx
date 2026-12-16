import "../../styles/hero.css";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-media">
          <img src="/images/ardo.jpeg" alt="Foto Richardo Elkana" className="hero-image" />
        </div>
        <div className="hero-content">
          <span className="hero-badge">HELLO!</span>
          <h1 className="hero-title">I&apos;m Richardo Elkana, a web Developer</h1>
          <p className="credit">IMAGE FROM <a href="#">UTAMA</a></p>
          <a href="#profile" className="btn btn-dark">READ MORE</a>
        </div>
      </div>
    </section>
  );
}