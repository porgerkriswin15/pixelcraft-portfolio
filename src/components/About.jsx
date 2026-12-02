
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-label, .about-title, .about-description", {
        y: 45,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".about-stat", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".about-stats",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="about-container">
        <div className="about-left">
          <div className="section-label about-label">
            <Sparkles size={15} />
            WHO WE ARE
          </div>

          <h2 className="about-title">
            Turning Ideas Into
            <span> Digital Reality.</span>
          </h2>
        </div>

        <div className="about-right">
          <p className="about-description">
            PixelCraft Labs is a creative digital studio focused on
            building modern websites and digital experiences.
            We combine thoughtful design, modern technology and
            creativity to help businesses grow online.
          </p>

          <a href="#services" className="about-link">
            Discover What We Do
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="about-stats">
        <div className="about-stat">
          <h3>01</h3>
          <p>Creative Thinking</p>
        </div>

        <div className="about-stat">
          <h3>02</h3>
          <p>Modern Technology</p>
        </div>

        <div className="about-stat">
          <h3>03</h3>
          <p>User Focused Design</p>
        </div>

        <div className="about-stat">
          <h3>04</h3>
          <p>Quality Development</p>
        </div>
      </div>
    </section>
  );
}
