import { motion } from "framer-motion";
import { MessageSquare, Phone, ArrowRight } from "lucide-react";
import { fadeUp } from "../utils/animations";

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-matrix/3 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-matrix/5 rounded-full blur-[180px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="section-label mb-6 block">Ready?</span>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
            Let's automate{" "}
            <span className="gradient-text text-glow">something</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto mb-10 text-lg">
            Tell us what's eating your time. We'll show you how AI fixes it — usually
            in under a week.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-8 py-4"
            >
              <MessageSquare className="w-5 h-5" />
              Chat on WhatsApp
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="btn-secondary text-base px-8 py-4"
            >
              <Phone className="w-5 h-5" />
              Book a Call
            </a>
          </div>

          <p className="text-xs text-white/20 mt-6 font-mono">
            {/* Placeholder — edit these */}
            📱 +91 XXXXXXXXXX &nbsp;•&nbsp; ✉️ hello@zapflow.ai
          </p>
        </motion.div>
      </div>
    </section>
  );
}
