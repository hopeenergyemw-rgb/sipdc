import { Facebook, Twitter, Youtube, Send, Linkedin, MapPin, Phone, Mail } from "lucide-react";

const SIPDCFooter = () => {
  return (
    <footer className="bg-forest-dark text-primary-foreground">
      <div className="container-wide section-padding pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center font-heading font-bold text-forest-dark text-sm">S</div>
              <div>
                <div className="font-heading font-bold text-sm">SIPDC</div>
                <div className="text-primary-foreground/50 text-[10px]">Sidama Industrial Parks</div>
              </div>
            </div>
            <p className="text-primary-foreground/60 text-sm font-body leading-relaxed mb-4">
              Advancing Sidama's industrialization through world-class infrastructure and integrated services.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Send, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/50 hover:text-gold hover:border-gold transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-gold">Quick Links</h4>
            <ul className="space-y-2">
              {["About Us", "Our Services", "Our Parks", "Investment Incentives", "News", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-primary-foreground/60 text-sm font-body hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-gold">Resources</h4>
            <ul className="space-y-2">
              {["Publications", "Downloads", "Photo Gallery", "Video Gallery", "Tenders", "Vacancy"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-primary-foreground/60 text-sm font-body hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-gold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-primary-foreground/60 text-sm font-body">
                <MapPin size={14} className="mt-0.5 shrink-0 text-gold" />
                Hawassa City, Sidama Region, Ethiopia
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/60 text-sm font-body">
                <Phone size={14} className="shrink-0 text-gold" />
                +251 46 220 1234
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/60 text-sm font-body">
                <Mail size={14} className="shrink-0 text-gold" />
                info@sipdc.gov.et
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/40 text-xs font-body">
            © 2026 Sidama Industrial Parks Development Corporation. All rights reserved.
          </p>
          <div className="flex gap-4 text-primary-foreground/40 text-xs font-body">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SIPDCFooter;
