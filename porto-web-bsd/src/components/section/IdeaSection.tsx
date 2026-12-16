import "../../styles/idea.css";

export default function IdeaSection() {
  return (
    <section className="section idea-section">
      <div className="container idea-grid">
        <div className="idea-content">
          <h2 className="section-heading">HELLO</h2>
          <p className="idea-lead">I'm passionate about building modern web applications and solving problems through technology.</p>
          <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
          <a href="#services" className="btn btn-light">READ MORE</a>
          <p className="credit">Image from <a href="#">UTAMA</a></p>
        </div>
        <img src="/images/lampu.webp" alt="Ilustrasi lampu ide" className="idea-image" />
      </div>
    </section>
  );
}