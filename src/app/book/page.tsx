"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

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

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const dogSizes = [
  { value: "small", label: "Small Breed", price: 600, description: "Pomeranian, Shih Tzu, etc." },
  { value: "medium", label: "Medium Breed", price: 800, description: "Beagle, Cocker Spaniel, etc." },
  { value: "large", label: "Large Breed", price: 1200, description: "Labrador, German Shepherd, etc." },
];

function BookPageContent() {
  const searchParams = useSearchParams();
  const petParam = searchParams.get("pet");

  const [formData, setFormData] = useState({
    ownerName: "",
    phone: "",
    petName: "",
    petType: petParam === "cat" ? "cat" : "dog",
    dogSize: "small",
    checkIn: "",
    checkOut: "",
  });
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (petParam === "cat" || petParam === "dog") {
      setFormData((prev) => ({ ...prev, petType: petParam }));
    }
  }, [petParam]);

  const WHATSAPP_NUMBER = "917483672748";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateDays = () => {
    if (formData.checkIn && formData.checkOut) {
      const start = new Date(formData.checkIn);
      const end = new Date(formData.checkOut);
      const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      return diff > 0 ? diff : 0;
    }
    return 0;
  };

  const getDailyRate = () => {
    if (formData.petType === "cat") {
      return 500;
    }
    const sizeInfo = dogSizes.find((s) => s.value === formData.dogSize);
    return sizeInfo?.price || 600;
  };

  const calculateTotal = () => {
    return calculateDays() * getDailyRate();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const days = calculateDays();
    const total = calculateTotal();
    const dailyRate = getDailyRate();

    const petEmoji = formData.petType === "cat" ? "🐈" : "🐕";
    const petTypeLabel = formData.petType === "cat"
      ? "Cat"
      : `Dog (${dogSizes.find(s => s.value === formData.dogSize)?.label})`;

    const message = `🐾 *New Pet Boarding Booking Request* 🐾

👤 *Owner Details*
Name: ${formData.ownerName}
Phone: ${formData.phone}

${petEmoji} *Pet Details*
Pet Name: ${formData.petName}
Pet Type: ${petTypeLabel}

📅 *Stay Duration*
Check-in: ${formData.checkIn}
Check-out: ${formData.checkOut}
Total Days: ${days}

💰 *Pricing*
Rate: ₹${dailyRate}/day
*Estimated Total: ₹${total.toLocaleString()}*

---
Sent from Pet Heaven Website 🏠💕`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  const days = calculateDays();
  const total = calculateTotal();
  const dailyRate = getDailyRate();

  return (
    <div className="min-h-screen bg-[var(--background)] paw-pattern">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--primary)]/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
            <Image src="/logo.png" alt="Pet Heaven" width={140} height={56} className="h-14 w-auto" />
          </Link>
          <Link href="/" className="text-[var(--text)] hover:text-[var(--primary)] transition-colors font-semibold">
            ← Back to Home
          </Link>
        </div>
      </nav>

      <div className="pt-28 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6">
              <HeartIcon className="w-5 h-5 text-[var(--primary)] animate-heartbeat" />
              <span className="text-sm font-semibold text-[var(--text)]">Book Your Pet&apos;s Stay</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-4">
              Reserve a Cozy Spot 🏠
            </h1>
            <p className="text-lg text-[var(--text-light)] max-w-xl mx-auto">
              Fill in the details below and we&apos;ll get back to you on WhatsApp to confirm your booking!
            </p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Owner Details */}
              <div>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-[var(--primary)] text-white rounded-full flex items-center justify-center text-sm">1</span>
                  Your Details
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text)] mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="ownerName"
                      value={formData.ownerName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="cute-input"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text)] mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 9876543210"
                      className="cute-input"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Pet Details */}
              <div>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-[var(--secondary)] text-[var(--text)] rounded-full flex items-center justify-center text-sm">2</span>
                  Pet Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text)] mb-2">Pet Name *</label>
                    <input
                      type="text"
                      name="petName"
                      value={formData.petName}
                      onChange={handleChange}
                      placeholder="Buddy"
                      className="cute-input"
                      required
                    />
                  </div>

                  {/* Pet Type Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text)] mb-3">Pet Type *</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label
                        className={`cursor-pointer rounded-2xl p-4 border-2 transition-all ${
                          formData.petType === "cat"
                            ? "border-[var(--accent)] bg-[var(--accent)]/10"
                            : "border-gray-200 hover:border-[var(--accent)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="petType"
                          value="cat"
                          checked={formData.petType === "cat"}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className="text-center">
                          <span className="text-4xl block mb-2">🐈</span>
                          <span className="font-bold text-[var(--text)] block">Cat</span>
                          <span className="text-[var(--primary)] font-semibold">₹500/day</span>
                        </div>
                      </label>
                      <label
                        className={`cursor-pointer rounded-2xl p-4 border-2 transition-all ${
                          formData.petType === "dog"
                            ? "border-[var(--primary)] bg-[var(--primary)]/10"
                            : "border-gray-200 hover:border-[var(--primary)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="petType"
                          value="dog"
                          checked={formData.petType === "dog"}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className="text-center">
                          <span className="text-4xl block mb-2">🐕</span>
                          <span className="font-bold text-[var(--text)] block">Dog</span>
                          <span className="text-[var(--primary)] font-semibold">₹600-1200/day</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Dog Size Selection - Only shown when dog is selected */}
                  {formData.petType === "dog" && (
                    <div className="animate-in fade-in duration-300">
                      <label className="block text-sm font-semibold text-[var(--text)] mb-3">Dog Size *</label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {dogSizes.map((size) => (
                          <label
                            key={size.value}
                            className={`cursor-pointer rounded-2xl p-4 border-2 transition-all ${
                              formData.dogSize === size.value
                                ? "border-[var(--primary)] bg-[var(--primary)]/10"
                                : "border-gray-200 hover:border-[var(--primary)]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="dogSize"
                              value={size.value}
                              checked={formData.dogSize === size.value}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <div className="text-center">
                              <span className="font-bold text-[var(--text)] block">{size.label}</span>
                              <span className="text-xs text-[var(--text-light)] block mb-1">{size.description}</span>
                              <span className="text-[var(--primary)] font-bold">₹{size.price}/day</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Stay Duration */}
              <div>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-[var(--accent)] text-white rounded-full flex items-center justify-center text-sm">3</span>
                  Stay Duration
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text)] mb-2">Check-in Date *</label>
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      className="cute-input"
                      min={today}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text)] mb-2">Check-out Date *</label>
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      className="cute-input"
                      min={formData.checkIn || today}
                      required
                    />
                  </div>
                </div>
                {days > 0 && (
                  <div className="mt-3 inline-flex items-center gap-2 bg-[var(--background)] px-4 py-2 rounded-full">
                    <span className="text-2xl">📅</span>
                    <span className="font-semibold text-[var(--text)]">{days} {days === 1 ? "day" : "days"} of fun!</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-lg"
              >
                <WhatsAppIcon className="w-6 h-6" />
                Book via WhatsApp
              </button>

              <p className="text-center text-sm text-[var(--text-light)]">
                You&apos;ll be redirected to WhatsApp with your booking details. We&apos;ll confirm availability and finalize your booking! 💕
              </p>
            </form>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {[
              { emoji: "🔒", text: "Secure & Private" },
              { emoji: "⚡", text: "Instant Response" },
              { emoji: "💯", text: "100% Satisfaction" },
              { emoji: "🏆", text: "5-Star Rated" },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                <span className="text-xl">{badge.emoji}</span>
                <span className="font-semibold text-[var(--text)]">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-4 bg-[var(--text)]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-col items-center gap-4">
            <Link href="/" className="cursor-pointer hover:opacity-80 transition-opacity">
              <Image src="/logo.png" alt="Pet Heaven" width={100} height={40} className="h-10 w-auto" />
            </Link>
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

export default function BookPage() {
  return (
    <Suspense fallback={<CuteLoader />}>
      <BookPageContent />
    </Suspense>
  );
}
