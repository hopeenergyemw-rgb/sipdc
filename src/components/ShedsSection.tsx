import { motion } from "framer-motion";
import shedInterior from "@/assets/shed-interior.jpg";

const ShedsSection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={shedInterior} alt="Factory sheds" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-forest-dark/85" />
      </div>

      <div className="container-wide relative z-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Available Now</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2 mb-4">
            Furnished Factory Sheds for Rent
          </h2>
          <p className="text-primary-foreground/70 font-body max-w-2xl mx-auto mb-8 leading-relaxed">
            Move-in ready factory sheds with complete utilities — power, water, telecom, and waste treatment. 
            Available in multiple configurations from 1,000m² to 10,000m².
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {[
              { label: "Plug & Play", desc: "Ready infrastructure" },
              { label: "Flexible Sizes", desc: "1,000 - 10,000 m²" },
              { label: "Competitive Rates", desc: "From $2.5/m²/month" },
              { label: "24/7 Support", desc: "Full service package" },
            ].map((f) => (
              <div key={f.label} className="text-center">
                <div className="text-gold font-heading font-bold text-lg">{f.label}</div>
                <div className="text-primary-foreground/50 text-xs font-body">{f.desc}</div>
              </div>
            ))}
          </div>
          <a href="#contact" className="bg-gold-gradient text-forest-dark font-heading font-bold text-sm px-8 py-3.5 rounded-full hover:shadow-lg transition-all hover:scale-105 inline-block">
            Inquire About Sheds →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ShedsSection;
