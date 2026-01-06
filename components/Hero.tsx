"use client";

import { motion } from "framer-motion";
import { FiCpu, FiSend, FiCoffee } from "react-icons/fi";
import { BsCpu, BsGear, BsLightning, BsStack } from "react-icons/bs";

export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section
            id="home"
            className="min-h-screen flex items-center pt-24 pb-16 px-4"
            style={{
                background:
                    "radial-gradient(circle at 20% 50%, rgba(145, 60, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(254, 167, 6, 0.1) 0%, transparent 50%)",
            }}
        >
            <div className="container mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid lg:grid-cols-2 gap-12 items-center"
                >
                    {/* Left Content */}
                    <div>
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 border-2 border-accent px-4 py-2 rounded-xl text-accent font-bold mb-6"
                        >
                            <FiCpu />
                            AI/ML Engineer & Full-Stack Developer
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-7xl font-bold mb-4"
                        >
                            Hi there! 👋
                            <br />
                            I&apos;m <span className="gradient-text">Muhammed Suhaib</span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-text-secondary text-xl mb-6"
                        >
                            Making machines smarter, one algorithm at a time...
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            className="text-text-secondary text-lg mb-8 leading-relaxed"
                        >
                            I&apos;m a production-focused ML engineer and full-stack developer
                            who enjoys building{" "}
                            <span className="text-accent font-semibold">real-time systems</span>,
                            training <span className="text-accent font-semibold">smart models</span>,
                            and creating{" "}
                            <span className="text-accent font-semibold">scalable web APIs</span>. When
                            I&apos;m not teaching computers to be clever, I&apos;m probably debugging
                            why they decided to be stubborn instead! 🤖
                        </motion.p>

                        {/* Fun Fact Box */}
                        <motion.div
                            variants={itemVariants}
                            className="glass-card p-6 mb-8 border-accent/30"
                        >
                            <h3 className="font-bold mb-2 text-accent flex items-center gap-2">
                                <BsCpu />
                                Fun Fact:
                            </h3>
                            <p className="text-text-secondary text-sm">
                                I once spent 6 hours debugging a model that wasn&apos;t learning, only
                                to discover I forgot to shuffle my training data. Now I have trust
                                issues with random number generators! 😅
                            </p>
                        </motion.div>

                        {/* Superpowers */}
                        <motion.div variants={itemVariants} className="mb-8">
                            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                                <BsGear className="text-accent" />
                                My Superpowers
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    { icon: <BsCpu />, text: "Making AI Less Artificial" },
                                    { icon: <BsGear />, text: "MLOps Magic" },
                                    { icon: <BsLightning />, text: "Real-time Data Wizardry" },
                                    { icon: <BsStack />, text: "Full-Stack Sorcery" },
                                ].map((skill, i) => (
                                    <span
                                        key={i}
                                        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-accent/20 hover:border-accent transition-all cursor-default"
                                    >
                                        {skill.icon}
                                        {skill.text}
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                            <a
                                href="#projects"
                                className="px-6 py-3 bg-primary rounded-xl hover:bg-accent transition-all flex items-center gap-2 font-semibold shadow-lg shadow-primary/50 hover:shadow-accent/50"
                            >
                                <FiSend />
                                See My Creations
                            </a>
                            <a
                                href="#contact"
                                className="px-6 py-3 border-2 border-white/20 rounded-xl hover:border-accent transition-all flex items-center gap-2 font-semibold"
                            >
                                <FiCoffee />
                                Coffee Chat?
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Content - Code Block */}
                    <motion.div
                        variants={itemVariants}
                        className="glass-card p-8 font-mono text-sm"
                    >
                        <div className="text-accent mb-4 flex items-center gap-2">
                            <span>$</span>
                            <span>suhaib@suhaiblabs:~$</span>
                        </div>
                        <div className="text-green-400 mb-2">&gt; python train_awesome_model.py</div>
                        <div className="text-text-secondary mb-2">
                            Training... <span className="animate-pulse">▊</span>
                        </div>
                        <div className="text-green-400 mb-4">✅ Model deployed successfully!</div>
                        <div className="text-accent">Accuracy: 99.9% 🎯</div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
