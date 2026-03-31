import { motion } from "framer-motion";
import shedInterior from "@/assets/shed-interior.jpg";

const IPSSection = () => {
  return (
    <section id="ips" className="section-padding bg-cream">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Industrial Project Services</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2 mb-6">
              IPS — End-to-End Project Delivery
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              SIPDC's Industrial Project Services (IPS) provides comprehensive project management 
              from feasibility studies through to commissioning, ensuring world-class industrial facilities 
              are delivered on time and within budget.
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "Feasibility Studies & Site Assessment",
                "Design & Engineering Services",
                "Construction Management",
                "Quality Assurance & Safety Compliance",
                "Commissioning & Handover",
                "Post-Construction Support",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-body text-foreground/80">
                  <span className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-flex bg-primary text-primary-foreground font-heading font-semibold text-sm px-6 py-3 rounded-full hover:bg-forest-light transition-all">
              Learn More About IPS →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <img src={shedInterior} alt="IPS Industrial Project" className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IPSSection;
