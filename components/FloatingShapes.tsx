"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function FloatingShapes() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="floating-shapes">
            <motion.div
                className="shape"
                style={{
                    top: "15%",
                    left: "5%",
                    width: "150px",
                    height: "150px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(var(--color-primary-rgb), 0.1) 0%, rgba(var(--color-primary-rgb), 0) 70%)"
                }}
                animate={{
                    y: [0, -30, 0],
                    x: [0, 20, 0],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="shape"
                style={{
                    top: "60%",
                    right: "10%",
                    width: "200px",
                    height: "200px",
                    borderRadius: "30%",
                    background: "radial-gradient(circle, rgba(var(--color-accent-rgb), 0.08) 0%, rgba(var(--color-accent-rgb), 0) 70%)"
                }}
                animate={{
                    y: [0, 40, 0],
                    x: [0, -20, 0],
                    rotate: [0, 10, 0]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="shape"
                style={{
                    bottom: "10%",
                    left: "20%",
                    width: "100px",
                    height: "100px",
                    borderRadius: "20%",
                    background: "radial-gradient(circle, rgba(var(--color-primary-rgb), 0.08) 0%, rgba(var(--color-primary-rgb), 0) 70%)"
                }}
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, -10, 0]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
        </div>
    );
}
