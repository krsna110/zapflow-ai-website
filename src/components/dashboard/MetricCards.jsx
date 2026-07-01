import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../../utils/animations";
import { Users, PhoneCall, TrendingUp, DollarSign } from "lucide-react";

const metrics = [
  {
    icon: Users,
    label: "Total Leads",
    value: 1247,
    change: "+12.5%",
    positive: true,
  },
  {
    icon: PhoneCall,
    label: "Calls Handled",
    value: 856,
    change: "+8.3%",
    positive: true,
  },
  {
    icon: TrendingUp,
    label: "Conversion Rate",
    value: 34.2,
    suffix: "%",
    change: "+2.1%",
    positive: true,
    isDecimal: true,
  },
  {
    icon: DollarSign,
    label: "Avg ROI",
    value: 4.8,
    suffix: "x",
    change: "+0.6x",
    positive: true,
    isDecimal: true,
  },
];

function AnimatedNumber({ target, isDecimal, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(start.toFixed(1)) : Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, isDecimal]);

  return isDecimal ? count.toFixed(1) : count.toLocaleString();
}

export default function MetricCards() {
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
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <motion.div
            key={m.label}
            variants={fadeUp}
            className="glass glass-hover p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-matrix/10 border border-matrix/20 flex items-center justify-center">
                <Icon className="w-4 h-4 text-matrix" />
              </div>
              <span
                className={`text-xs font-mono font-semibold px-2 py-1 rounded-md ${
                  m.positive
                    ? "text-green-400 bg-green-400/10"
                    : "text-red-400 bg-red-400/10"
                }`}
              >
                {m.change}
              </span>
            </div>
            <p className="text-2xl font-mono font-bold text-white mb-1">
              <AnimatedNumber
                target={m.value}
                isDecimal={m.isDecimal}
                inView={inView}
              />
              {m.suffix || ""}
            </p>
            <p className="text-xs text-white/40">{m.label}</p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
