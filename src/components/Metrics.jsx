import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../utils/animations";

const metrics = [
  { label: "Projects Delivered", target: 50, suffix: "+" },
  { label: "Hours Automated", target: 10000, suffix: "+" },
  { label: "Avg Response Time", target: 90, suffix: "sec", prefix: "<" },
  { label: "Client Retention", target: 95, suffix: "%" },
];

function AnimatedCounter({ target, suffix = "", prefix = "", inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="font-mono font-bold text-2xl sm:text-3xl gradient-text">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {metrics.map((m) => (
            <motion.div
              key={m.label}
              variants={fadeUp}
              className="glass text-center py-6 px-4"
            >
              <AnimatedCounter
                target={m.target}
                suffix={m.suffix}
                prefix={m.prefix || ""}
                inView={inView}
              />
              <p className="text-xs sm:text-sm text-white/40 mt-2 font-medium">
                {m.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
