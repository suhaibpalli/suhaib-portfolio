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
import { motion } from "framer-motion";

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
    <section id="contact" style={{ padding: "6rem 0" }}>
      <div className="container-custom">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="section-title">
            <FaCoffee style={{ marginRight: "0.75rem", display: "inline" }} />
            Let's Chat!
            </h2>

            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="lead-muted" style={{ maxWidth: "700px", margin: "0 auto" }}>
                Ready to build something awesome together? Whether you need AI
                magic, web wizardry, or just want to discuss the best debugging
                strategies at 2 AM, I'm here for it!
            </p>
            <p
                style={{
                color: "var(--color-text-secondary)",
                marginTop: "1rem",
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
        </motion.div>

        {/* Random Tech Fact - Rotating */}
        <motion.div
            style={{ marginBottom: "3rem" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="card-glass" style={{ padding: "1.5rem", textAlign: "center", border: "1px dashed var(--color-accent)", background: "rgba(var(--color-accent-rgb), 0.05)" }}>
            <h6
              style={{
                marginBottom: "0.75rem",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                color: "var(--color-accent)"
              }}
            >
              <FaLightbulb />
              Random Tech Trivia
            </h6>
            <motion.p
              key={currentFact}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                color: "var(--color-text-secondary)",
                marginBottom: 0,
                minHeight: "1.5rem",
                fontStyle: "italic"
              }}
            >
              "{currentFact}"
            </motion.p>
          </div>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          className="grid-3-cols"
          style={{ maxWidth: "900px", margin: "0 auto" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Email */}
          <motion.div
            className="card-glass"
            whileHover={{ y: -10 }}
            style={{
              padding: "2rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <div style={{ background: "rgba(var(--color-primary-rgb), 0.1)", padding: "1rem", borderRadius: "50%", marginBottom: "1.5rem", color: "var(--color-primary)" }}>
                <FaEnvelope size={28} />
            </div>
            <h6
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                marginBottom: "0.5rem",
                textAlign: "center",
              }}
            >
              Email Me
            </h6>
            <a
              href={`mailto:${personalInfo.email}`}
              className="accent"
              style={{ textDecoration: "none", textAlign: "center", marginBottom: "0.5rem", fontWeight: 500 }}
            >
              {personalInfo.email}
            </a>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.9rem",
                textAlign: "center",
                marginBottom: 0
              }}
            >
              I promise to reply faster than government bureaucracy! Usually
              within 24 hours.
            </p>
          </motion.div>

          {/* Phone */}
          <motion.div
            className="card-glass"
            whileHover={{ y: -10 }}
            style={{
              padding: "2rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <div style={{ background: "rgba(var(--color-accent-rgb), 0.1)", padding: "1rem", borderRadius: "50%", marginBottom: "1.5rem", color: "var(--color-accent)" }}>
                <FaPhone size={28} />
            </div>
            <h6
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                marginBottom: "0.5rem",
                textAlign: "center",
              }}
            >
              Call Me
            </h6>
            <a
              href={`tel:${personalInfo.phone}`}
              className="accent"
              style={{ textDecoration: "none", textAlign: "center", marginBottom: "0.5rem", fontWeight: 500 }}
            >
              {personalInfo.phone}
            </a>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.9rem",
                textAlign: "center",
                marginBottom: 0
              }}
            >
              Best hours: 9 AM - 9 PM IST (but I'm flexible for interesting
              projects!)
            </p>
          </motion.div>

          {/* LinkedIn */}
          <motion.div
            className="card-glass"
            whileHover={{ y: -10 }}
            style={{
              padding: "2rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <div style={{ background: "rgba(0, 119, 181, 0.1)", padding: "1rem", borderRadius: "50%", marginBottom: "1.5rem", color: "#0077b5" }}>
                <FaLinkedin size={28} />
            </div>
            <h6
              style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                marginBottom: "0.5rem",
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
              style={{ textDecoration: "none", textAlign: "center", marginBottom: "0.5rem", fontWeight: 500 }}
            >
              Connect with me
            </a>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.9rem",
                textAlign: "center",
                marginBottom: 0
              }}
            >
              Where I pretend to be professional and post about code
            </p>
          </motion.div>
        </motion.div>

        {/* Ready for Liftoff CTA */}
        <motion.div
            style={{ marginTop: "4rem" }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="card-glass" style={{
              background: "linear-gradient(135deg, rgba(var(--color-primary-rgb), 0.1) 0%, rgba(var(--color-accent-rgb), 0.1) 100%)",
              padding: "3rem 2rem",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.1)"
          }}>
            <h5
              style={{
                fontSize: "1.5rem",
                fontWeight: 800,
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
              }}
            >
              <FaRocket style={{ color: "var(--color-accent)" }} />
              Ready for Liftoff?
            </h5>
            <p
              style={{
                color: "var(--color-text-secondary)",
                marginBottom: "2rem",
                maxWidth: "700px",
                marginLeft: "auto",
                marginRight: "auto",
                fontSize: "1.05rem"
              }}
            >
              I'm currently available for exciting projects, technical
              consulting, and code reviews. Bonus points if your project
              involves solving interesting problems with AI/ML or real-time
              systems! Extra bonus points if you have good coffee at your
              office. <FaCoffee style={{ fontSize: "1rem", display: "inline", marginLeft: "0.25rem", color: "var(--color-primary)" }} />
            </p>
            <div className="contact-buttons" style={{ marginTop: "2rem" }}>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`mailto:${personalInfo.email}?subject=Start%20a%20Project&body=Hi%20Suhaib%2C%0D%0A%0D%0AI'd%20like%20to%20discuss%20a%20project%20with%20you...`}
                className="btn-primary-custom"
                style={{
                  fontSize: "1rem",
                  padding: "0.8rem 1.8rem",
                  borderRadius: "2rem"
                }}
              >
                <FaPaperPlane />
                Start a Project
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`mailto:${personalInfo.email}?subject=Coffee%20Chat&body=Hi%20Suhaib%2C%0D%0A%0D%0ALet's%20grab%20a%20virtual%20coffee%20and%20chat!`}
                className="btn-outline-custom"
                style={{
                  fontSize: "1rem",
                  padding: "0.8rem 1.8rem",
                  borderRadius: "2rem"
                }}
              >
                <FaCoffee />
                Coffee Chat
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-custom"
                style={{
                  fontSize: "1rem",
                  padding: "0.8rem 1.8rem",
                  borderRadius: "2rem"
                }}
              >
                <FaGithub />
                Check My Code
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* P.S. Section */}
        <div style={{ marginTop: "3rem", textAlign: "center" }}>
          <p
            style={{
              color: "var(--color-text-muted)",
              fontSize: "0.9rem",
              fontStyle: "italic",
            }}
          >
            P.S. - If you made it this far, you either really like my work or
            you're procrastinating. Either way, let's connect! <FaRocket style={{ fontSize: "1rem", display: "inline", marginLeft: "0.25rem", color: "var(--color-accent)" }} />
          </p>
        </div>
      </div>
    </section>
  );
}
