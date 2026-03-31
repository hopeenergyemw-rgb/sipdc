import { motion } from "framer-motion";
import { Facebook, Twitter, Youtube, Send as Telegram } from "lucide-react";

const SocialFeedsSection = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest tracking-widest">
            Stay Connected
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">
            Social Media Updates
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Twitter/X Feed - Focused on Strategy & Performance */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl p-6 border border-border shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <Twitter className="text-primary" size={24} />
              <h3 className="font-heading font-semibold text-foreground">X (Twitter) Feed</h3>
            </div>
            <div className="space-y-4">
              {[
                { text: "🚀 Performance Milestone: Sidama IPDC has successfully registered 34 investors at Yirgalem IAIP, driving regional industrial growth! #SidamaIPDC #AgroProcessing", time: "1h ago" },
                { text: "💼 Impact Report: Over 25,000 jobs have been created through our parks, empowering local communities and youth. #EconomicGrowth #Ethiopia", time: "5h ago" },
                { text: "🌾 Stronger Linkages: We have reached 156,323 farmer linkages, ensuring a sustainable value chain for our agro-industrial sector. #ValueAddition", time: "1d ago" },
              ].map((tweet) => (
                <div key={tweet.text} className="p-3 bg-muted rounded-lg">
                  <p className="text-sm font-body text-foreground/80">{tweet.text}</p>
                  <span className="text-xs text-muted-foreground mt-2 block">{tweet.time}</span>
                </div>
              ))}
            </div>
            <a href="#" className="inline-flex items-center gap-2 mt-4 text-sm font-heading font-semibold text-primary hover:text-gold transition-colors">
              <Twitter size={14} /> Follow @Sidama_IPDC →
            </a>
          </motion.div>

          {/* Facebook Feed - Focused on News & Events */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl p-6 border border-border shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <Facebook className="text-primary" size={24} />
              <h3 className="font-heading font-semibold text-foreground">Facebook News</h3>
            </div>
            <div className="space-y-4">
              {[
                { text: "💰 Record Earnings: Sidama IPDC is proud to announce $21,986,671.8 earned through park operations, boosting our regional economy.", time: "2h ago" },
                { text: "📍 Visit Us: We are located in the Capital City of Sidama Region; Hawassa: Piassa @ Awash Building. Drop by for investment inquiries!", time: "Yesterday" },
                { text: "🌍 Export Success: $14,211,462.28 in Import Substitution achieved. Yirgalem IAIP is making its mark on the global market.", time: "2d ago" },
              ].map((post) => (
                <div key={post.text} className="p-3 bg-muted rounded-lg">
                  <p className="text-sm font-body text-foreground/80">{post.text}</p>
                  <span className="text-xs text-muted-foreground mt-2 block">{post.time}</span>
                </div>
              ))}
            </div>
            <a href="https://web.facebook.com/profile.php?id=100093591220791" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-sm font-heading font-semibold text-primary hover:text-gold transition-colors">
              <Facebook size={14} /> View Facebook Profile →
            </a>
          </motion.div>
        </div>

        {/* Official Social Links */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {[
            { icon: Facebook, label: "Facebook", href: "https://web.facebook.com/profile.php?id=100093591220791" },
            { icon: Twitter, label: "Twitter/X", href: "#" },
            { icon: Telegram, label: "Telegram", href: "#" },
            { icon: Youtube, label: "YouTube", href: "http://www.youtube.com/@sidamaipdc" },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-sm font-body text-muted-foreground hover:text-gold hover:border-gold/30 transition-colors">
              <s.icon size={16} /> {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialFeedsSection;