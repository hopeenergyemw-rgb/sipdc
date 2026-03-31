import { motion } from "framer-motion";
import heroImage from "@/assets/hero-industrial-park.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="SIPDC Industrial Park aerial view" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/90 via-forest/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 via-transparent to-forest-dark/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-wide px-4 md:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-gold/20 text-gold border border-gold/30 text-xs font-heading font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wider uppercase">
              Sidama Region's Premier Investment Destination
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6"
          >
            <span className="text-primary-foreground">Where </span>
            <span className="text-gradient-gold">Heritage</span>
            <br />
            <span className="text-primary-foreground">Meets </span>
            <span className="text-gradient-gold">High-Tech</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-primary-foreground/75 text-lg md:text-xl font-body leading-relaxed mb-8 max-w-lg"
          >
            World-class industrial infrastructure, one-stop-shop services, and strategic location 
            in the heart of Ethiopia's Sidama region.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#services"
              className="bg-gold-gradient text-forest-dark font-heading font-bold text-sm px-8 py-3.5 rounded-full hover:shadow-lg transition-all hover:scale-105 inline-flex items-center gap-2"
            >
              Explore Services
              <span className="text-lg">→</span>
            </a>
            <a
              href="#parks"
              className="border border-primary-foreground/30 text-primary-foreground font-heading font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-primary-foreground/10 transition-all inline-flex items-center gap-2"
            >
              Our Parks
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scrolling stats bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-forest-dark/80 backdrop-blur-md border-t border-primary-foreground/10">
        <div className="container-wide px-4 py-4 flex flex-wrap justify-center md:justify-between gap-6 md:gap-0">
          {[
            { num: "100,000+", label: "Jobs Created" },
            { num: "13+", label: "Industrial Parks" },
            { num: "$1.8B", label: "Revenue Generated" },
            { num: "200+", label: "Investors" },
          ].map((s) => (
            <div key={s.label} className="text-center px-4">
              <div className="text-gold font-heading font-bold text-xl md:text-2xl">{s.num}</div>
              <div className="text-primary-foreground/60 text-xs font-body">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
