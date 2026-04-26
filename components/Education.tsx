"use client";

import { education, certifications, awards } from "@/lib/data";
import { FaUniversity, FaCertificate, FaTrophy, FaGraduationCap } from "react-icons/fa";
import { BsAwardFill, BsPatchCheckFill } from "react-icons/bs";

export default function Education() {
  return (
    <section id="education" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <FaGraduationCap style={{ marginRight: "0.75rem", display: "inline" }} />
          Academic Adventures
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            My journey through the wonderful world of Computer Science (and
            coffee consumption)
          </p>
        </div>

        <div className="grid-2-cols">
          {/* Education Card */}
          <div
            className="card-dark"
            style={{
              padding: "1.5rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h5
              className="accent"
              style={{
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "1.25rem",
                fontWeight: "bold",
              }}
            >
              <FaUniversity />
              Education
            </h5>
            <div style={{ flexGrow: 1 }}>
              <h6
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  marginBottom: "0.5rem",
                }}
              >
                {education.degree}
              </h6>
              <p
                style={{
                  color: "var(--color-text-secondary)",
                  marginBottom: "0.25rem",
                }}
              >
                {education.institution}
              </p>
              <p
                style={{
                  color: "var(--color-text-secondary)",
                  marginBottom: "1rem",
                }}
              >
                GPA: {education.gpa} • {education.period}
              </p>
            </div>
            <div
              style={{
                background: "rgba(254, 167, 6, 0.1)",
                padding: "1rem",
                borderRadius: "0.5rem",
                border: "1px solid rgba(254, 167, 6, 0.2)",
              }}
            >
              <small
                style={{
                  color: "var(--color-text-secondary)",
                  display: "block",
                }}
              >
                {education.funFact}
              </small>
            </div>
          </div>

          {/* Certifications & Awards Card */}
          <div
            className="card-dark"
            style={{
              padding: "1.5rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h5
              className="accent"
              style={{
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "1.25rem",
                fontWeight: "bold",
              }}
            >
              <FaCertificate />
              Certifications & Awards
            </h5>
            <ul
              className="space-y-3"
              style={{ listStyle: "none", padding: 0, flexGrow: 1 }}
            >
              {certifications.map((cert, index) => (
                <li
                  key={index}
                  style={{
                    color: "var(--color-text-secondary)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  <BsPatchCheckFill
                    style={{
                      color: "#22c55e",
                      flexShrink: 0,
                      marginTop: "0.25rem",
                      fontSize: "1.2rem",
                    }}
                  />
                  <div>
                    <strong style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FaCertificate style={{ color: "var(--color-accent)" }} /> {cert.title}
                    </strong>
                    <br />
                    <small style={{ color: "var(--color-text-muted)" }}>
                      {cert.issuer} • {cert.year}
                    </small>
                  </div>
                </li>
              ))}
              {awards.map((award, index) => (
                <li
                  key={index}
                  style={{
                    color: "var(--color-text-secondary)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  <BsAwardFill
                    style={{
                      color: "#eab308",
                      flexShrink: 0,
                      marginTop: "0.25rem",
                      fontSize: "1.2rem",
                    }}
                  />
                  <div>
                    <strong style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FaTrophy style={{ color: "#eab308" }} /> {award.title}
                    </strong>
                    <br />
                    <small style={{ color: "var(--color-text-muted)" }}>
                      {award.organization} • {award.date}
                    </small>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Fun Learning Journey */}
        <div style={{ marginTop: "2rem" }}>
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
              <FaTrophy style={{ color: "#FEA706" }} />
              Learning Never Stops
            </h6>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: 0 }}>
              These certificates are great and all, but my best education comes
              from real projects, Stack Overflow at 2 AM, and that one error
              message that haunted me for 3 days before I found the missing
              semicolon. The journey from &quot;Hello World&quot; to production systems
              has been wild!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
