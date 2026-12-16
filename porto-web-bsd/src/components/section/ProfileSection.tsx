import SocialLinks from "../ui/SocialLinks";
import "../../styles/profile.css";

const details = [
  { label: "Name", value: "Richardo Elkana" },
  { label: "Age", value: "27 years" },
  { label: "Location", value: "Jakarta Timur,Jakarta, Earth" },
];

export default function ProfileSection() {
  return (
    <section id="profile" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">
            I&apos;m a creative multitasking developer
          </p>
        </div>
        <div className="profile-grid">
          <div>
            <h3 className="profile-title">About me</h3>
            <p className="profile-text">
              Hi! I'm a passionate Junior Full-Stack Web Developer with a strong
              interest in building modern, responsive, and user-friendly web
              applications. I enjoy turning ideas into functional digital
              experiences through clean code, creative problem-solving, and
              continuous learning. My skills include front-end development,
              back-end development, and database management. I'm always eager to
              explore new technologies, improve my programming skills, and take
              on challenges that help me grow as a developer. My goal is to
              build impactful web applications while continuously developing my
              skills as a software developer.
            </p>
            <p className="credit">
              Image by <a href="#">UTAMA</a>
            </p>
          </div>
          <img
            src="/images/ardo.jpeg"
            alt="Richardo Elkana"
            className="profile-photo"
          />
          <div>
            <h3 className="profile-title">Details</h3>
            <dl className="profile-details">
              {details.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}:</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
