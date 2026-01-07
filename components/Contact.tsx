"use client";

import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaMapMarkerAlt,
  FaRocket,
  FaPaperPlane,
  FaCoffee,
  FaGithub,
} from "react-icons/fa";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <span style={{ marginRight: "0.75rem" }}>☕</span>Let's Chat!
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            Ready to build something awesome together? Whether you need AI
            magic, web wizardry, or just want to discuss the best debugging
            strategies at 2 AM, I'm here for it!
          </p>
          <p
            style={{
              color: "var(--color-text-secondary)",
              marginTop: "0.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            <FaMapMarkerAlt className="accent" />
            Based in {personalInfo.location} (but available globally!)
          </p>
        </div>

        {/* Contact Cards */}
        <div
          className="grid-3-cols"
          style={{ maxWidth: "900px", margin: "0 auto" }}
        >
          {/* Email */}
          <div
            className="contact-item"
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <FaEnvelope
              style={{
                color: "var(--color-accent)",
                fontSize: "2.5rem",
                marginBottom: "1rem",
              }}
            />
            <h6
              style={{
                fontSize: "1.1rem",
                fontWeight: 600,
                marginBottom: "0.25rem",
              }}
            >
              Email Me
            </h6>
            <a
              href={`mailto:${personalInfo.email}`}
              className="accent"
              style={{ textDecoration: "none", textAlign: "center" }}
            >
              {personalInfo.email}
            </a>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.875rem",
                marginTop: "0.5rem",
                textAlign: "center",
              }}
            >
              I promise to reply faster than government bureaucracy!
            </p>
          </div>

          {/* Phone */}
          <div
            className="contact-item"
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <FaPhone
              style={{
                color: "var(--color-accent)",
                fontSize: "2.5rem",
                marginBottom: "1rem",
              }}
            />
            <h6
              style={{
                fontSize: "1.1rem",
                fontWeight: 600,
                marginBottom: "0.25rem",
              }}
            >
              Call Me
            </h6>
            <a
              href={`tel:${personalInfo.phone}`}
              className="accent"
              style={{ textDecoration: "none", textAlign: "center" }}
            >
              {personalInfo.phone}
            </a>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.875rem",
                marginTop: "0.5rem",
                textAlign: "center",
              }}
            >
              Best hours: 9 AM - 9 PM IST
            </p>
          </div>

          {/* LinkedIn */}
          <div
            className="contact-item"
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <FaLinkedin
              style={{
                color: "var(--color-accent)",
                fontSize: "2.5rem",
                marginBottom: "1rem",
              }}
            />
            <h6
              style={{
                fontSize: "1.1rem",
                fontWeight: 600,
                marginBottom: "0.25rem",
              }}
            >
              LinkedIn
            </h6>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="accent"
              style={{ textDecoration: "none", textAlign: "center" }}
            >
              Connect with me
            </a>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.875rem",
                marginTop: "0.5rem",
                textAlign: "center",
              }}
            >
              Where I pretend to be professional 😄
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div style={{ marginTop: "3rem" }}>
          <div className="fun-fact">
            <h5
              style={{
                fontSize: "1.25rem",
                fontWeight: "bold",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              <FaRocket style={{ color: "var(--color-accent)" }} />
              Ready for Liftoff?
            </h5>
            <p
              style={{
                color: "var(--color-text-secondary)",
                marginBottom: "1.5rem",
              }}
            >
              I'm currently available for exciting projects, technical
              consulting, and code reviews. Bonus points if your project
              involves solving interesting problems with AI/ML or real-time
              systems!
            </p>
            <div className="contact-buttons">
              <a
                href={`mailto:${personalInfo.email}?subject=Start%20a%20Project`}
                className="btn-primary-custom"
                style={{
                  fontSize: "1.1rem",
                  padding: "0.75rem 1.5rem",
                }}
              >
                <FaPaperPlane />
                Start a Project
              </a>
              <a
                href={`mailto:${personalInfo.email}?subject=Coffee%20Chat`}
                className="btn-outline-custom"
                style={{
                  fontSize: "1.1rem",
                  padding: "0.75rem 1.5rem",
                }}
              >
                <FaCoffee />
                Coffee Chat
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-custom"
                style={{
                  fontSize: "1.1rem",
                  padding: "0.75rem 1.5rem",
                }}
              >
                <FaGithub />
                Check My Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
