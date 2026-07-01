import { motion } from "framer-motion";

const techLogos = [
  { name: "FastAPI", icon: "⚡" },
  { name: "LangChain", icon: "🔗" },
  { name: "n8n", icon: "🔄" },
  { name: "Gemini", icon: "✦" },
  { name: "Groq", icon: "🚀" },
  { name: "React", icon: "⚛" },
  { name: "Python", icon: "🐍" },
  { name: "Node.js", icon: "🟢" },
];

export default function TechStack() {
  // Double the items for seamless loop
  const doubled = [...techLogos, ...techLogos];

  return (
    <section className="relative py-16 overflow-hidden border-y border-white/5">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark to-transparent z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center section-label"
        >
          Powered By
        </motion.p>
      </div>

      <div className="relative">
        <div className="flex animate-marquee" style={{ width: "max-content" }}>
          {doubled.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="flex items-center gap-3 mx-8 sm:mx-12 glass-subtle px-6 py-3 whitespace-nowrap hover:border-matrix/20 transition-colors"
            >
              <span className="text-xl">{tech.icon}</span>
              <span className="font-mono text-sm font-medium text-white/60">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
