import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import parkAerial from "@/assets/park-aerial.jpg";
import shedInterior from "@/assets/shed-interior.jpg";
import aboutPark from "@/assets/about-park.jpg";
import construction from "@/assets/construction.jpg";
import heroImage from "@/assets/hero-industrial-park.jpg";
import boardMeeting from "@/assets/board-meeting.jpg";

const images = [
  { src: heroImage, caption: "Aerial view of Sidama Industrial Park" },
  { src: parkAerial, caption: "Park infrastructure and layout" },
  { src: shedInterior, caption: "Modern factory shed interior" },
  { src: aboutPark, caption: "Industrial park entrance" },
  { src: construction, caption: "New phase under construction" },
  { src: boardMeeting, caption: "Investor delegation visit" },
];

const GallerySection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding bg-cream">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Photo Gallery</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">Our Facilities</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => setSelected(i)}
            >
              <img src={img.src} alt={img.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/40 transition-colors flex items-end">
                <span className="text-primary-foreground text-xs font-body p-3 opacity-0 group-hover:opacity-100 transition-opacity">{img.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-forest-dark/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-4 right-4 text-primary-foreground/80 hover:text-primary-foreground" onClick={() => setSelected(null)}>
              <X size={32} />
            </button>
            <img src={images[selected].src} alt={images[selected].caption} className="max-w-full max-h-[85vh] rounded-xl object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
