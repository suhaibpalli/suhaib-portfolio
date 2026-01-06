"use client";

import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { BsLightningFill, BsChatDots, BsDownload } from "react-icons/bs";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            style={{
                background: isScrolled ? "rgba(6, 6, 6, 0.98)" : "rgba(6, 6, 6, 0.95)",
                backdropFilter: isScrolled ? "blur(20px)" : "blur(15px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                padding: "1rem 0",
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1030,
            }}
        >
            <div className="container-custom">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {/* Logo */}
                    <a
                        href="#home"
                        style={{
                            fontWeight: 700,
                            color: "#fff",
                            fontSize: "1.8rem",
                            textDecoration: "none",
                            fontFamily: "'Space Grotesk', sans-serif"
                        }}
                    >
                        Suhaib<span style={{ color: "#FEA706" }}>Labs</span>
                    </a>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{
                            display: "none",
                            background: "none",
                            border: "none",
                            color: "#FEA706",
                            fontSize: "1.5rem",
                            cursor: "pointer"
                        }}
                        className="mobile-toggle"
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    {/* Desktop Navigation */}
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <span
                            style={{
                                background: "#FEA706",
                                color: "#0E0E0E",
                                fontWeight: 600,
                                padding: "0.5rem 1rem",
                                borderRadius: "0.5rem",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "0.9rem"
                            }}
                        >
                            <BsLightningFill />
                            Available for cool projects
                        </span>
                        <button
                            onClick={() => {
                                const element = document.getElementById("contact");
                                if (element) element.scrollIntoView({ behavior: "smooth" });
                            }}
                            style={{
                                background: "transparent",
                                border: "1px solid rgba(255, 255, 255, 0.3)",
                                padding: "0.6rem 1.5rem",
                                borderRadius: "0.5rem",
                                fontWeight: 500,
                                color: "#fff",
                                cursor: "pointer",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                transition: "all 0.3s ease",
                                fontSize: "0.9rem"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = "#FEA706";
                                e.currentTarget.style.color = "#FEA706";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.3)";
                                e.currentTarget.style.color = "#fff";
                            }}
                        >
                            <BsChatDots />
                            Let&apos;s Talk
                        </button>
                        <button
                            onClick={() => window.location.href = "mailto:suhaib.palli@gmail.com?subject=Portfolio%20Inquiry"}
                            style={{
                                background: "#913CFF",
                                border: "none",
                                padding: "0.6rem 1.5rem",
                                borderRadius: "0.5rem",
                                fontWeight: 600,
                                color: "#fff",
                                cursor: "pointer",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                boxShadow: "0px 8px 25px rgba(144, 59, 255, 0.3)",
                                transition: "all 0.3s ease",
                                fontSize: "0.9rem"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "#FEA706";
                                e.currentTarget.style.boxShadow = "0px 15px 35px rgba(254, 167, 6, 0.4)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "#913CFF";
                                e.currentTarget.style.boxShadow = "0px 8px 25px rgba(144, 59, 255, 0.3)";
                            }}
                        >
                            <BsDownload />
                            Request CV
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div
                        style={{
                            marginTop: "1rem",
                            padding: "1rem",
                            background: "#060606",
                            borderRadius: "0.5rem",
                            border: "1px solid rgba(255, 255, 255, 0.1)"
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <span
                                style={{
                                    background: "#FEA706",
                                    color: "#0E0E0E",
                                    fontWeight: 600,
                                    padding: "0.5rem 1rem",
                                    borderRadius: "0.5rem",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "0.5rem"
                                }}
                            >
                                <BsLightningFill />
                                Available for cool projects
                            </span>
                            <button
                                onClick={() => {
                                    const element = document.getElementById("contact");
                                    if (element) element.scrollIntoView({ behavior: "smooth" });
                                    setIsMobileMenuOpen(false);
                                }}
                                className="btn-outline-custom"
                                style={{ width: "100%", justifyContent: "center" }}
                            >
                                <BsChatDots />
                                Let&apos;s Talk
                            </button>
                            <button
                                onClick={() => window.location.href = "mailto:suhaib.palli@gmail.com?subject=Portfolio%20Inquiry"}
                                className="btn-primary-custom"
                                style={{ width: "100%", justifyContent: "center" }}
                            >
                                <BsDownload />
                                Request CV
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
        </nav>
    );
}
