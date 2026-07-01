import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { MessageSquare, Phone, ArrowRight } from "lucide-react";
import { staggerContainer, fadeUp } from "../utils/animations";

const stats = [
  { value: "50+", label: "Projects Shipped" },
  { value: "10K+", label: "Hours Automated" },
  { value: "<2min", label: "Avg Response Time" },
];

const rotatingWords = ["Sleeps", "Rests", "Pauses", "Stops"];

export default function Hero() {
  const headlineRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const heroRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);

  // GSAP headline animation
  useEffect(() => {
    if (!headlineRef.current) return;
    gsap.fromTo(
      headlineRef.current.querySelectorAll(".hero-word"),
      { opacity: 0, y: 60, rotateX: -40 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.3,
      }
    );
  }, []);

  // Rotating words
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Cursor glow
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (cursorGlowRef.current) {
        gsap.to(cursorGlowRef.current, {
          x: x - 200,
          y: y - 200,
          duration: 0.6,
          ease: "power2.out",
        });
      }
    };
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      id="hero"
    >
      {/* Cursor glow */}
      <div
        ref={cursorGlowRef}
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none z-0 hidden md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,157,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-matrix/5 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-teal/5 rounded-full blur-[128px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Label */}
          <motion.div variants={fadeUp} className="mb-6">
            <span className="pill">
              <span className="w-2 h-2 rounded-full bg-matrix mr-2 animate-pulse" />
              AI Agents • Live & Shipping
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            ref={headlineRef}
            className="section-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6"
            style={{ perspective: "1000px" }}
          >
            <span className="hero-word inline-block">AI</span>{" "}
            <span className="hero-word inline-block">That</span>{" "}
            <span className="hero-word inline-block">Works</span>{" "}
            <span className="hero-word inline-block">While</span>{" "}
            <span className="hero-word inline-block">You</span>{" "}
            <span className="hero-word inline-block relative">
              <span className="gradient-text text-glow" key={wordIndex}>
                {rotatingWords[wordIndex]}
              </span>
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            We build AI agents that handle your calls, reply to your customers,
            generate your content — and never ask for a day off.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base"
            >
              <MessageSquare className="w-4 h-4" />
              Chat on WhatsApp
            </a>
            <a href="#cta" className="btn-secondary text-base">
              <Phone className="w-4 h-4" />
              Book a Call
            </a>
          </motion.div>

          {/* Floating stat cards */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.15, duration: 0.6 }}
                className="glass glass-hover px-6 py-4 min-w-[140px]"
              >
                <div className="text-2xl sm:text-3xl font-mono font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/20"
        >
          <span className="text-xs font-mono">SCROLL</span>
          <ArrowRight className="w-3 h-3 rotate-90" />
        </motion.div>
      </motion.div>
    </section>
  );
}
