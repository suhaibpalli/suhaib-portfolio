"use client";

import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { BsLightningFill, BsChatDots, BsDownload, BsSun, BsMoon } from "react-icons/bs";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`navbar ${isScrolled ? "shadow-md" : ""}`}
            style={{
                background: isScrolled ? "var(--glass-bg)" : "rgba(0,0,0,0)",
                backdropFilter: isScrolled ? "blur(20px)" : "none",
                borderBottom: isScrolled ? "1px solid var(--color-border)" : "none",
                padding: isScrolled ? "0.8rem 0" : "1.5rem 0",
            }}
        >
            <div className="container-custom">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {/* Logo */}
                    <a
                        href="#home"
                        className="nav-brand"
                    >
                        Suhaib<span style={{ color: "var(--color-accent)" }}>Labs</span>
                    </a>

                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        {/* Desktop Navigation */}
                        <div className="desktop-nav" style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                            <span
                                style={{
                                    background: "var(--color-accent)",
                                    color: "#0E0E0E",
                                    fontWeight: 600,
                                    padding: "0.5rem 1rem",
                                    borderRadius: "2rem",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    fontSize: "0.85rem",
                                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                                }}
                            >
                                <BsLightningFill />
                                Available
                            </span>
                            <button
                                onClick={() => {
                                    const element = document.getElementById("contact");
                                    if (element) element.scrollIntoView({ behavior: "smooth" });
                                }}
                                className="btn-outline-custom"
                                style={{ padding: "0.5rem 1.2rem", fontSize: "0.9rem", borderRadius: "2rem" }}
                            >
                                <BsChatDots />
                                Let&apos;s Talk
                            </button>
                            <button
                                onClick={() => window.location.href = "mailto:suhaib.palli@gmail.com?subject=Portfolio%20Inquiry"}
                                className="btn-primary-custom"
                                style={{ padding: "0.5rem 1.2rem", fontSize: "0.9rem", borderRadius: "2rem" }}
                            >
                                <BsDownload />
                                Resume
                            </button>
                        </div>

                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            style={{
                                background: "var(--color-card)",
                                border: "1px solid var(--color-border)",
                                color: "var(--color-text-primary)",
                                padding: "0.6rem",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                                width: "40px",
                                height: "40px"
                            }}
                            aria-label="Toggle Theme"
                        >
                            {theme === "dark" ? <BsSun size={20} /> : <BsMoon size={18} />}
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="mobile-toggle-btn"
                            style={{
                                background: "none",
                                border: "none",
                                color: "var(--color-text-primary)",
                                fontSize: "1.5rem",
                                cursor: "pointer",
                                marginLeft: "0.5rem"
                            }}
                        >
                            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div
                        style={{
                            marginTop: "1rem",
                            padding: "1.5rem",
                            background: "var(--color-card)",
                            borderRadius: "1rem",
                            border: "1px solid var(--color-border)",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <span
                                style={{
                                    background: "var(--color-accent)",
                                    color: "#0E0E0E",
                                    fontWeight: 600,
                                    padding: "0.7rem 1rem",
                                    borderRadius: "0.8rem",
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
        </nav>
    );
}
