import { motion } from "framer-motion";
import { Check } from "lucide-react";

const incentives = {
  processing: [
    "Income tax holiday up to 10 years",
    "Duty-free import of capital goods & construction materials",
    "Duty-free import of raw materials for export production",
    "No export tax on manufactured goods",
    "Guarantee against expropriation",
    "Right to repatriate profits and capital",
  ],
  export: [
    "Zero-rated VAT for exports",
    "Bonded warehouse privileges",
    "Expedited customs clearance",
    "Access to foreign currency accounts",
    "Preferential trade agreements (AGOA, EBA)",
    "Double taxation avoidance treaties",
  ],
};

const IncentivesSection = () => {
  return (
    <section id="incentives" className="section-padding bg-background">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Investment Incentives</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">Why Invest With Us</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl p-8 border border-border shadow-sm"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-xl">🏭</span>
            </div>
            <h3 className="font-heading font-bold text-foreground text-xl mb-4">Processing Incentives</h3>
            <ul className="space-y-3">
              {incentives.processing.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-body text-muted-foreground">
                  <Check className="text-gold mt-0.5 shrink-0" size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl p-8 border border-border shadow-sm"
          >
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
              <span className="text-xl">📦</span>
            </div>
            <h3 className="font-heading font-bold text-foreground text-xl mb-4">Export Incentives</h3>
            <ul className="space-y-3">
              {incentives.export.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-body text-muted-foreground">
                  <Check className="text-gold mt-0.5 shrink-0" size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IncentivesSection;
