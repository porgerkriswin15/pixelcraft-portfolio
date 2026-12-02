
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import gsap from "gsap";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const links = ["Home", "About", "Services", "Projects", "Contact"];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".brand", {
        x: -30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".nav-links a", {
        y: -15,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".nav-cta", {
        x: 25,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <nav className="navbar" ref={navRef}>
      <a href="#home" className="brand">
        <span className="brand-icon">P.</span>
        <span>PIXELCRAFT <b>LABS</b></span>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-cta">
        Let's Talk <ArrowUpRight size={17} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}
