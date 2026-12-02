
import { useLayoutEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import gsap from "gsap";
import HeroScene from "../three/HeroScene";

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".hero-label", {
          y: 25,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          ".hero h1",
          {
            y: 60,
            opacity: 0,
            duration: 1,
          },
          "-=0.3"
        )
        .from(
          ".hero-content p",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5"
        )
        .from(
          ".hero-buttons",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".hero-visual",
          {
            scale: 0.75,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.8"
        )
        .from(
          ".hero-bottom",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4"
        );

      gsap.to(".tag-one", {
        y: -12,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".tag-two", {
        y: 12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-glow"></div>

      <div className="hero-content">
        <div className="hero-label">
          <span className="status-dot"></span>
          CREATIVE DIGITAL STUDIO
        </div>

        <h1>
          We Build
          <br />
          Digital <span>Experiences.</span>
        </h1>

        <p>
          We transform bold ideas into powerful digital products
          through creative design and modern technology.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore Our Work <ArrowRight size={18} />
          </a>

          <a href="#about" className="secondary-btn">
            <Play size={16} /> Discover More
          </a>
        </div>

        <div className="hero-bottom">
          <span>DESIGN. DEVELOP. DELIVER.</span>
          <span>BASED IN INDIA · WORKING WORLDWIDE</span>
        </div>
      </div>

      <div className="hero-visual">
        <HeroScene />

        <div className="floating-tag tag-one">
          ✦ Creative Design
        </div>

        <div className="floating-tag tag-two">
          ⚡ Modern Technology
        </div>
      </div>
    </section>
  );
}
