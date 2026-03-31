import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    date: "Mar 15, 2026",
    title: "Sidama Investment Forum 2026",
    location: "Hawassa Convention Center",
    description: "Annual investor summit showcasing opportunities in Sidama's industrial parks.",
  },
  {
    date: "Apr 5, 2026",
    title: "SEZ Open Day Tour",
    location: "Yirgalem Agro-Processing Park",
    description: "Guided tour of newly completed factory sheds and infrastructure for prospective investors.",
  },
  {
    date: "May 20, 2026",
    title: "Africa Manufacturing Summit",
    location: "Addis Ababa, Ethiopia",
    description: "SIPDC presents at the continental manufacturing summit highlighting park achievements.",
  },
];

const EventsSection = () => {
  return (
    <section id="events" className="section-padding bg-forest-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold rounded-full blur-[200px]" />
      </div>
      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Upcoming Events</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2">Events & Forums</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border border-primary-foreground/10 rounded-xl p-6 hover:border-gold/30 transition-colors"
            >
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="text-gold" size={16} />
                <span className="text-gold text-sm font-heading font-semibold">{event.date}</span>
              </div>
              <h3 className="font-heading font-semibold text-primary-foreground text-lg mb-2">{event.title}</h3>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="text-primary-foreground/40" size={14} />
                <span className="text-primary-foreground/60 text-xs font-body">{event.location}</span>
              </div>
              <p className="text-primary-foreground/60 text-sm font-body leading-relaxed">{event.description}</p>
              <a href="#" className="inline-block mt-4 text-sm font-heading font-semibold text-gold hover:text-gold-light transition-colors">
                Register →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
