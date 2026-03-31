import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const stats = [
  { target: 13, suffix: "", label: "Special Economic Zones/Parks", icon: "🏗️" },
  { target: 200, suffix: "+", label: "Investors", icon: "🤝" },
  { target: 100000, suffix: "+", label: "Jobs Created", icon: "👥" },
  { target: 1.8, suffix: "B", prefix: "$", label: "Revenue Generated", icon: "💰", isDecimal: true },
];

const CountUp = ({ target, suffix = "", prefix = "", isDecimal = false }: { target: number; suffix?: string; prefix?: string; isDecimal?: boolean }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  const display = isDecimal ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <div ref={ref} className="text-gold font-heading font-bold text-3xl md:text-4xl">
      {prefix}{display}{suffix}
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className="bg-forest-gradient section-padding relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald rounded-full blur-[150px]" />
      </div>

      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Numbers Speak</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2">
            Our Impact in Numbers
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <CountUp target={stat.target} suffix={stat.suffix} prefix={stat.prefix || ""} isDecimal={stat.isDecimal || false} />
              <div className="text-primary-foreground/60 text-sm font-body mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
