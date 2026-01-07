"use client";

import { education, certifications, awards } from "@/lib/data";
import { FaUniversity, FaCertificate } from "react-icons/fa";
import { BsAwardFill, BsPatchCheckFill } from "react-icons/bs";

export default function Education() {
  return (
    <section style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <span style={{ marginRight: "0.75rem" }}>🎓</span>Academic Adventures
        </h2>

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
            <small style={{ color: "var(--color-text-muted)" }}>
              Where I learned that "It works on my machine" is not an
              acceptable excuse in production!{" "}
              <span style={{ fontSize: "1.25rem" }}>🎓</span>
            </small>
          </div>

          {/* Certifications Card */}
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
                    marginBottom: "0.5rem",
                  }}
                >
                  <BsPatchCheckFill
                    style={{ color: "#22c55e", flexShrink: 0, marginTop: "0.25rem" }}
                  />
                  <div>
                    <strong>{cert.title}</strong>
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
                    marginBottom: "0.5rem",
                  }}
                >
                  <BsAwardFill
                    style={{ color: "#eab308", flexShrink: 0, marginTop: "0.25rem" }}
                  />
                  <div>
                    <strong>{award.title}</strong>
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
      </div>
    </section>
  );
}
