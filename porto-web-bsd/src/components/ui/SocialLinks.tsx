import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function SocialLinks() {
  return (
    <div className="social-links">
      <a href="#" aria-label="Facebook"><FaFacebookF /></a>
      <a href="#" aria-label="Twitter"><FaTwitter /></a>
      <a href="#" aria-label="Instagram"><FaInstagram /></a>
    </div>
  );
}