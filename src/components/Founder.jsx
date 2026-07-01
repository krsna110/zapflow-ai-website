import { motion } from "framer-motion";
import { fadeUp, slideInLeft, slideInRight } from "../utils/animations";
import { ExternalLink } from "lucide-react";

export default function Founder() {
  return (
    <section id="founder" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Photo */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl glass overflow-hidden glow-green">
                {/* Placeholder avatar with initials */}
                <div className="w-full h-full bg-gradient-to-br from-dark-light to-dark flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-matrix/20 to-teal/20 border border-matrix/20 flex items-center justify-center mx-auto mb-4">
                      <span className="font-mono text-3xl font-bold gradient-text">
                        K
                      </span>
                    </div>
                    <p className="text-xs text-white/20 font-mono">YOUR PHOTO HERE</p>
                  </div>
                </div>
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-2xl border border-matrix/10 -z-10" />
              <div className="absolute -inset-6 rounded-2xl border border-matrix/5 -z-10" />
            </div>
          </motion.div>

          {/* Right — Bio */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="section-label mb-4 block">The Builder</span>
            <h2 className="section-heading text-3xl sm:text-4xl mb-2">
              Krish
            </h2>
            <p className="text-lg text-white/50 mb-6 font-medium">
              Final-year AI/ML engineer building AI agents that actually ship.
            </p>

            {/* Credibility bullets */}
            <div className="space-y-4 mb-8">
              {[
                {
                  label: "Vaidya AI",
                  desc: "Healthcare AI assistant — voice + NLP pipeline",
                },
                {
                  label: "FluxDial",
                  desc: "AI voice calling system handling 1000+ calls/day",
                },
                {
                  label: "Freelance Clients",
                  desc: "10+ businesses automated with custom AI workflows",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-matrix mt-2 flex-shrink-0" />
                  <div>
                    <span className="font-mono font-semibold text-sm text-white">
                      {item.label}
                    </span>
                    <span className="text-sm text-white/40 ml-2">
                      — {item.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com/in/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-hover p-3 rounded-xl group"
              >
                <svg className="w-5 h-5 fill-white/40 group-hover:fill-matrix transition-colors" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-hover p-3 rounded-xl group"
              >
                <svg className="w-5 h-5 fill-none stroke-white/40 group-hover:stroke-matrix transition-colors" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a
                href="https://zapflow.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-hover p-3 rounded-xl group"
              >
                <ExternalLink className="w-5 h-5 text-white/40 group-hover:text-matrix transition-colors" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

