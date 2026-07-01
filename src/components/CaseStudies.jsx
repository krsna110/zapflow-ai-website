import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../utils/animations";
import { ExternalLink } from "lucide-react";

const caseStudies = [
  {
    name: "Nova Clinic",
    industry: "Healthcare",
    service: "AI Voice Receptionist",
    metric: "Cut missed calls from 40% to 4%",
    description:
      "Deployed a voice AI receptionist that handles appointment booking, rescheduling, and patient queries 24/7.",
  },
  {
    name: "Urban Eats",
    industry: "Food / E-comm",
    service: "AI WhatsApp Agent",
    metric: "Automated 200+ daily order queries",
    description:
      "Built a WhatsApp ordering agent that takes orders, confirms payments, and sends tracking — zero human needed.",
  },
  {
    name: "Kavi Studio",
    industry: "Creative / Media",
    service: "AI Video Generation",
    metric: "Cut video production time by 70%",
    description:
      "Automated short-form video creation for social media campaigns, producing 50+ reels per week.",
  },
  {
    name: "Bright Realty",
    industry: "Real Estate",
    service: "AI Voice Agent",
    metric: "Response time: 4hrs → 90sec",
    description:
      "Voice AI agent that calls, qualifies, and books property viewings for inbound leads within seconds.",
  },
  {
    name: "Loop Fashion",
    industry: "Retail",
    service: "AI Image Generation",
    metric: "500+ product shots in 48hrs",
    description:
      "Generated studio-quality product photography for an entire catalog launch without a single photoshoot.",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">Case Studies</span>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl mb-4">
            Real results, <span className="gradient-text">real clients</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Every project shipped with measurable impact. No vanity metrics.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {caseStudies.map((study) => (
            <motion.div
              key={study.name}
              variants={fadeUp}
              className="glass glass-hover p-6 sm:p-7 group cursor-pointer relative overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-matrix/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Industry pill */}
                <span className="pill mb-4 inline-block">{study.industry}</span>

                {/* Project name */}
                <h3 className="font-mono font-bold text-xl mb-1 text-white group-hover:text-matrix transition-colors">
                  {study.name}
                </h3>

                {/* Service */}
                <p className="text-sm text-white/30 font-mono mb-4">
                  {study.service}
                </p>

                {/* Description */}
                <p className="text-sm text-white/40 leading-relaxed mb-5">
                  {study.description}
                </p>

                {/* Metric */}
                <div className="glass-subtle px-4 py-3 mb-5">
                  <p className="text-sm font-semibold text-matrix">
                    📊 {study.metric}
                  </p>
                </div>

                {/* Link */}
                <div className="flex items-center gap-2 text-sm text-white/30 group-hover:text-matrix transition-colors">
                  <span className="font-medium">View Case Study</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
