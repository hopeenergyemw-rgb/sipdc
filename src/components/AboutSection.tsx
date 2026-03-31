import { motion } from "framer-motion";
import aboutImage from "@/assets/about-park.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <img
                src={aboutImage}
                alt="SIPDC Industrial Park"
                className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-4 -right-4 bg-gold-gradient rounded-xl p-4 shadow-lg">
                <div className="text-forest-dark font-heading font-bold text-2xl">10+</div>
                <div className="text-forest-dark/80 text-xs font-body">Years of Excellence</div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:w-1/2"
          >
            <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2 mb-6">
              Sidama Industrial Parks Development Corporation
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              The Sidama Industrial Parks Development Corporation (SIPDC) was established to advance the Sidama 
              region's industrialization by providing integrated infrastructure for both domestic and foreign investors.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              SIPDC develops and manages special economic zones strategically positioned along the region's 
              major development corridors, taking into account transportation links and resource hubs.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              With full government support, SIPDC offers serviced industrial land, pre-built factory sheds 
              with comprehensive utilities, and infrastructure that meets international standards.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🏭", label: "World-class Infrastructure" },
                { icon: "🔒", label: "24/7 Security Services" },
                { icon: "🏠", label: "Residential Buildings" },
                { icon: "♻️", label: "Waste Treatment Facilities" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <span className="text-lg">{f.icon}</span>
                  <span className="text-sm font-body text-foreground/80">{f.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="inline-flex mt-6 bg-primary text-primary-foreground font-heading font-semibold text-sm px-6 py-3 rounded-full hover:bg-forest-light transition-all"
            >
              Read More →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
