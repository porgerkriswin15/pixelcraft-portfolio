
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  ShoppingCart,
  Palette,
  Smartphone,
  ArrowUpRight,
  Layers3,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Web Development",
    description:
      "Modern, responsive and high-performance websites built for your business.",
    tags: ["React", "JavaScript", "Responsive"],
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    description:
      "Online shopping experiences with product displays and smooth shopping flows.",
    tags: ["Online Store", "Cart", "Products"],
  },
  {
    number: "03",
    icon: Palette,
    title: "UI / UX Design",
    description:
      "Clean and intuitive interfaces designed around real user needs.",
    tags: ["Wireframes", "Visual Design", "Prototypes"],
  },
  {
    number: "04",
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Consistent digital experiences across mobiles, tablets and desktops.",
    tags: ["Mobile", "Tablet", "Desktop"],
  },
  {
    number: "05",
    icon: Layers3,
    title: "Landing Pages",
    description:
      "Focused landing pages that communicate your brand and encourage action.",
    tags: ["Branding", "CTA", "Performance"],
  },
];

export default function Services() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-heading", {
        y: 45,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".service-card", {
        y: 55,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="services-section"
      id="services"
      ref={sectionRef}
    >
      <div className="services-heading">
        <div className="section-label">
          <span className="status-dot"></span>
          WHAT WE DO
        </div>

        <h2>
          Our Creative
          <span> Services.</span>
        </h2>

        <p>
          Everything you need to build a strong and memorable
          digital presence.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span className="service-number">
                  {service.number}
                </span>

                <div className="service-icon">
                  <Icon size={25} />
                </div>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="service-arrow">
                <ArrowUpRight size={21} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
