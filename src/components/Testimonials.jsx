import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../utils/animations";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "We went from drowning in WhatsApp messages to having every query answered in under 30 seconds. Game changer.",
    attribution: "E-commerce client, Bhopal",
  },
  {
    quote:
      "The AI voice agent literally saved our front desk. We used to miss 40% of calls — now it's under 5%.",
    attribution: "Healthcare startup, Indore",
  },
  {
    quote:
      "Krish shipped our entire AI content pipeline in two weeks. Our team of 4 writers now does 10x the output.",
    attribution: "Content agency, Mumbai",
  },
  {
    quote:
      "The video generation tool paid for itself in the first week. We're producing reels faster than ever.",
    attribution: "D2C brand, Bengaluru",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">Testimonials</span>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl mb-4">
            Don't take our word for it
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="glass glass-hover p-6 sm:p-8 relative"
            >
              <Quote className="w-8 h-8 text-matrix/20 mb-4" />
              <p className="text-white/70 leading-relaxed mb-6 text-[15px]">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-matrix/10 border border-matrix/20 flex items-center justify-center">
                  <span className="text-xs font-mono text-matrix font-bold">
                    {t.attribution.charAt(0)}
                  </span>
                </div>
                <span className="text-sm text-white/30 font-medium">
                  {t.attribution}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
