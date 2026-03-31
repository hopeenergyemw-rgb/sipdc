import { motion } from "framer-motion";
import construction from "@/assets/construction.jpg";
import parkAerial from "@/assets/park-aerial.jpg";
import shedInterior from "@/assets/shed-interior.jpg";

const news = [
  {
    date: "12 Feb, 2026",
    title: "Investment Delegation Visits Sidama Industrial Parks",
    excerpt: "A delegation of over 30 international investors toured Sidama's flagship industrial parks to explore investment opportunities...",
    image: construction,
  },
  {
    date: "07 Feb, 2026",
    title: "SIPDC Achieves Record $50M in Export Revenue",
    excerpt: "Sidama Industrial Parks have generated record export revenue, marking a significant milestone in the region's industrialization...",
    image: parkAerial,
  },
  {
    date: "03 Feb, 2026",
    title: "New Solar Manufacturing Facility Breaks Ground",
    excerpt: "A state-of-the-art solar panel manufacturing facility has begun construction in the Hawassa SEZ, expected to create 2,000 jobs...",
    image: shedInterior,
  },
  {
    date: "30 Jan, 2026",
    title: "SIPDC Signs MoU with Japanese Tech Consortium",
    excerpt: "A landmark memorandum of understanding has been signed with a Japanese technology consortium for a $200M electronics assembly plant...",
    image: construction,
  },
];

const NewsSection = () => {
  return (
    <section id="news" className="section-padding bg-background">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Latest Updates</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">Our Latest News</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-border"
            >
              <div className="h-44 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <span className="text-gold text-xs font-heading font-semibold">{item.date}</span>
                <h3 className="font-heading font-semibold text-foreground text-sm mt-2 mb-2 line-clamp-2 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground text-xs font-body leading-relaxed line-clamp-3">{item.excerpt}</p>
                <a href="#" className="inline-block mt-3 text-xs font-heading font-semibold text-primary hover:text-gold transition-colors">Read More →</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
