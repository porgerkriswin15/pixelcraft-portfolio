
import {
  ArrowUpRight,
  Mail,
  Heart,
} from "lucide-react";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="footer-logo-icon">✦</span>
            PIXELCRAFT <b>LABS</b>
          </a>

          <p>
            Turning creative ideas into modern digital
            experiences.
          </p>

          <span className="footer-tagline">
            DESIGN. DEVELOP. DELIVER.
          </span>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Let's Connect</h3>

          <p>
            Have an idea? Let's build something
            meaningful together.
          </p>

          <a
            href="mailto:porgerkriswin@gmail.com"
            className="footer-email"
          >
            <Mail size={17} />
            porgerkriswin@gmail.com
            <ArrowUpRight size={15} />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} PixelCraft Labs. All rights reserved.
        </p>

        <span>
          Crafted with <Heart size={14} /> and creativity.
        </span>
      </div>
    </footer>
  );
}
