import type { FormEvent } from "react";
import SocialLinks from "../ui/SocialLinks";
import "../../styles/contact.css";

export default function ContactSection() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // belum dikirim ke server
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div>
          <h2 className="contact-heading">GET IN TOUCH</h2>
          <p className="contact-lead">
            We focus on building reliable, efficient, and user-friendly web
            applications, with clean code, thoughtful design, and performance in
            mind.
          </p>
          <p>
            I believe great software starts with understanding problems and
            creating meaningful solutions. I'm continuously learning, exploring
            new technologies, and improving my skills to deliver better digital
            experiences.
          </p>
          <SocialLinks />
        </div>
        <div className="contact-info">
          <h3>CALL ME</h3>
          <p>
           08129566439
            <br />089675684906
          </p>
          <h3>LOCATION</h3>
          <p>
            Jln.Gebras No.24
            <br />
            Jakarta Timur,Jakarta,Indonesia
          </p>
          <h3>OUR TOP SERVICES</h3>
          <ul>
            <li>Design</li>
            <li>Development</li>
            <li>Marketing</li>
          </ul>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your Name"
            aria-label="Name"
            required
          />
          <input
            type="email"
            placeholder="Enter a valid email address"
            aria-label="Email"
            required
          />
          <textarea rows={5} aria-label="Message" required />
          <button type="submit" className="btn btn-dark">
            SUBMIT
          </button>
        </form>
      </div>
    </section>
  );
}
