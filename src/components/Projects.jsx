
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ShoppingBag,
  Coffee,
  Building2,
  ExternalLink,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    name: "FreshCart",
    category: "E-Commerce Website",
    description:
      "A modern grocery shopping concept with product discovery and a smooth shopping experience.",
    tags: ["React", "E-Commerce", "Responsive UI"],
    icon: ShoppingBag,
    theme: "freshcart",
    previewTitle: "FRESHCART",
    previewSubtitle: "Freshness delivered daily.",
    previewItems: ["Fresh Fruits", "Organic Vegetables", "Daily Essentials"],
  },
  {
    number: "02",
    name: "Brew & Bean",
    category: "Restaurant Website",
    description:
      "A stylish café website concept with a welcoming layout and elegant menu presentation.",
    tags: ["UI Design", "React", "Responsive"],
    icon: Coffee,
    theme: "brewbean",
    previewTitle: "BREW & BEAN",
    previewSubtitle: "A little moment of happiness.",
    previewItems: ["Signature Coffee", "Freshly Baked", "Our Story"],
  },
  {
    number: "03",
    name: "Nexa Business",
    category: "Corporate Website",
    description:
      "A professional business website concept focused on clear communication and brand identity.",
    tags: ["Web Design", "Branding", "React"],
    icon: Building2,
    theme: "nexa",
    previewTitle: "NEXA",
    previewSubtitle: "Ideas into impact.",
    previewItems: ["Our Solutions", "Our Approach", "Get In Touch"],
  },
];

function ProjectPreview({ project }) {
  return (
    <div className={`project-preview ${project.theme}`}>
      <div className="preview-browser">
        <div className="browser-top">
          <div className="browser-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="browser-address">www.{project.name.toLowerCase().replaceAll(" ", "")}.demo</div>
        </div>

        <div className="preview-page">
          <div className="preview-nav">
            <strong>{project.previewTitle}</strong>
            <span>MENU</span>
          </div>

          <div className="preview-hero">
            <div className="preview-copy">
              <small>CONCEPT WEBSITE</small>
              <h4>{project.previewSubtitle}</h4>
              <span className="preview-button">EXPLORE ↗</span>
            </div>

            <div className="preview-art">
              <div className="preview-orb" />
              <div className="preview-orb-small" />
            </div>
          </div>

          <div className="preview-bottom">
            {project.previewItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-heading > *", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".project-card", {
        y: 65,
        opacity: 0,
        duration: 0.85,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTilt = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 7;
    const rotateX = (0.5 - y / rect.height) * 7;

    card.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const resetTilt = (event) => {
    event.currentTarget.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
  };

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-heading">
        <div className="section-label">
          <span className="status-dot" />
          SELECTED WORK
        </div>

        <h2>
          Ideas Made
          <span> Visible.</span>
        </h2>

        <p>
          A selection of concept projects showcasing our approach
          to design, creativity and modern web development.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <article
              className="project-card"
              key={project.number}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
            >
              <ProjectPreview project={project} />

              <div className="project-info">
                <div className="project-meta">
                  <span>{project.number} / CONCEPT PROJECT</span>
                  <span>{project.category}</span>
                </div>

                <div className="project-title-row">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>

                  <div className="project-icon">
                    <Icon size={22} />
                  </div>
                </div>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a className="project-link" href="#contact">
                  Discuss a similar project
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="projects-footer">
        <span>HAVE AN IDEA IN MIND?</span>
        <a href="#contact">
          Let's build it together <ExternalLink size={17} />
        </a>
      </div>
    </section>
  );
}
