"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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

function CuteLoader() {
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

function PawIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" fill="currentColor">
      <ellipse cx="30" cy="38" rx="10" ry="12" />
      <circle cx="18" cy="22" r="6" />
      <circle cx="42" cy="22" r="6" />
      <circle cx="12" cy="34" r="5" />
      <circle cx="48" cy="34" r="5" />
    </svg>
  );
}

function HeartIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function BoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 32" fill="currentColor">
      <ellipse cx="8" cy="8" rx="8" ry="8" />
      <ellipse cx="8" cy="24" rx="8" ry="8" />
      <ellipse cx="56" cy="8" rx="8" ry="8" />
      <ellipse cx="56" cy="24" rx="8" ry="8" />
      <rect x="8" y="10" width="48" height="12" rx="4" />
    </svg>
  );
}

function DogIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor">
      <ellipse cx="50" cy="65" rx="30" ry="25" />
      <circle cx="50" cy="35" r="22" />
      <ellipse cx="30" cy="18" rx="10" ry="15" />
      <ellipse cx="70" cy="18" rx="10" ry="15" />
      <circle cx="42" cy="32" r="4" fill="#5D4E4E" />
      <circle cx="58" cy="32" r="4" fill="#5D4E4E" />
      <ellipse cx="50" cy="42" rx="6" ry="4" fill="#5D4E4E" />
      <ellipse cx="50" cy="48" rx="3" ry="2" fill="#FFB5A7" />
    </svg>
  );
}

function CatIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor">
      <ellipse cx="50" cy="60" rx="25" ry="30" />
      <circle cx="50" cy="35" r="20" />
      <polygon points="25,30 35,10 40,30" />
      <polygon points="75,30 65,10 60,30" />
      <ellipse cx="42" cy="32" rx="3" ry="4" fill="#5D4E4E" />
      <ellipse cx="58" cy="32" rx="3" ry="4" fill="#5D4E4E" />
      <ellipse cx="50" cy="40" rx="4" ry="3" fill="#FFB5A7" />
      <path d="M46 44 Q50 48 54 44" stroke="#5D4E4E" strokeWidth="2" fill="none" />
    </svg>
  );
}

