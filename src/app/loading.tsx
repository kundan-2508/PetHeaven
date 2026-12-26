"use client";

import { useState } from "react";
import Image from "next/image";

const cuteMessages = [
  { title: "Wagging our tails...", subtitle: "🐶 Preparing belly rubs & cozy beds! 🐱" },
  { title: "Fetching treats...", subtitle: "🦴 Almost there, good human! 🐾" },
  { title: "Chasing our tails...", subtitle: "🌀 Round and round we go! 🐕" },
  { title: "Sniffing around...", subtitle: "👃 Finding the coziest spots! 🛏️" },
  { title: "Doing zoomies...", subtitle: "💨 Be right back with cuddles! 💕" },
  { title: "Stretching our paws...", subtitle: "🐱 Getting ready to welcome you! 🤗" },
  { title: "Fluffing the beds...", subtitle: "☁️ Making everything purr-fect! ✨" },
  { title: "Counting kibbles...", subtitle: "🍖 Yummy things coming your way! 🥣" },
];

export default function Loading() {
  const [message] = useState(() => cuteMessages[Math.floor(Math.random() * cuteMessages.length)]);

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-3xl animate-float opacity-40">💕</div>
        <div className="absolute top-32 right-16 text-2xl animate-float opacity-30" style={{ animationDelay: "0.5s" }}>🐾</div>
        <div className="absolute bottom-32 left-20 text-2xl animate-float opacity-30" style={{ animationDelay: "1s" }}>✨</div>
        <div className="absolute bottom-20 right-10 text-3xl animate-float opacity-40" style={{ animationDelay: "1.5s" }}>💖</div>
        <div className="absolute top-1/4 left-1/4 text-xl animate-float opacity-20" style={{ animationDelay: "0.3s" }}>🦴</div>
        <div className="absolute top-1/3 right-1/4 text-xl animate-float opacity-20" style={{ animationDelay: "0.8s" }}>🐟</div>
      </div>

      {/* Logo */}
      <div className="mb-6 animate-pulse">
        <Image src="/logo.png" alt="Pet Heaven" width={150} height={60} className="h-16 w-auto" />
      </div>

      {/* Cute bouncing pets */}
      <div className="flex items-end gap-6 mb-8">
        {/* Dog */}
        <div className="animate-bounce" style={{ animationDuration: "0.8s" }}>
          <div className="text-6xl">🐕</div>
        </div>

        {/* Paw prints walking */}
        <div className="flex gap-2 items-end">
          <div className="animate-bounce" style={{ animationDelay: "0ms", animationDuration: "0.6s" }}>
            <svg className="w-6 h-6 text-[var(--primary)] rotate-[-20deg]" viewBox="0 0 60 60" fill="currentColor">
              <ellipse cx="30" cy="38" rx="10" ry="12" />
              <circle cx="18" cy="22" r="6" />
              <circle cx="42" cy="22" r="6" />
              <circle cx="12" cy="34" r="5" />
              <circle cx="48" cy="34" r="5" />
            </svg>
          </div>
          <div className="animate-bounce" style={{ animationDelay: "150ms", animationDuration: "0.6s" }}>
            <svg className="w-6 h-6 text-[var(--secondary)] rotate-[20deg]" viewBox="0 0 60 60" fill="currentColor">
              <ellipse cx="30" cy="38" rx="10" ry="12" />
              <circle cx="18" cy="22" r="6" />
              <circle cx="42" cy="22" r="6" />
              <circle cx="12" cy="34" r="5" />
              <circle cx="48" cy="34" r="5" />
            </svg>
          </div>
          <div className="animate-bounce" style={{ animationDelay: "300ms", animationDuration: "0.6s" }}>
            <svg className="w-6 h-6 text-[var(--accent)] rotate-[-20deg]" viewBox="0 0 60 60" fill="currentColor">
              <ellipse cx="30" cy="38" rx="10" ry="12" />
              <circle cx="18" cy="22" r="6" />
              <circle cx="42" cy="22" r="6" />
              <circle cx="12" cy="34" r="5" />
              <circle cx="48" cy="34" r="5" />
            </svg>
          </div>
          <div className="animate-bounce" style={{ animationDelay: "450ms", animationDuration: "0.6s" }}>
            <svg className="w-6 h-6 text-[var(--primary)] rotate-[20deg]" viewBox="0 0 60 60" fill="currentColor">
              <ellipse cx="30" cy="38" rx="10" ry="12" />
              <circle cx="18" cy="22" r="6" />
              <circle cx="42" cy="22" r="6" />
              <circle cx="12" cy="34" r="5" />
              <circle cx="48" cy="34" r="5" />
            </svg>
          </div>
        </div>

        {/* Cat */}
        <div className="animate-bounce" style={{ animationDuration: "0.8s", animationDelay: "0.4s" }}>
          <div className="text-6xl">🐈</div>
        </div>
      </div>

      {/* Loading bar */}
      <div className="w-48 h-2 bg-[var(--secondary)]/30 rounded-full overflow-hidden mb-6">
        <div className="h-full bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] rounded-full animate-loading-bar"></div>
      </div>

      {/* Text */}
      <p className="text-2xl font-bold text-[var(--text)] animate-pulse">
        {message.title}
      </p>
      <p className="text-base text-[var(--text-light)] mt-2">
        {message.subtitle}
      </p>

      <style jsx>{`
        @keyframes loading-bar {
          0% { width: 0%; margin-left: 0%; }
          50% { width: 60%; margin-left: 20%; }
          100% { width: 0%; margin-left: 100%; }
        }
        .animate-loading-bar {
          animation: loading-bar 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
