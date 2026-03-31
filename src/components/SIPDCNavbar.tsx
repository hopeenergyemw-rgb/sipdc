import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Facebook, Twitter, Youtube, Send } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  {
    label: "Who We Are",
    href: "#about",
    children: [
      { label: "About SIPDC", href: "#about" },
      { label: "Vision & Mission", href: "#about" },
      { label: "Board of Directors", href: "#board" },
    ],
  },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "IP Lease & Sub-lease", href: "#services" },
      { label: "One-Stop-Shop", href: "#services" },
      { label: "Investor Services", href: "#services" },
      { label: "Private Developer", href: "#services" },
    ],
  },
  { label: "Our Parks", href: "#parks" },
  { label: "IPS", href: "#ips" },
  { label: "News", href: "#news" },
  {
    label: "Resources",
    href: "#resources",
    children: [
      { label: "Publications", href: "#resources" },
      { label: "Downloads", href: "#resources" },
      { label: "Photo Gallery", href: "#gallery" },
      { label: "Video Gallery", href: "#video" },
    ],
  },
  { label: "Contact", href: "#contact" },
];

const SIPDCNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-forest-dark py-1.5 px-4 hidden md:block">
        <div className="container-wide flex justify-between items-center text-xs">
          <span className="text-primary-foreground/80 font-body">
            🌿 Striving for Eco Industrial Parks in Sidama Region
          </span>
          <div className="flex items-center gap-3">
            <a href="https://web.facebook.com/profile.php?id=100093591220791" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-gold transition-colors"><Facebook size={14} /></a>
            <a href="#" className="text-primary-foreground/70 hover:text-gold transition-colors"><Twitter size={14} /></a>
            <a href="#" className="text-primary-foreground/70 hover:text-gold transition-colors"><Send size={14} /></a>
            <a href="http://www.youtube.com/@sidamaipdc" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-gold transition-colors"><Youtube size={14} /></a>
            <span className="text-primary-foreground/50 mx-2">|</span>
            <select className="bg-transparent text-primary-foreground/80 text-xs border-none outline-none cursor-pointer">
              <option value="en">English</option>
              <option value="am">አማርኛ</option>
              <option value="si">Sidaamu Afoo</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <motion.nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-forest/95 backdrop-blur-md shadow-lg"
            : "bg-forest"
        }`}
      >
        <div className="container-wide flex items-center justify-between h-16 px-4">
          {/* Logo Area */}
          <a href="#home" className="flex items-center gap-3">
            <img 
              src="/sidamalogo.png" 
              alt="Sidama IPDC Logo" 
              className="w-12 h-12 object-contain"
              onError={(e) => {
                // Fallback if image fails to load
                e.currentTarget.src = 'https://via.placeholder.com/48?text=SIPDC';
              }}
            />
            <div className="hidden sm:block">
              <div className="text-primary-foreground font-heading font-bold text-sm leading-tight">
                SIPDC
              </div>
              <div className="text-primary-foreground/60 text-[10px] leading-tight max-w-[150px]">
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm text-primary-foreground/85 hover:text-gold transition-colors font-body"
                >
                  {item.label}
                  {item.children && <ChevronDown size={12} />}
                </a>
                {item.children && activeDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full left-0 bg-card rounded-lg shadow-lg py-2 min-w-[200px] border border-border"
                  >
                    {item.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-primary transition-colors"
                      >
                        {child.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex bg-gold-gradient text-forest-dark font-heading font-semibold text-xs px-5 py-2 rounded-full hover:shadow-lg transition-all hover:scale-105"
            >
              Invest in Yirgalem
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-primary-foreground"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-forest-dark overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {navItems.map((item) => (
                  <div key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block py-2 text-primary-foreground/85 hover:text-gold transition-colors font-body"
                    >
                      {item.label}
                    </a>
                    {item.children && (
                      <div className="pl-4 space-y-1">
                        {item.children.map((child) => (
                          <a
                            key={child.label}
                            href={child.href}
                            onClick={() => setIsOpen(false)}
                            className="block py-1.5 text-sm text-primary-foreground/60 hover:text-gold transition-colors"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <a
                  href="#contact"
                  className="block mt-4 bg-gold-gradient text-forest-dark font-heading font-semibold text-sm px-5 py-2.5 rounded-full text-center"
                >
                  Invest Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default SIPDCNavbar;