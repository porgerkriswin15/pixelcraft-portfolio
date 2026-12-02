
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

// PixelCraft Labs contact email
const CONTACT_EMAIL = "porgerkriswin@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "Business Website",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    // Validate form fields
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    // Create email subject
    const subject = encodeURIComponent(
      `New Project Enquiry - ${form.name}`
    );

    // Create email body
    const body = encodeURIComponent(
      `Hello PixelCraft Labs,

New project enquiry received.

Name: ${form.name}
Email: ${form.email}
Project Type: ${form.project}

Project Details:
${form.message}

Thank you.`
    );

    // Open visitor's email application
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* LEFT CONTENT */}

        <div className="contact-content">

          <div className="section-label">
            <span className="status-dot" />
            LET'S CONNECT
          </div>

          <h2>
            Have a Big
            <span> Idea?</span>
          </h2>

          <p className="contact-description">
            Let's turn your idea into a digital experience.
            Tell us about your project and let's start building
            something amazing together.
          </p>

          <div className="contact-details">

            {/* EMAIL */}

            <div className="contact-detail">

              <div className="contact-detail-icon">
                <Mail size={20} />
              </div>

              <div>
                <span>Email</span>
                <p>{CONTACT_EMAIL}</p>
              </div>

            </div>

            {/* LOCATION */}

            <div className="contact-detail">

              <div className="contact-detail-icon">
                <MapPin size={20} />
              </div>

              <div>
                <span>Location</span>
                <p>India · Working Worldwide</p>
              </div>

            </div>

          </div>
        </div>

        {/* RIGHT CONTACT FORM */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="form-heading">
            <h3>Start a Project</h3>

            <p>
              Share a few details about what you have in mind.
            </p>
          </div>

          {/* NAME */}

          <label htmlFor="contact-name">
            Your Name
          </label>

          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            autoComplete="name"
            required
          />

          {/* EMAIL */}

          <label htmlFor="contact-email">
            Email Address
          </label>

          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            autoComplete="email"
            required
          />

          {/* PROJECT TYPE */}

          <label htmlFor="contact-project">
            Project Type
          </label>

          <select
            id="contact-project"
            name="project"
            value={form.project}
            onChange={handleChange}
          >
            <option>Business Website</option>
            <option>E-Commerce Website</option>
            <option>Restaurant Website</option>
            <option>Landing Page</option>
            <option>UI / UX Design</option>
            <option>Other</option>
          </select>

          {/* MESSAGE */}

          <label htmlFor="contact-message">
            Project Details
          </label>

          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your idea..."
            rows={4}
            required
          />

          {/* ERROR MESSAGE */}

          {error && (
            <p className="contact-error" role="alert">
              {error}
            </p>
          )}

          {/* SUBMIT BUTTON */}

          <button
            className="contact-submit"
            type="submit"
          >
            Send Enquiry
            <Send size={17} />
          </button>

          <p className="form-note">
            Your email application will open with your
            enquiry ready to send.
          </p>

        </form>
      </div>

      {/* BOTTOM FOOTER */}

      <div className="contact-bottom">

        <span>PIXELCRAFT LABS</span>

        <a href="#home">
          Back to top
          <ArrowUpRight size={16} />
        </a>

      </div>

    </section>
  );
}
