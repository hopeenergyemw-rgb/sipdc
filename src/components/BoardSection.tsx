import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import boardMeeting from "@/assets/board-meeting.jpg";

const leaders = [
  { name: "Mr. X", title: "Chief Executive Officer (CEO)", image: boardMeeting },
  { name: "Mrs. X", title: "Deputy CEOs", image: boardMeeting },
  { name: "Mr. Y", title: "Directors", image: boardMeeting },
  { name: "Mr. Z", title: "Case Team", image: boardMeeting },

];

const BoardSection = () => {
  const [current, setCurrent] = useState(0);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(leaders.length / itemsPerPage);
  const visible = leaders.slice(current * itemsPerPage, current * itemsPerPage + itemsPerPage);

  return (
    <section id="board" className="section-padding bg-cream">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">SIPDC Management</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">Board of Directors</h2>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <button onClick={() => setCurrent((c) => (c - 1 + totalPages) % totalPages)} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"><ChevronLeft size={18} /></button>
            <button onClick={() => setCurrent((c) => (c + 1) % totalPages)} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"><ChevronRight size={18} /></button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {visible.map((leader) => (
              <div key={leader.name} className="group text-center">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-4 shadow-sm group-hover:shadow-lg transition-shadow">
                  <img src={leader.image} alt={leader.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="font-heading font-semibold text-foreground text-sm">{leader.name}</h4>
                <p className="text-muted-foreground text-xs font-body mt-1">{leader.title}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-border"}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BoardSection;
