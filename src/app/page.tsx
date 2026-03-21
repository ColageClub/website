"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PhoneMockup } from "@/components/PhoneMockup";
import { FloatingStudents } from "@/components/FloatingStudents";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { SchoolCarousel } from "@/components/SchoolCarousel";
import { StatsCounter } from "@/components/StatsCounter";

/* ─── Scroll-reveal hook ─── */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const makeVisible = () => {
      el.classList.add("visible");
      const children = el.querySelectorAll(".scroll-reveal-child");
      children.forEach((child, i) => {
        (child as HTMLElement).style.transitionDelay = `${i * 100}ms`;
        child.classList.add("visible");
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          makeVisible();
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "50px" }
    );
    observer.observe(el);

    // Fallback: make visible after 2s no matter what
    const timeout = setTimeout(makeVisible, 2000);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, []);

  return ref;
}

/* ─── Nav blur on scroll ─── */
function useNavScrolled() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return scrolled;
}

/* ─── Mobile nav ─── */
function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />
      <div className="absolute top-0 right-0 w-72 h-full bg-[#0A0A0A] border-l border-white/10 p-8 space-y-6">
        <button onClick={onClose} className="text-white/60 text-2xl absolute top-5 right-5">&times;</button>
        <div className="pt-12 space-y-4">
          {["Features", "Schools", "Download"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={onClose} className="block text-lg font-semibold text-white/80 hover:text-white py-2">
              {item}
            </a>
          ))}
          <a href="#business" onClick={onClose} className="block text-lg font-semibold text-white/80 hover:text-white py-2">For Business</a>
          <Link href="/ads" onClick={onClose} className="block mt-4 px-5 py-3 rounded-xl border border-[#6C5CE7]/40 text-[#A29BFE] font-semibold text-center hover:bg-[#6C5CE7]/10 transition">
            Ad Manager
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const navScrolled = useNavScrolled();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Scroll reveal refs
  const howItWorksRef = useScrollReveal();
  const featuresRef = useScrollReveal();
  const privacyRef = useScrollReveal();
  const schoolsRef = useScrollReveal();
  const businessRef = useScrollReveal();
  const downloadRef = useScrollReveal();
  const floatingRef = useScrollReveal();

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
      {/* ═══ NAV ═══ */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navScrolled ? "bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-sm font-black text-white">
              C
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">colage</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-[#A0A0A0] hover:text-white transition duration-300">Features</a>
            <a href="#schools" className="text-sm text-[#A0A0A0] hover:text-white transition duration-300">Schools</a>
            <a href="#business" className="text-sm text-[#A0A0A0] hover:text-white transition duration-300">For Business</a>
            <a href="#download" className="text-sm text-[#A0A0A0] hover:text-white transition duration-300">Download</a>
            <Link
              href="/ads"
              className="text-sm font-semibold px-5 py-2 rounded-full border border-[#6C5CE7]/40 text-[#A29BFE] hover:bg-[#6C5CE7]/10 transition duration-300"
            >
              Ad Manager
            </Link>
          </div>
          {/* Hamburger */}
          <button onClick={() => setMobileNavOpen(true)} className="md:hidden text-white/60 text-2xl">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>
      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

      {/* ═══ HERO ═══ */}
      <section className="relative pt-32 pb-20 px-6 min-h-screen flex items-center">
        {/* Animated gradient mesh */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[#6C5CE7]/15 blur-[150px] mesh-blob-1" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#00CEC9]/10 blur-[120px] mesh-blob-2" />
          <div className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full bg-[#A29BFE]/10 blur-[100px] mesh-blob-3" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              {/* Main headline */}
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black leading-[0.85] tracking-tight">
                <span className="block text-white">Be</span>
                <span className="block gradient-text">You.</span>
              </h1>
              <p className="text-lg lg:text-xl text-[#A0A0A0] max-w-md leading-relaxed font-light mx-auto lg:mx-0">
                Discover who&apos;s around you on campus. Connect through social links. No DMs. No pressure.
              </p>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <a
                  href="#download"
                  className="glow-button inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white font-bold text-base"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  Download for Free
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-white/10 text-[#A0A0A0] font-semibold hover:bg-white/5 hover:text-white transition-all duration-300"
                >
                  Learn more ↓
                </a>
              </div>

              {/* Animated dots hint */}
              <div className="flex items-center gap-3 justify-center lg:justify-start pt-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="animate-pulse-dot" style={{ animationDelay: `${i * 0.4}s` }}>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: i === 2 ? "#00E676" : "#FFCB05" }} />
                  </div>
                ))}
                <span className="text-xs text-[#888] ml-1">students appearing nearby...</span>
              </div>
            </div>

            {/* Phone mockups */}
            <div className="flex-1 flex justify-center relative">
              <div className="relative">
                {/* Second phone behind (tilted) */}
                <div className="absolute -left-16 top-8 opacity-50 scale-[0.85] hidden lg:block" style={{ transform: "rotate(-8deg) scale(0.85)" }}>
                  <PhoneMockup />
                </div>
                {/* Main phone */}
                <PhoneMockup />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-down">
          <svg className="w-5 h-5 text-[#6C5CE7]/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </section>

      {/* ═══ SOCIAL PROOF TICKER ═══ */}
      <div className="relative py-4 overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-sm" />
        <div className="relative flex animate-marquee whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-8 text-sm text-[#A0A0A0] shrink-0">
              <span>🟢 847 students online</span>
              <span className="text-[#333]">·</span>
              <span>🎓 3 campuses live</span>
              <span className="text-[#333]">·</span>
              <span>📍 Ann Arbor</span>
              <span className="text-[#333]">·</span>
              <span>📍 Cambridge</span>
              <span className="text-[#333]">·</span>
              <span>📍 Stanford</span>
              <span className="text-[#333]">·</span>
              <span>💬 No DMs, just vibes</span>
              <span className="text-[#333]">·</span>
              <span>🔒 .edu verified only</span>
              <span className="text-[#333]">·</span>
              <span>📱 Map · List · AR</span>
              <span className="text-[#333]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ HOW IT WORKS ═══ */}
      <section id="how-it-works" className="py-28 px-6 relative">
        <div className="max-w-4xl mx-auto relative z-10" ref={howItWorksRef}>
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              How it <span className="gradient-text">works</span>
            </h2>
            <p className="text-lg text-[#A0A0A0] max-w-xl mx-auto">Three steps to discovering your campus.</p>
          </div>

          <div className="relative">
            {/* Gradient connecting line */}
            <div className="absolute left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#6C5CE7] via-[#A29BFE] to-[#00CEC9] hidden md:block" />

            <div className="space-y-16">
              {[
                { num: "01", title: "Open the app", desc: "Sign up with your .edu email. We verify you're a real student — no fakes, no catfish.", icon: "📱" },
                { num: "02", title: "See who's around", desc: "Browse the live map, proximity list, or point your camera for AR discovery. Every dot is verified.", icon: "🗺️" },
                { num: "03", title: "Connect on their socials", desc: "Tap a profile, find their Instagram or Snapchat, and reach out on your own terms. No awkward DMs.", icon: "🔗" },
              ].map((step, i) => (
                <div key={step.num} className={`scroll-reveal-child scroll-reveal flex flex-col md:flex-row items-center gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  {/* Number badge */}
                  <div className="flex-1 flex justify-center md:justify-end">
                    <div className="glass-card p-6 md:p-8 max-w-sm w-full hover:border-[#6C5CE7]/30 transition-colors duration-300">
                      <div className="text-4xl mb-4">{step.icon}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-sm text-[#A0A0A0] leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                  {/* Step number */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-lg font-black text-white shadow-lg shadow-[#6C5CE7]/30 shrink-0 z-10">
                    {step.num}
                  </div>
                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FLOATING STUDENTS ═══ */}
      <section className="py-28 px-6 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6C5CE7]/5 rounded-full blur-[200px]" />
        <div className="max-w-7xl mx-auto relative z-10" ref={floatingRef}>
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Your campus is <span className="gradient-text">alive</span>
            </h2>
            <p className="text-lg text-[#A0A0A0] max-w-xl mx-auto">
              Every dot is a real, verified student. Watch them appear around you in real-time.
            </p>
          </div>
          <FloatingStudents />
        </div>
      </section>

      {/* ═══ DISCOVERY MODES ═══ */}
      <section id="features" className="py-28 px-6 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#0A0A0A] via-[#111] to-[#0A0A0A]" />
        <div className="max-w-7xl mx-auto relative z-10" ref={featuresRef}>
          <div className="text-center mb-16 scroll-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="text-xs font-medium text-[#A0A0A0]">Three ways to discover</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black">
              Map. List. <span className="gradient-text">AR.</span>
            </h2>
          </div>
          <FeatureShowcase />
        </div>
      </section>

      {/* ═══ PRIVACY & TRUST ═══ */}
      <section className="py-28 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6C5CE7]/5 rounded-full blur-[150px]" />
        <div className="max-w-5xl mx-auto relative z-10" ref={privacyRef}>
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              No DMs. <span className="gradient-text">No Pressure.</span>
            </h2>
            <p className="text-lg text-[#A0A0A0] max-w-xl mx-auto">
              Built around a simple idea: discover people near you without the pressure of in-app messaging.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 scroll-reveal">
            {[
              {
                icon: "🔒",
                title: "Verified Students Only",
                desc: "Every user must verify with a .edu email. No fakes, no catfish — just real students.",
              },
              {
                icon: "💬",
                title: "No In-App Messaging",
                desc: "Find someone's Instagram or Snapchat and connect on your terms. No awkward in-app DMs.",
              },
              {
                icon: "👁️",
                title: "You're in Control",
                desc: "Go invisible with one tap. Choose who sees you. Your location is never stored permanently.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="scroll-reveal-child scroll-reveal glass-card p-8 text-center hover:border-[#6C5CE7]/30 transition-all duration-300 group"
              >
                <div className="text-5xl mb-4">{card.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-[#A0A0A0] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className="py-20 px-6 relative">
        <div className="max-w-5xl mx-auto relative z-10">
          <StatsCounter />
        </div>
      </section>

      {/* ═══ CAMPUS COLORS ═══ */}
      <section id="schools" className="py-28 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10" ref={schoolsRef}>
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Every school gets its own <span className="gradient-text">vibe</span>
            </h2>
            <p className="text-lg text-[#A0A0A0] max-w-lg mx-auto">
              Campus colors, campus pride. Each school&apos;s map lights up in their signature palette.
            </p>
          </div>
          <SchoolCarousel />
        </div>
      </section>

      {/* ═══ FOR BUSINESSES ═══ */}
      <section id="business" className="py-28 px-6 relative">
        <div className="max-w-5xl mx-auto relative z-10" ref={businessRef}>
          <div className="scroll-reveal">
            <div className="relative rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(108,92,231,0.15), rgba(0,206,201,0.08))" }}>
              {/* Gradient border effect */}
              <div className="absolute inset-0 rounded-3xl" style={{
                background: "linear-gradient(#1A1A1A, #1A1A1A) padding-box, linear-gradient(135deg, #6C5CE7, #00CEC9) border-box",
                border: "2px solid transparent",
                borderRadius: "1.5rem",
              }} />

              <div className="relative p-10 md:p-16">
                <div className="flex flex-col md:flex-row items-center gap-10">
                  <div className="flex-1 space-y-6">
                    <h2 className="text-3xl lg:text-4xl font-black">
                      Reach students <span className="gradient-text">where they are</span>
                    </h2>

                    {/* Ad banner mockup */}
                    <div className="max-w-sm">
                      <div className="h-14 rounded-2xl bg-[#1A1A1A]/90 backdrop-blur-xl border border-white/10 flex items-center px-3 gap-3 relative overflow-hidden">
                        <div className="absolute right-2 text-4xl opacity-5">☕</div>
                        <div className="w-10 h-10 rounded-xl bg-[#6C5CE7]/20 flex items-center justify-center text-lg z-10">☕</div>
                        <div className="flex-1 z-10">
                          <div className="text-[11px] font-bold text-white">Blue Brew Coffee</div>
                          <div className="text-[9px] text-[#00CEC9] font-medium">15% off — Show this ad</div>
                        </div>
                        <div className="text-[9px] text-white/30 z-10">0.2 mi</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-[#A0A0A0]">
                      <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">From $1/day</span>
                      <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">No contracts</span>
                      <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">50,000+ impressions</span>
                    </div>

                    <Link
                      href="/ads"
                      className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#6C5CE7] to-[#A29BFE] text-white font-bold hover:shadow-lg hover:shadow-[#6C5CE7]/20 transition-all duration-300"
                    >
                      Create an Ad →
                    </Link>
                  </div>

                  <div className="flex-1 text-center">
                    <div className="text-8xl mb-4">📣</div>
                    <p className="text-sm text-[#888]">Your ad appears directly in the student map — right where they&apos;re looking.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DOWNLOAD CTA ═══ */}
      <section id="download" className="py-28 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-[#6C5CE7]/20 via-[#A29BFE]/10 to-transparent rounded-full blur-[120px]" />

        <div className="max-w-3xl mx-auto relative z-10 text-center" ref={downloadRef}>
          <div className="scroll-reveal">
            <h2 className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
              Ready to
              <br />
              <span className="gradient-text">be you?</span>
            </h2>
            <p className="text-lg text-[#A0A0A0] mb-10 max-w-md mx-auto">
              Download Colage and discover your campus like never before.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
              <a
                href="#"
                className="glow-button inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-bold text-base hover:bg-gray-100 transition-all duration-300"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Download for iOS
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl border border-white/10 text-[#A0A0A0] font-bold text-base hover:bg-white/5 hover:text-white transition-all duration-300"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm.91-.91L19.3 12 17.72 10.79l-2.27 2.27 2.27 2.15zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
                </svg>
                Google Play (Soon)
              </a>
            </div>

            <p className="text-sm text-[#888]">Coming to more campuses soon</p>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="py-16 px-6 border-t border-white/5 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
            {/* Logo */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-sm font-black text-white">
                  C
                </div>
                <span className="text-lg font-extrabold text-white">colage</span>
              </div>
              <p className="text-sm text-[#888]">Be You.</p>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
              <div className="space-y-2">
                <a href="#features" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">Features</a>
                <a href="#schools" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">Schools</a>
                <a href="#download" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">Download</a>
              </div>
            </div>

            {/* Business */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Business</h4>
              <div className="space-y-2">
                <Link href="/ads" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">Ad Manager</Link>
                <a href="#business" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">Pricing</a>
              </div>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">Privacy</a>
                <a href="#" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">Terms</a>
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">About</a>
                <a href="#" className="block text-sm text-[#888] hover:text-[#A29BFE] transition">Contact</a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
            <span className="text-sm text-[#888]">&copy; 2026 Colage Club</span>
            <span className="text-xs text-[#444]">Made with 💜 for college students</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
