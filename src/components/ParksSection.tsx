import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, Factory, Users } from "lucide-react";
import parkAerial from "@/assets/park-aerial.jpg";
import shedInterior from "@/assets/shed-interior.jpg";
import aboutPark from "@/assets/about-park.jpg";
import construction from "@/assets/construction.jpg";

const parks = [
  { name: "sidama industrial parks development corporation", image: parkAerial, area: "300 ha", sheds: "52", sector: "Textiles, Apparel", occupancy: "85%" },
  { name: "Yirgalem IAIP", image: shedInterior, area: "75 ha", sheds: "18", sector: "Agro-Processing", occupancy: "70%" },
  { name: "Sidama SEZ Phase II", image: aboutPark, area: "200 ha", sheds: "36", sector: "Multi-sector", occupancy: "45%" },
  { name: "Bensa Industrial Zone", image: construction, area: "120 ha", sheds: "24", sector: "Coffee, Agriculture", occupancy: "60%" },
  { name: "Dilla Innovation Park", image: parkAerial, area: "50 ha", sheds: "12", sector: "Technology, IT", occupancy: "55%" },
  { name: "Aleta Wendo Park", image: shedInterior, area: "90 ha", sheds: "20", sector: "Manufacturing", occupancy: "40%" },
];

const ParksSection = () => {
  const [current, setCurrent] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(parks.length / itemsPerPage);

  const next = () => setCurrent((c) => (c + 1) % totalPages);
  const prev = () => setCurrent((c) => (c - 1 + totalPages) % totalPages);

  const visible = parks.slice(current * itemsPerPage, current * itemsPerPage + itemsPerPage);

  return (
    <section id="parks" className="section-padding bg-background">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Industry Parks</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">Our Parks</h2>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visible.map((park) => (
              <div key={park.name} className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-border">
                <div className="relative h-48 overflow-hidden">
                  <img src={park.image} alt={park.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-gold/90 text-forest-dark text-xs font-heading font-bold px-3 py-1 rounded-full">
                    {park.occupancy} Occupied
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-foreground text-lg mb-3">{park.name}</h3>
                  <div className="space-y-2 text-sm font-body text-muted-foreground">
                    <div className="flex items-center gap-2"><MapPin size={14} className="text-gold" /> Area: {park.area}</div>
                    <div className="flex items-center gap-2"><Factory size={14} className="text-gold" /> {park.sheds} Sheds</div>
                    <div className="flex items-center gap-2"><Users size={14} className="text-gold" /> {park.sector}</div>
                  </div>
                  <a href="#" className="inline-block mt-4 text-sm font-heading font-semibold text-primary hover:text-gold transition-colors">
                    Take a Look →
                  </a>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-border"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ParksSection;
