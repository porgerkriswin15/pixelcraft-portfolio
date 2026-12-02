
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Alex Morgan",
    role: "Small Business Owner",
    initials: "AM",
    text: "The website concept was clean, modern and easy to explore. The overall experience feels professional.",
  },
  {
    name: "Sarah Wilson",
    role: "Startup Founder",
    initials: "SW",
    text: "I love the attention to detail and the smooth interface. The design makes the brand feel memorable.",
  },
  {
    name: "Daniel Lee",
    role: "Creative Entrepreneur",
    initials: "DL",
    text: "A thoughtful design approach with a great focus on user experience and responsive layouts.",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="testimonials-section"
      id="testimonials"
      ref={sectionRef}
    >
      <div className="testimonials-heading">
        <div className="section-label">
          <span className="status-dot" />
          KIND WORDS
        </div>

        <h2>
          Good Words.
          <span> Great Work.</span>
        </h2>

        <p>
          A preview of the feedback experience we aim to create
          through thoughtful design and development.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.initials}>
            <div className="testimonial-top">
              <Quote size={30} />
              <div className="testimonial-stars" aria-label="Sample rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} />
                ))}
              </div>
            </div>

            <p className="testimonial-text">“{item.text}”</p>

            <div className="testimonial-person">
              <div className="testimonial-avatar">{item.initials}</div>
              <div>
                <h3>{item.name}</h3>
                <span>{item.role}</span>
              </div>
            </div>

            <span className="sample-review-label">SAMPLE REVIEW</span>
          </article>
        ))}
      </div>
    </section>
  );
}
