import { motion } from "framer-motion";

// 1. IMPORT THE VIDEO
// This assumes your file is in src/assets/100.mp4
import sipdcVideo from "../assets/100.mp4"; 

const VideoSection = () => {
  return (
    <section id="video" className="section-padding bg-background">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">
            Video Gallery [cite: 1]
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">
            See Our Parks in Action [cite: 20]
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-black">
            {/* 2. REPLACED IFRAME WITH VIDEO TAG */}
            <video 
              controls 
              className="absolute inset-0 w-full h-full object-cover"
              poster="https://via.placeholder.com/1280x720?text=SIPDC+Video+Loading" // Optional: Loading image
            >
              <source src={sipdcVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          {/* Optional: Add a small caption based on your document */}
          <p className="text-center mt-6 text-foreground/70 italic text-sm">
            Promoting Yirgalem Integrated Agro Industrial Park to the global market. [cite: 8]
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;