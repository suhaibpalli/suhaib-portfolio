"use client";

import { useEffect } from "react";

export default function ConsoleEasterEgg() {
  useEffect(() => {
    // ASCII Art Banner
    console.log(`
╔══════════════════════════════════════╗
║        Welcome to SuhaibLabs!        ║
║                                      ║
║  If you're reading this, you're      ║
║  probably a fellow developer!        ║
║                                      ║
║  Let's build something awesome       ║
║  together! 🚀                        ║
║                                      ║
║  Email: suhaib.palli@gmail.com       ║
╚══════════════════════════════════════╝
    `);

    console.log("🎯 Pro tip: Check out the Network tab to see how fast this site loads!");
    console.log("☕ Fun fact: This portfolio was built with more coffee than code!");
    console.log("🐛 Debug tip: Press Ctrl+Shift+I to explore the code. I won't judge!");
    console.log("💡 Looking for talent? Let's connect!");
  }, []);

  return null; // This component doesn't render anything
}
