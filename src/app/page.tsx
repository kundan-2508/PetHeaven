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
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-3xl animate-float opacity-40">💕</div>
        <div className="absolute top-32 right-16 text-2xl animate-float opacity-30" style={{ animationDelay: "0.5s" }}>🐾</div>
        <div className="absolute bottom-32 left-20 text-2xl animate-float opacity-30" style={{ animationDelay: "1s" }}>✨</div>
        <div className="absolute bottom-20 right-10 text-3xl animate-float opacity-40" style={{ animationDelay: "1.5s" }}>💖</div>
      </div>

      <div className="mb-6 animate-pulse">
        <Image src="/logo.png" alt="Pet Heaven" width={150} height={60} className="h-16 w-auto" />
      </div>

      <div className="flex items-end gap-6 mb-8">
        <div className="animate-bounce" style={{ animationDuration: "0.8s" }}>
          <div className="text-6xl">🐕</div>
        </div>
        <div className="flex gap-2 items-end">
          {[0, 150, 300, 450].map((delay, i) => (
            <div key={i} className="animate-bounce" style={{ animationDelay: `${delay}ms`, animationDuration: "0.6s" }}>
              <svg className={`w-6 h-6 text-[var(--${i % 2 === 0 ? 'primary' : 'secondary'})] ${i % 2 === 0 ? '-rotate-[20deg]' : 'rotate-[20deg]'}`} viewBox="0 0 60 60" fill="currentColor">
                <ellipse cx="30" cy="38" rx="10" ry="12" />
                <circle cx="18" cy="22" r="6" />
                <circle cx="42" cy="22" r="6" />
                <circle cx="12" cy="34" r="5" />
                <circle cx="48" cy="34" r="5" />
              </svg>
            </div>
          ))}
        </div>
        <div className="animate-bounce" style={{ animationDuration: "0.8s", animationDelay: "0.4s" }}>
          <div className="text-6xl">🐈</div>
        </div>
      </div>

      <div className="w-48 h-2 bg-[var(--secondary)]/30 rounded-full overflow-hidden mb-6">
        <div className="h-full bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] rounded-full loading-bar-animation"></div>
      </div>

      <p className="text-2xl font-bold text-[var(--text)] animate-pulse">{message.title}</p>
      <p className="text-base text-[var(--text-light)] mt-2">{message.subtitle}</p>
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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <CuteLoader />;
  }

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
              <p className="text-lg text-[var(--text-light)] mb-8">
                We&apos;re not running a commercial pet boarding facility — we&apos;re pet lovers based in <strong>Bangalore</strong> who opened our hearts and home
                to furry friends who need a loving place to stay. Every pet that comes to us becomes part of our family.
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

      {/* Instagram Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-[var(--background)] to-[var(--secondary)]/20 relative overflow-hidden">
        <div className="absolute top-10 left-5 text-5xl animate-float opacity-20">💖</div>
        <div className="absolute top-32 right-8 text-4xl animate-float opacity-30" style={{ animationDelay: "0.5s" }}>🐾</div>
        <div className="absolute bottom-10 right-16 text-5xl animate-float opacity-20" style={{ animationDelay: "1.5s" }}>✨</div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Cute Illustration Side */}
            <div className="flex-1 flex justify-center">
              <div className="relative">
                {/* Phone mockup with Instagram */}
                <div className="w-64 h-80 bg-white rounded-[2.5rem] shadow-2xl p-3 relative">
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-gray-200 rounded-full"></div>
                  <div className="w-full h-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] rounded-[2rem] flex flex-col items-center justify-center p-6">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-4xl">🐕</span>
                    </div>
                    <p className="text-white font-bold text-lg mb-1">@petheaven.blr</p>
                    <p className="text-white/80 text-sm mb-4">Pet Boarding Bangalore</p>
                    <div className="flex gap-4 text-white text-center text-xs">
                      <div>
                        <span className="block font-bold text-lg">70+</span>
                        <span className="opacity-80">Posts</span>
                      </div>
                      <div>
                        <span className="block font-bold text-lg">1K+</span>
                        <span className="opacity-80">Followers</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating elements around phone */}
                <div className="absolute -top-4 -left-6 bg-white p-3 rounded-2xl shadow-lg animate-bounce-soft">
                  <span className="text-2xl">🐱</span>
                </div>
                <div className="absolute -bottom-2 -right-6 bg-white p-3 rounded-2xl shadow-lg animate-bounce-soft" style={{ animationDelay: "0.5s" }}>
                  <span className="text-2xl">📸</span>
                </div>
                <div className="absolute top-1/2 -right-10 bg-[var(--primary)] p-2 rounded-full shadow-lg animate-heartbeat">
                  <HeartIcon className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6">
                <span className="text-xl">📷</span>
                <span className="text-sm font-bold text-[var(--primary)] uppercase tracking-wider">Follow Us</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-4">
                Daily Cuteness on Instagram! 🥰
              </h2>
              <p className="text-lg text-[var(--text-light)] mb-6">
                Get your daily dose of adorable! We share behind-the-scenes cuddles, playtime videos, happy tail wags, and all the fluffy moments.
              </p>

              {/* What we post */}
              <div className="flex flex-wrap gap-3 mb-8 justify-center lg:justify-start">
                {["🎬 Playtime Videos", "😴 Nap Cuddles", "🍖 Treat Time", "🐾 Daily Updates"].map((item, i) => (
                  <span key={i} className="bg-white px-4 py-2 rounded-full text-sm font-medium text-[var(--text)] shadow-sm">
                    {item}
                  </span>
                ))}
              </div>

              <a
                href="https://instagram.com/petheaven.blr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Follow @petheaven.blr</span>
              </a>

              <p className="text-sm text-[var(--text-light)] mt-6">
                Tag us with <span className="font-bold text-[var(--primary)]">#PetHeavenBLR</span> to get featured! ✨
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Pet Heaven Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-2xl">💕</span>
              <span className="text-sm font-bold text-[var(--primary)] uppercase tracking-wider">Why Us</span>
              <span className="text-2xl">💕</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-4">
              Why Choose Pet Heaven? 🏠
            </h2>
            <p className="text-lg text-[var(--text-light)] max-w-2xl mx-auto">
              We&apos;re not just a pet boarding service — we&apos;re a family that treats your furry babies as our own!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🏡",
                title: "Home, Not a Facility",
                description: "Your pet stays in a real home environment, not a cold cage. Cozy beds, comfy spaces, and lots of love!",
                color: "var(--primary)",
              },
              {
                icon: "👨‍👩‍👧",
                title: "Personal Attention",
                description: "We limit the number of pets we host so every furry guest gets individual care and cuddles.",
                color: "var(--secondary)",
              },
              {
                icon: "📱",
                title: "Daily Updates",
                description: "Miss your pet? Get photos and videos every day so you know they're having the best time!",
                color: "var(--accent)",
              },
              {
                icon: "🩺",
                title: "Health First",
                description: "We handle medications, special diets, and have vet partnerships for any emergencies.",
                color: "var(--primary)",
              },
              {
                icon: "🌙",
                title: "24/7 Supervision",
                description: "Your pet is never alone. We're here round the clock for cuddles, care, and comfort.",
                color: "var(--secondary)",
              },
              {
                icon: "💰",
                title: "Affordable Love",
                description: "We're not in it for profit — just covering basics so your pet gets the care they deserve.",
                color: "var(--accent)",
              },
            ].map((item, index) => (
              <div key={index} className="flex gap-4 p-6 rounded-2xl bg-[var(--background)] hover:shadow-lg transition-shadow">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ backgroundColor: item.color + "30" }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text)] mb-1">{item.title}</h3>
                  <p className="text-sm text-[var(--text-light)]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-[var(--background-alt)] paw-pattern relative overflow-hidden">
        <div className="absolute top-10 right-10 text-4xl animate-float opacity-20">❓</div>
        <div className="absolute bottom-10 left-10 text-4xl animate-float opacity-20" style={{ animationDelay: "1s" }}>🐾</div>

        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-2xl">🤔</span>
              <span className="text-sm font-bold text-[var(--primary)] uppercase tracking-wider">Got Questions?</span>
              <span className="text-2xl">🤔</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-4">
              Frequently Asked Questions 📋
            </h2>
            <p className="text-lg text-[var(--text-light)]">
              Everything you need to know before your pet&apos;s stay!
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What should I bring for my pet's stay?",
                a: "Just bring their regular food (if they have a specific diet), any medications, and their favorite toy or blanket for comfort. We provide beds, bowls, and lots of love! 🧸",
                icon: "🎒",
              },
              {
                q: "How many pets do you host at a time?",
                a: "We keep it small and cozy! We limit the number of pets to ensure everyone gets personal attention and care. Your fur baby won't feel lost in a crowd. 🏠",
                icon: "🐕",
              },
              {
                q: "Do you accept all breeds and sizes?",
                a: "Yes! From tiny Chihuahuas to gentle giants, and from playful kittens to senior cats — all well-behaved pets are welcome. We just ask that they're vaccinated and friendly. 🐾",
                icon: "🐈",
              },
              {
                q: "What if my pet has medical needs?",
                a: "No worries! We're experienced with giving medications and following special care routines. Just let us know the details, and we'll take care of it like our own. 💊",
                icon: "🩺",
              },
              {
                q: "Can I visit before booking?",
                a: "Absolutely! We encourage pet parents to visit first. Meet us, see the space, and let your pet sniff around. It helps them feel comfortable during their stay! 👋",
                icon: "🏡",
              },
              {
                q: "What's your cancellation policy?",
                a: "We understand plans change! Just let us know 24 hours in advance, and there's no cancellation fee. We're flexible because life happens. 📅",
                icon: "✅",
              },
            ].map((faq, index) => (
              <details key={index} className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <summary className="flex items-center gap-4 p-5 cursor-pointer list-none">
                  <span className="text-2xl">{faq.icon}</span>
                  <span className="flex-1 font-bold text-[var(--text)]">{faq.q}</span>
                  <span className="text-2xl text-[var(--primary)] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-5 pt-0 ml-12 text-[var(--text-light)]">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-[var(--text-light)] mb-4">Still have questions?</p>
            <Link href="/book" className="btn-secondary inline-flex items-center gap-2">
              <span>Get in Touch</span>
              <span>💬</span>
            </Link>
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
              <a
                href="https://instagram.com/petheaven.blr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white px-4 py-2 rounded-full font-semibold hover:scale-105 transition-transform"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                @petheaven.blr
              </a>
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
