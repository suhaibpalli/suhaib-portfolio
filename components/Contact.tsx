"use client";

import { useState, useEffect } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaMapMarkerAlt,
  FaRocket,
  FaPaperPlane,
  FaCoffee,
  FaGithub,
  FaLightbulb,
} from "react-icons/fa";
import { personalInfo, techFacts } from "@/lib/data";

export default function Contact() {
  const [currentFact, setCurrentFact] = useState("");

  useEffect(() => {
    // Show random tech fact on load
    const randomFact = techFacts[Math.floor(Math.random() * techFacts.length)];
    setCurrentFact(randomFact);

    // Change fact every 10 seconds
    const interval = setInterval(() => {
      const newFact = techFacts[Math.floor(Math.random() * techFacts.length)];
      setCurrentFact(newFact);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contact" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <FaCoffee style={{ marginRight: "0.75rem", display: "inline" }} />
          Let's Chat!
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
            Based in {personalInfo.location} (but available globally via the
            magic of internet!)
          </p>
        </div>

        {/* Random Tech Fact - Rotating */}
        <div style={{ marginBottom: "2rem" }}>
          <div className="fun-fact">
            <h6
              style={{
                marginBottom: "0.75rem",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              <FaLightbulb style={{ color: "#FEA706" }} />
              Random Tech Trivia (refreshes every 10s)
            </h6>
            <p
              style={{
                color: "var(--color-text-secondary)",
                marginBottom: 0,
                minHeight: "2rem",
              }}
            >
              {currentFact}
            </p>
          </div>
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
                textAlign: "center",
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
              I promise to reply faster than government bureaucracy! Usually
              within 24 hours. <FaEnvelope style={{ fontSize: "1rem", display: "inline", marginLeft: "0.25rem" }} />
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
                textAlign: "center",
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
              Best hours: 9 AM - 9 PM IST (but I'm flexible for interesting
              projects!)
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
                textAlign: "center",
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
              Where I pretend to be professional and post about code
            </p>
          </div>
        </div>

        {/* Ready for Liftoff CTA */}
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
              systems! Extra bonus points if you have good coffee at your
              office. <FaCoffee style={{ fontSize: "1rem", display: "inline", marginLeft: "0.25rem" }} />
            </p>
            <div className="contact-buttons">
              <a
                href={`mailto:${personalInfo.email}?subject=Start%20a%20Project&body=Hi%20Suhaib%2C%0D%0A%0D%0AI'd%20like%20to%20discuss%20a%20project%20with%20you...`}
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
                href={`mailto:${personalInfo.email}?subject=Coffee%20Chat&body=Hi%20Suhaib%2C%0D%0A%0D%0ALet's%20grab%20a%20virtual%20coffee%20and%20chat!`}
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

        {/* P.S. Section */}
        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <p
            style={{
              color: "var(--color-text-muted)",
              fontSize: "0.9rem",
              fontStyle: "italic",
            }}
          >
            P.S. - If you made it this far, you either really like my work or
            you're procrastinating. Either way, let's connect! <FaRocket style={{ fontSize: "1rem", display: "inline", marginLeft: "0.25rem" }} />
          </p>
        </div>
      </div>
    </section>
  );
}
