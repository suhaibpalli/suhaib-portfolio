"use client";

import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { BsLightningFill, BsChatDots, BsDownload } from "react-icons/bs";
import Link from "next/link";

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
                background: "var(--color-bg)",
                borderBottom: "4px solid #000",
                padding: "1rem 0",
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1030,
                transition: "all 0.3s ease",
            }}
            className={isScrolled ? "brutalist-shadow" : ""}
        >
            <div className="container-custom">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {/* Logo */}
                    <Link
                        href="/"
                        style={{
                            fontWeight: 800,
                            color: "#000",
                            fontSize: "2rem",
                            textDecoration: "none",
                            fontFamily: "'Space Grotesk', sans-serif",
                            textTransform: "uppercase",
                            letterSpacing: "-0.05em",
                            padding: "0.5rem 1rem",
                            background: "var(--color-accent)",
                            border: "4px solid #000",
                            boxShadow: "4px 4px 0px 0px #000"
                        }}
                    >
                        Suhaib<span style={{ color: "var(--color-primary)" }}>Labs</span>
                    </Link>

                    {/* Mobile Menu Toggle - FIXED */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="mobile-toggle-btn"
                        style={{
                            background: "var(--color-primary)",
                            border: "4px solid #000",
                            color: "#000",
                            fontSize: "1.5rem",
                            cursor: "pointer",
                            padding: "0.5rem",
                            boxShadow: "4px 4px 0px 0px #000"
                        }}
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    {/* Desktop Navigation - FIXED */}
                    <div className="desktop-nav">
                        <Link href="/blog" className="nav-link">
                            Blog
                        </Link>

                        <Link href="/#contact" className="btn-outline-custom">
                            <BsChatDots />
                            Let&apos;s Talk
                        </Link>
                        <button
                            onClick={() => window.location.href = "mailto:suhaib.palli@gmail.com?subject=Portfolio%20Inquiry"}
                            className="btn-primary-custom"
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
                            background: "#fff",
                            border: "4px solid #000",
                            boxShadow: "8px 8px 0px 0px #000"
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <Link href="/blog" className="nav-link" style={{ textAlign: 'center' }}>
                                Blog
                            </Link>
                            <Link
                                href="/#contact"
                                className="btn-outline-custom"
                                style={{ width: "100%", justifyContent: "center", display: "inline-flex" }}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <BsChatDots />
                                Let&apos;s Talk
                            </Link>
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
