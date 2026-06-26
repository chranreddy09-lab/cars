import { useState, useEffect } from 'react';
import { Car, Menu, X, Phone, Lock, Unlock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  isAdmin: boolean;
  onAdminClick: () => void;
  onAdminLogout: () => void;
}

export default function Navbar({ isAdmin, onAdminClick, onAdminLogout }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Cars', href: '#our-cars' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass py-4 shadow-xl shadow-black/30'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 group cursor-pointer"
            id="nav-logo"
          >
            <div className="bg-brand-red p-2 rounded-lg text-white group-hover:scale-105 transition-transform duration-300">
              <Car className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-2xl tracking-wider text-white">
              URBAN <span className="text-brand-red">MACHINES</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8" id="nav-menu">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-xs font-semibold text-gray-300 hover:text-brand-red tracking-wider uppercase transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-red hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Call CTA & Admin Utilities */}
          <div className="hidden md:flex items-center gap-4">
            {/* Showroom Contact Call */}
            <a
              href="tel:09618126767"
              className="flex items-center gap-2 bg-brand-charcoal hover:bg-brand-red text-white font-sans text-xs font-bold px-4 py-2.5 rounded-full border border-white/10 hover:border-brand-red transition-all duration-300 shadow-md shadow-black/20"
              id="nav-call-btn"
            >
              <Phone className="w-4 h-4 text-brand-red" />
              <span>09618126767</span>
            </a>

            {/* Admin Utility Button */}
            {isAdmin ? (
              <button
                onClick={onAdminLogout}
                className="flex items-center gap-1.5 border border-emerald-500/30 hover:border-brand-red text-emerald-400 hover:text-brand-red font-sans text-[10px] uppercase font-extrabold tracking-wider px-3.5 py-2.5 rounded-full transition-all duration-300 cursor-pointer bg-emerald-500/5 hover:bg-brand-red/5"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                onClick={onAdminClick}
                className="flex items-center gap-1.5 border border-white/5 hover:border-brand-red/50 text-gray-500 hover:text-brand-red font-sans text-[10px] uppercase font-extrabold tracking-wider px-3.5 py-2.5 rounded-full transition-all duration-300 cursor-pointer bg-white/5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}
          </div>

          {/* Mobile Right Controls Container */}
          <div className="md:hidden flex items-center gap-3">
            {/* Mobile Admin control */}
            {isAdmin ? (
              <button
                onClick={onAdminLogout}
                className="flex items-center gap-1 text-emerald-400 font-sans text-[10px] uppercase font-bold py-1.5 px-3 border border-emerald-500/30 rounded-full cursor-pointer bg-emerald-500/5"
              >
                <Unlock className="w-3 h-3" />
                <span>Logout</span>
              </button>
            ) : (
              <button
                onClick={onAdminClick}
                className="flex items-center gap-1 text-gray-500 hover:text-brand-red font-sans text-[10px] uppercase font-bold py-1.5 px-3 border border-white/5 rounded-full cursor-pointer bg-white/5"
              >
                <Lock className="w-3 h-3" />
                <span>Admin</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2 focus:outline-none"
              id="mobile-menu-toggle"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[72px] left-0 w-full bg-[#0a0a0a] border-b border-white/10 z-40 md:hidden flex flex-col items-center py-8 gap-6 shadow-2xl"
            id="mobile-nav-menu"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-xl font-semibold text-gray-300 hover:text-brand-red tracking-wide uppercase transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:09618126767"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-sans font-semibold px-6 py-3 rounded-full transition-colors w-[80%] justify-center mt-2 shadow-lg shadow-brand-red/20"
            >
              <Phone className="w-4 h-4" />
              <span>Call Showroom</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
