"use client";

import { useEffect, useState } from "react";

const SPLASH_LINES = [
  "Also try FloatChat!",
  "100% handcrafted!",
  "Now with shaders!",
  "Built in Next.js!",
  "dark_1410 was here",
  "It came from a hostel!",
  "RAG-powered!",
  "Minecraft + portfolio!",
  "Deployed on Vercel!",
  "As seen in IIIT Kottayam!",
  "Powered by lanterns!",
  "Three.js inside!",
];

export default function SplashText() {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    setText(SPLASH_LINES[Math.floor(Math.random() * SPLASH_LINES.length)]);
  }, []);

  if (!text) return null;

  return (
    <span
      className="splash-text pointer-events-none absolute bottom-[10%] -right-6 whitespace-nowrap text-[10px] text-[#ffff00] sm:-right-10 sm:text-base md:text-xl"
      style={{
        fontFamily: "var(--font-monocraft)",
        textShadow: "2px 2px 0 #3f3f3f",
      }}
    >
      {text}
    </span>
  );
}
