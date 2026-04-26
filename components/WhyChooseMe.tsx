"use client";

import { whyChooseMe } from "@/lib/data";
import { FaStar, FaRocket, FaBullseye, FaBolt, FaComments, FaWrench, FaSmile } from "react-icons/fa";

export default function WhyChooseMe() {
  return (
    <section id="why-choose-me" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <FaStar style={{ marginRight: "0.75rem", display: "inline" }} />
          Why Work With Me?
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            Besides my sparkling personality and questionable sense of humor?
            Here&apos;s what sets me apart:
          </p>
        </div>

        <div className="grid-3-cols">
          {whyChooseMe.map((reason, index) => (
            <div
              key={index}
              className="card-dark"
              style={{ padding: "1.5rem", textAlign: "center" }}
            >
              {(() => {
                const iconMap: { [key: string]: React.ElementType } = {
                  rocket: FaRocket,
                  target: FaBullseye,
                  lightning: FaBolt,
                  message: FaComments,
                  wrench: FaWrench,
                  smile: FaSmile,
                };
                const ReasonIcon = iconMap[reason.icon] || FaStar;
                return (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: "3rem",
                      marginBottom: "1rem",
                      color: "var(--color-accent)",
                      width: "100%",
                    }}
                    className="bounce-animation"
                  >
                    <ReasonIcon />
                  </div>
                );
              })()}
              <h5
                className="accent"
                style={{
                  fontSize: "1.15rem",
                  fontWeight: "bold",
                  marginBottom: "0.75rem",
                }}
              >
                {reason.title}
              </h5>
              <p
                style={{
                  color: "var(--color-text-secondary)",
                  marginBottom: 0,
                  fontSize: "0.95rem",
                }}
              >
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial-style box */}
        <div style={{ marginTop: "3rem" }}>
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
              💬 What People Say
            </h6>
            <p
              style={{
                color: "var(--color-text-secondary)",
                marginBottom: 0,
                fontStyle: "italic",
              }}
            >
              &quot;He actually reads documentation before asking questions. It&apos;s weird.&quot; - A confused colleague
              <br />
              <br />
              &quot;His code comments are funnier than most standup comedy.&quot; - Anonymous code reviewer
              <br />
              <br />
              &quot;I thought &apos;production-ready&apos; was a myth until I saw his work.&quot; - Skeptical project manager
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
