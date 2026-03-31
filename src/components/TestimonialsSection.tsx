import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The infrastructure and support services at SIPDC have been instrumental in our rapid scaling. We went from setup to full production in just 6 months.",
    name: "James Chen",
    title: "CEO, GreenTech Manufacturing",
    company: "China",
  },
  {
    quote: "SIPDC's one-stop-shop eliminated all bureaucratic hurdles. Their team made our investment journey seamless from day one.",
    name: "Sarah Johnson",
    title: "Director, East Africa Operations",
    company: "United States",
  },
  {
    quote: "The manufacturing sector's performance in these parks shows great promise for sustainable national capacity building.",
    name: "Dr. Fitsum Ketema",
    title: "Regional Economic Advisor",
    company: "Ethiopia",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section className="section-padding bg-forest-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold rounded-full blur-[200px]" />
      </div>

      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2">What Investors Say</h2>
        </motion.div>

        <div className="max-w-3xl mx-auto text-center">
          <Quote className="text-gold/30 mx-auto mb-6" size={48} />
          <motion.p
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary-foreground/85 text-lg md:text-xl font-body leading-relaxed mb-8 italic"
          >
            "{testimonials[current].quote}"
          </motion.p>
          <div className="font-heading font-semibold text-gold">{testimonials[current].name}</div>
          <div className="text-primary-foreground/60 text-sm font-body">{testimonials[current].title}</div>
          <div className="text-primary-foreground/40 text-xs font-body mt-1">{testimonials[current].company}</div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)} className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-gold hover:border-gold transition-colors">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-primary-foreground/20"}`} />
              ))}
            </div>
            <button onClick={() => setCurrent((c) => (c + 1) % testimonials.length)} className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-gold hover:border-gold transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