function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--primary)]/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
            <Image src="/logo.png" alt="Pet Heaven" width={140} height={56} className="h-14 w-auto" />
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-[var(--text)] hover:text-[var(--primary)] transition-colors font-semibold">Services</a>
            <a href="#pricing" className="text-[var(--text)] hover:text-[var(--primary)] transition-colors font-semibold">Pricing</a>
            <a href="#about" className="text-[var(--text)] hover:text-[var(--primary)] transition-colors font-semibold">About</a>
          </div>
          <Link href="/book" className="btn-primary text-base px-6 py-2">
            Book Now 🐾
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 paw-pattern relative overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[var(--secondary)] blob opacity-50 animate-float" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[var(--accent)] blob-alt opacity-30 animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-40 right-20 w-20 h-20 bg-[var(--primary)] blob opacity-40 animate-float" style={{ animationDelay: "0.5s" }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6">
                <HeartIcon className="w-5 h-5 text-[var(--primary)] animate-heartbeat" />
                <span className="text-sm font-semibold text-[var(--text)]">Made with Love in Bangalore 📍</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-[var(--text)] leading-tight mb-6">
                We Don&apos;t Run a Business,{" "}
                <span className="text-[var(--primary)]">We Love Pets</span>
                <span className="inline-block animate-wag ml-2">🐕</span>
              </h1>
              <p className="text-xl text-[var(--text-light)] mb-8 max-w-lg mx-auto lg:mx-0">
                This isn&apos;t a business — it&apos;s our passion. Based in <strong>Bangalore</strong>, we open our home to your furry babies because we genuinely love caring for them.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/book" className="btn-primary text-lg">
                  Book a Stay 🏠
                </Link>
                <a href="#services" className="btn-secondary text-lg">
                  Our Services
                </a>
              </div>
            </div>
            <div className="flex-1 flex justify-center relative">
              <div className="relative">
                <div className="w-72 h-72 lg:w-96 lg:h-96 bg-[var(--primary)] blob flex items-center justify-center">
                  <DogIcon className="w-48 h-48 lg:w-64 lg:h-64 text-white animate-bounce-soft" />
                </div>
                <div className="absolute -bottom-4 -left-8 w-24 h-24 bg-[var(--secondary)] blob-alt flex items-center justify-center">
                  <CatIcon className="w-16 h-16 text-white" />
                </div>
                <div className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-lg animate-bounce-soft" style={{ animationDelay: "0.3s" }}>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-[var(--text)] mt-1">70+ Happy Pets!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <BoneIcon className="w-8 h-4 text-[var(--primary)]" />
              <span className="text-sm font-bold text-[var(--primary)] uppercase tracking-wider">What We Offer</span>
              <BoneIcon className="w-8 h-4 text-[var(--primary)]" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-4">
              Pawsome Services 🐾
            </h2>
            <p className="text-lg text-[var(--text-light)] max-w-2xl mx-auto">
              We treat your pets like family! Here&apos;s everything we offer to make their stay amazing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🏨",
                title: "Cozy Boarding",
                description: "Comfortable rooms with soft bedding, climate control, and 24/7 supervision for your peace of mind.",
                color: "var(--primary)",
              },
              {
                icon: "🍖",
                title: "Yummy Meals",
                description: "Nutritious, tasty meals served on schedule. We accommodate special diets and preferences!",
                color: "var(--secondary)",
              },
              {
                icon: "🎾",
                title: "Playtime Fun",
                description: "Daily play sessions, toys, and activities to keep your pet entertained and exercised.",
                color: "var(--accent)",
              },
              {
                icon: "✨",
                title: "Grooming on Request",
                description: "Need a quick brush or bath? Just let us know and we'll keep your pet looking neat and tidy!",
                color: "var(--primary)",
              },
              {
                icon: "💊",
                title: "Medical Care",
                description: "We handle medication schedules and have vet partnerships for any health needs.",
                color: "var(--secondary)",
              },
              {
                icon: "📸",
                title: "Photo Updates",
                description: "Get daily photos and updates of your pet having the time of their life!",
                color: "var(--accent)",
              },
            ].map((service, index) => (
              <div key={index} className="cute-card group">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: service.color + "30" }}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[var(--text)] mb-2">{service.title}</h3>
                <p className="text-[var(--text-light)]">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-[var(--background-alt)] paw-pattern">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <HeartIcon className="w-5 h-5 text-[var(--primary)]" />
              <span className="text-sm font-bold text-[var(--primary)] uppercase tracking-wider">Care Contribution</span>
              <HeartIcon className="w-5 h-5 text-[var(--primary)]" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-4">
              Just Covering the Basics 💕
            </h2>
            <p className="text-lg text-[var(--text-light)] max-w-2xl mx-auto">
              We&apos;re not in it for profit — these contributions simply help us cover food, supplies, and care essentials.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Cat Pricing */}
            <div className="cute-card relative">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[var(--accent)]">
                <span className="text-3xl">🐈</span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text)] mb-2">Cat Boarding</h3>
              <div className="mb-4">
                <span className="text-4xl font-extrabold text-[var(--text)]">₹500</span>
                <span className="text-[var(--text-light)]"> per day</span>
              </div>
              <ul className="space-y-3 mb-6">
                {["Cozy private space", "2 meals daily", "Playtime & cuddles", "24/7 supervision", "Daily photo updates"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-[var(--text)]">
                    <span className="text-[var(--primary)]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/book?pet=cat"
                className="block text-center py-3 rounded-full font-bold transition-all hover:scale-105 bg-[var(--accent)] text-white"
              >
                Book Now
              </Link>
            </div>

            {/* Dog Pricing */}
            <div className="cute-card relative ring-4 ring-[var(--primary)]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--primary)] text-white px-4 py-1 rounded-full text-sm font-bold">
                Most Popular 🌟
              </div>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[var(--primary)]">
                <span className="text-3xl">🐕</span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text)] mb-2">Dog Boarding</h3>
              <div className="mb-4">
                <span className="text-4xl font-extrabold text-[var(--text)]">₹600-1200</span>
                <span className="text-[var(--text-light)]"> per day</span>
              </div>
              <ul className="space-y-3 mb-6">
                {["Spacious room", "2 meals + treats", "Daily walks & playtime", "24/7 supervision", "Daily photo updates"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-[var(--text)]">
                    <span className="text-[var(--primary)]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/book?pet=dog"
                className="block text-center py-3 rounded-full font-bold transition-all hover:scale-105 bg-[var(--primary)] text-white"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 relative">
              <div className="w-full max-w-md mx-auto">
                <div className="bg-[var(--secondary)] blob-alt p-8 relative">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-3xl p-6 text-center cute-card">
                      <span className="text-4xl mb-2 block">🐕</span>
                      <span className="text-3xl font-extrabold text-[var(--text)]">20+</span>
                      <p className="text-sm text-[var(--text-light)]">Happy Dogs</p>
                    </div>
                    <div className="bg-white rounded-3xl p-6 text-center cute-card">
                      <span className="text-4xl mb-2 block">🐈</span>
                      <span className="text-3xl font-extrabold text-[var(--text)]">50+</span>
                      <p className="text-sm text-[var(--text-light)]">Happy Cats</p>
                    </div>
                    <div className="bg-white rounded-3xl p-6 text-center cute-card">
                      <span className="text-4xl mb-2 block">⭐</span>
                      <span className="text-3xl font-extrabold text-[var(--text)]">4.9</span>
                      <p className="text-sm text-[var(--text-light)]">Rating</p>
                    </div>
                    <div className="bg-white rounded-3xl p-6 text-center cute-card">
                      <span className="text-4xl mb-2 block">🎉</span>
                      <span className="text-3xl font-extrabold text-[var(--text)]">5+</span>
                      <p className="text-sm text-[var(--text-light)]">Years</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 mb-4">
                <PawIcon className="w-5 h-5 text-[var(--primary)]" />
                <span className="text-sm font-bold text-[var(--primary)] uppercase tracking-wider">About Us</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-6">
                This Is Our Passion, Not a Business 💖
              </h2>
              <p className="text-lg text-[var(--text-light)] mb-6">
                We&apos;re not running a commercial pet boarding facility — we&apos;re pet lovers based in <strong>Bangalore</strong> who opened our hearts and home
                to furry friends who need a loving place to stay. Every pet that comes to us becomes part of our family.
              </p>
              <p className="text-lg text-[var(--text-light)] mb-8">
                The small fee we charge simply helps cover food, supplies, and care essentials. Our real reward?
                Seeing happy, wagging tails and knowing your beloved pets are safe, loved, and having the best time! 🐾
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <div className="flex items-center gap-2 bg-[var(--background)] px-4 py-2 rounded-full">
                  <span>📍</span>
                  <span className="font-semibold">Bangalore Based</span>
                </div>
                <div className="flex items-center gap-2 bg-[var(--background)] px-4 py-2 rounded-full">
                  <span>💕</span>
                  <span className="font-semibold">Pure Love</span>
                </div>
                <div className="flex items-center gap-2 bg-[var(--background)] px-4 py-2 rounded-full">
                  <span>🏠</span>
                  <span className="font-semibold">Home Environment</span>
                </div>
                <div className="flex items-center gap-2 bg-[var(--background)] px-4 py-2 rounded-full">
                  <span>🤗</span>
                  <span className="font-semibold">Personal Care</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">
            Your Pet Deserves Love While You&apos;re Away 🎉
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let us shower your furry friend with cuddles, playtime, and all the love they deserve!
          </p>
          <Link href="/book" className="inline-block bg-white text-[var(--primary)] px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg">
            Book Your Pet&apos;s Stay Now 🐾
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-[var(--text)]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Link href="/" className="cursor-pointer hover:opacity-80 transition-opacity">
              <Image src="/logo.png" alt="Pet Heaven" width={120} height={48} className="h-12 w-auto" />
            </Link>
            <div className="flex items-center gap-6 text-white/80">
              <a href="#services" className="hover:text-[var(--primary)] transition-colors">Services</a>
              <a href="#pricing" className="hover:text-[var(--primary)] transition-colors">Pricing</a>
              <a href="#about" className="hover:text-[var(--primary)] transition-colors">About</a>
            </div>
            <div className="flex flex-col items-center gap-2 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <span>Made with</span>
                <HeartIcon className="w-4 h-4 text-[var(--primary)]" />
                <span>for pets in Bangalore</span>
              </div>
              <span>📍 Bangalore, Karnataka</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
