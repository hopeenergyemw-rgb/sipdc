import { motion } from "framer-motion";
import shedInterior from "@/assets/shed-interior.jpg";

const WhyYirgalemSection = () => {
  const features = [
    "Enabling Infrastructure",
    "Effective Value Chain",
    "Potential Agro-Commodities",
    "One-Stop Shop Center",
    "Quality Services",
    "Readymade Shades & Serviced Lease Lands",
    "Competitive Labor",
  ];

  return (
    <section id="why-yirgalem" className="section-padding bg-cream">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">
              Investment Destination
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2 mb-6">
              Why Choose Yirgalem IAIP?
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              Yirgalem Integrated Agro-Industrial Park (IAIP) is the primary choice for 
              agri-business in Ethiopia. We offer a world-class environment designed to 
              streamline value-adding and processing of agro-commodities for both 
              domestic and global markets.
            </p>
            
            <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
              {features.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-body text-foreground/80">
                  <span className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs shrink-0">
                    ü
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#contact" 
                className="inline-flex bg-primary text-primary-foreground font-heading font-semibold text-sm px-8 py-3 rounded-full hover:bg-forest-light transition-all shadow-md"
              >
                Start Investing →
              </a>
              <a 
                href="#resources" 
                className="inline-flex border border-primary/20 text-primary font-heading font-semibold text-sm px-8 py-3 rounded-full hover:bg-primary/5 transition-all"
              >
                View Resources
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold/10 rounded-full blur-2xl z-0"></div>
            <img 
              src={shedInterior} 
              alt="Yirgalem IAIP Industrial Shed" 
              className="relative z-10 rounded-2xl shadow-2xl w-full object-cover aspect-[4/3] border border-white/20" 
            />
            {/* Added a small stats badge over the image for extra impact */}
            <div className="absolute bottom-6 right-6 z-20 bg-white/95 backdrop-blur p-4 rounded-xl shadow-xl border-l-4 border-gold">
              <p className="text-forest-dark font-bold text-xl leading-none">10+</p>
              <p className="text-gray-500 text-[10px] uppercase font-bold tracking-tight">Operational Projects</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

<<<<<<< HEAD
export default WhyYirgalemSection;
=======
export default WhyYirgalemSection;
>>>>>>> 4da3806 (Save local changes before pull)
