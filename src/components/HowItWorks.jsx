import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../utils/animations";
import { Search, Palette, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Discovery",
    description: "We audit your workflows and identify where AI saves real hours.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Design",
    description: "Custom AI agent architecture tailored to your exact use case.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Deploy",
    description: "We build, test, and ship your agent in days — not months.",
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Scale",
    description: "Monitor, optimize, and scale as your business grows.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">Process</span>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl mb-4">
            From idea to <span className="gradient-text">live agent</span> in days
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            No 6-month timelines. No vaporware demos. Just working AI, fast.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative"
        >
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-matrix/20 to-transparent -translate-y-1/2" />
          {/* Animated pulse on line */}
          <motion.div
            className="hidden lg:block absolute top-1/2 left-0 h-px bg-gradient-to-r from-matrix/0 via-matrix to-matrix/0 -translate-y-1/2"
            initial={{ width: "0%", left: "0%" }}
            whileInView={{ width: "100%", left: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
          />

          {/* Connecting line — mobile */}
          <div className="lg:hidden absolute top-0 bottom-0 left-8 w-px bg-gradient-to-b from-matrix/20 via-matrix/10 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  variants={fadeUp}
                  className="relative flex lg:flex-col items-start lg:items-center gap-6 lg:gap-0"
                >
                  {/* Node */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl glass border border-matrix/20 flex items-center justify-center group-hover:border-matrix/40 transition-all">
                      <Icon className="w-6 h-6 text-matrix" />
                    </div>
                    {/* Step number */}
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-dark border border-matrix/30 text-[10px] font-mono font-bold text-matrix flex items-center justify-center">
                      {step.step}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="lg:mt-6 lg:text-center">
                    <h3 className="font-mono font-semibold text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-white/40 leading-relaxed max-w-[200px] lg:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
