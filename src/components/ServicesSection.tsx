import { motion } from "framer-motion";
import { Building2, FileCheck, Users, Wrench, Landmark, Cog } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Industrial Park Lease & Sub-Lease",
    description: "Serviced industrial land and pre-built factory sheds with comprehensive utilities and international-standard infrastructure.",
  },
  {
    icon: FileCheck,
    title: "One-Stop-Shop Services",
    description: "Streamlined pre- and post-investment processes in partnership with Ethiopian Investment Commission and key stakeholders.",
  },
  {
    icon: Users,
    title: "Services on Behalf of Investors",
    description: "Customs clearance, immigration support, banking facilitation, and regulatory compliance assistance.",
  },
  {
    icon: Wrench,
    title: "Other Services",
    description: "Maintenance, utilities management, waste treatment, and environmental compliance services for park tenants.",
  },
  {
    icon: Landmark,
    title: "Private Developer",
    description: "Partnership opportunities for private developers to build and operate facilities within our industrial zones.",
  },
  {
    icon: Cog,
    title: "Industrial Project Services",
    description: "End-to-end project management for industrial construction, from feasibility studies to commissioning.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-cream">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">
            Comprehensive Investment Solutions
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-gold/30 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                <service.icon className="text-primary group-hover:text-gold transition-colors" size={24} />
              </div>
              <h3 className="font-heading font-semibold text-foreground text-lg mb-2">{service.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{service.description}</p>
              <a href="#" className="inline-block mt-4 text-sm font-heading font-semibold text-primary hover:text-gold transition-colors">
                Learn More →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
