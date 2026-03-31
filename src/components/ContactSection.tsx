import { motion } from "framer-motion";
import { MapPin, Phone, Mail, User, ShieldCheck, Cpu } from "lucide-react";

const ContactSection = () => {
  const contactPersons = [
    {
      name: "Mr. Hailu Yetera",
      role: "Chief Executive Officer",
      email: "hyetera@gmail.com",
      phone: "+251916933754",
      icon: ShieldCheck,
    },
    {
      name: "Petros Markos Chichola",
      role: "Investment Promotion & Corporate Communication Director",
      email: "petrosmarkospm07@gmail.com",
      phone: "+251932189283 / 970002315",
      icon: User,
    },
    {
      name: "Samuel Nigatu",
      role: "Information Communication Technology",
      email: "mas0926com@gmail.com",
      phone: "+251926064315",
      icon: Cpu,
    },
  ];

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">Contact Our Leadership</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-card p-6 rounded-2xl border border-border mb-8">
              <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
                <MapPin className="text-gold" size={20} />
                Our Headquarters
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                Sidama Industrial Parks Development Corporation<br />
                Hawassa: Piassa @ Awash Building <br />
                Sidama Region, Ethiopia
              </p>
            </div>

            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <select className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/50">
                <option value="">Select Inquiry Type</option>
                <option>Investment Inquiry</option>
                <option>Land/Shed Lease</option>
                <option>One-Stop Shop Services [cite: 16]</option>
                <option>General Inquiry</option>
              </select>
              <textarea placeholder="Your Message" rows={4} className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none" />
              <button type="submit" className="bg-gold-gradient text-forest-dark font-heading font-bold text-sm px-8 py-3 rounded-full hover:shadow-lg transition-all hover:scale-105 w-full md:w-auto">
                Send Message →
              </button>
            </form>
          </motion.div>

          {/* Individual Contacts */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactPersons.map((person) => (
              <div key={person.name} className="p-5 bg-card border border-border rounded-xl hover:border-gold/50 transition-colors shadow-sm">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <person.icon className="text-gold" size={24} />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-foreground text-md">{person.name}</div>
                    <div className="text-gold text-xs font-semibold uppercase tracking-wider">{person.role}</div>
                  </div>
                </div>
                
                <div className="space-y-2 ml-16">
                  <a href={`mailto:${person.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors text-sm font-body">
                    <Mail size={14} /> {person.email}
                  </a>
                  <a href={`tel:${person.phone.split('/')[0]}`} className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors text-sm font-body">
                    <Phone size={14} /> {person.phone}
                  </a>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm font-body italic">
                    <MapPin size={14} /> Hawassa
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;