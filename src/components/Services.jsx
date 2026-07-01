import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../utils/animations";
import { Video, MessageCircle, Image, PhoneCall, FileText } from "lucide-react";

const services = [
  {
    icon: Video,
    title: "AI Video Generation",
    description:
      "Auto-generate scroll-stopping reels, ads, and explainers from a single prompt. No editors, no delays.",
  },
  {
    icon: MessageCircle,
    title: "AI WhatsApp Agents",
    description:
      "24/7 conversational agents that qualify leads, answer FAQs, and close orders — right inside WhatsApp.",
  },
  {
    icon: Image,
    title: "AI Image Generation",
    description:
      "Product shots, social creatives, and brand visuals generated at scale. Studio quality, zero studio time.",
  },
  {
    icon: PhoneCall,
    title: "AI Voice Calling Agents",
    description:
      "Human-sounding AI that makes & takes calls, books appointments, and follows up — on autopilot.",
  },
  {
    icon: FileText,
    title: "AI Content Creation",
    description:
      "Blog posts, ad copy, scripts, and social content — written in your brand voice, delivered in minutes.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">What We Build</span>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl mb-4">
            AI agents for <span className="gradient-text">every channel</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            From voice to video, we deploy AI that integrates directly into your
            workflow — not another dashboard you'll forget about.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="glass glass-hover p-6 sm:p-8 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-matrix/10 border border-matrix/20 flex items-center justify-center mb-5 group-hover:bg-matrix/15 group-hover:border-matrix/30 transition-all">
                  <Icon className="w-5 h-5 text-matrix" />
                </div>
                <h3 className="font-mono font-semibold text-lg mb-2 text-white group-hover:text-matrix transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
