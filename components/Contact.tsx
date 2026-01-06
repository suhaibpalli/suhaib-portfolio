"use client";

import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import { BsGlobe } from "react-icons/bs";

const contactInfo = [
  {
    icon: <FiMail />,
    label: "Email",
    value: "suhaib.palli@gmail.com",
    link: "mailto:suhaib.palli@gmail.com",
  },
  {
    icon: <FiPhone />,
    label: "Phone",
    value: "+91 91504 48003",
    link: "tel:+919150448003",
  },
  {
    icon: <FiMapPin />,
    label: "Location",
    value: "Chennai, Tamil Nadu",
    link: "#",
  },
];

const socialLinks = [
  {
    icon: <FiGithub />,
    label: "GitHub",
    value: "suhaibpalli",
    link: "https://github.com/suhaibpalli",
    color: "hover:text-gray-400",
  },
  {
    icon: <FiLinkedin />,
    label: "LinkedIn",
    value: "muhammed-suhaib",
    link: "https://linkedin.com/in/muhammed-suhaib-07682b150",
    color: "hover:text-blue-500",
  },
  {
    icon: <BsGlobe />,
    label: "Portfolio",
    value: "suhaibport.netlify.app",
    link: "https://suhaibport.netlify.app",
    color: "hover:text-accent",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-bg-card/30">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 relative"
        >
          Let&apos;s Connect!
          <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-20 h-1 bg-accent rounded-full" />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-text-secondary mb-16 max-w-2xl mx-auto"
        >
          Got a cool project in mind? Need help with ML/AI? Or just want to chat about
          tech over coffee? ☕ Drop me a message!
        </motion.p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          {contactInfo.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center hover-lift group"
            >
              <div className="text-4xl text-accent mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="font-semibold mb-2">{item.label}</h3>
              <p className="text-text-secondary text-sm">{item.value}</p>
            </motion.a>
          ))}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-center mb-6">Find Me Online</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card p-6 text-center hover-lift group ${social.color}`}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {social.icon}
                </div>
                <h4 className="font-semibold mb-2">{social.label}</h4>
                <p className="text-text-muted text-sm">/{social.value}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-8 max-w-2xl mx-auto border-accent/30">
            <h3 className="text-2xl font-bold mb-4">Ready to Work Together?</h3>
            <p className="text-text-secondary mb-6">
              I&apos;m currently available for freelance projects, consulting, and
              full-time opportunities. Let&apos;s build something amazing! 🚀
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:suhaib.palli@gmail.com?subject=Let's%20Work%20Together"
                className="px-8 py-3 bg-primary rounded-xl hover:bg-accent transition-all font-semibold shadow-lg shadow-primary/50 hover:shadow-accent/50"
              >
                Send Email
              </a>
              <a
                href="mailto:suhaib.palli@gmail.com?subject=CV%20Request"
                className="px-8 py-3 border-2 border-white/20 rounded-xl hover:border-accent transition-all font-semibold"
              >
                Request CV
              </a>
            </div>
          </div>
        </motion.div>

        {/* Fun Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-text-muted text-sm italic">
            💡 Response time: Faster than my code compiles (usually within 24 hours)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
