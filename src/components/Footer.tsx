import { Car, Facebook, Instagram, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black border-t border-white/5 pt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16">
        {/* Brand Column */}
        <div className="space-y-4">
          <a href="#home" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-brand-red p-2 rounded-lg text-white group-hover:scale-105 transition-transform">
              <Car className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-wider text-white">
              URBAN <span className="text-brand-red">MACHINES</span>
            </span>
          </a>
          <p className="font-sans text-xs text-gray-500 leading-relaxed max-w-xs">
            Urban Machines is Secunderabad's most trusted second-hand car dealership. We provide premium-certified pre-owned vehicles with 100% verified documentation and easy loan transfers.
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href="#"
              aria-label="Facebook"
              className="w-8 h-8 rounded-lg bg-brand-charcoal hover:bg-brand-red text-gray-400 hover:text-white flex items-center justify-center border border-white/5 transition-all duration-300"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-8 h-8 rounded-lg bg-brand-charcoal hover:bg-brand-red text-gray-400 hover:text-white flex items-center justify-center border border-white/5 transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/919618126767"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-8 h-8 rounded-lg bg-brand-charcoal hover:bg-emerald-500 text-gray-400 hover:text-white flex items-center justify-center border border-white/5 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-base font-bold uppercase tracking-wider text-white mb-6">
            Quick Navigation
          </h4>
          <ul className="space-y-3 font-sans text-xs">
            <li>
              <a href="#home" className="text-gray-400 hover:text-brand-red transition-colors">
                Home Showroom
              </a>
            </li>
            <li>
              <a href="#our-cars" className="text-gray-400 hover:text-brand-red transition-colors">
                Our Latest Cars
              </a>
            </li>
            <li>
              <a href="#services" className="text-gray-400 hover:text-brand-red transition-colors">
                Dealership Services
              </a>
            </li>
            <li>
              <a href="#why-us" className="text-gray-400 hover:text-brand-red transition-colors">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="#contact" className="text-gray-400 hover:text-brand-red transition-colors">
                Enquire Now
              </a>
            </li>
          </ul>
        </div>

        {/* Popular Categories */}
        <div>
          <h4 className="font-display text-base font-bold uppercase tracking-wider text-white mb-6">
            Our Segments
          </h4>
          <ul className="space-y-3 font-sans text-xs text-gray-400">
            <li className="hover:text-brand-red cursor-pointer transition-colors">Family Hatchbacks</li>
            <li className="hover:text-brand-red cursor-pointer transition-colors font-sans">Executive Sedans</li>
            <li className="hover:text-brand-red cursor-pointer transition-colors">Rugged Compact SUVs</li>
            <li className="hover:text-brand-red cursor-pointer transition-colors">Multi Utility Vehicles (MUV)</li>
            <li className="hover:text-brand-red cursor-pointer transition-colors">Certified Pre-Owned</li>
          </ul>
        </div>

        {/* Address & Contact */}
        <div>
          <h4 className="font-display text-base font-bold uppercase tracking-wider text-white mb-6">
            Our Showroom
          </h4>
          <ul className="space-y-4 font-sans text-xs text-gray-400">
            <li className="flex gap-2 items-start">
              <MapPin className="w-4 h-4 text-brand-red shrink-0" />
              <span>PLOT NO 322, Alwal Road, Old Alwal, Secunderabad, 500010</span>
            </li>
            <li className="flex gap-2 items-center">
              <Phone className="w-4 h-4 text-brand-red shrink-0" />
              <a href="tel:09618126767" className="hover:text-white transition-colors">
                09618126767
              </a>
            </li>
            <li className="flex gap-2 items-center">
              <Mail className="w-4 h-4 text-brand-red shrink-0" />
              <a href="mailto:info@urbanmachines.com" className="hover:text-white transition-colors">
                enquire@urbanmachines.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="bg-[#050505] py-6 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-gray-500">
            &copy; {currentYear} Urban Machines. All Rights Reserved.
          </p>
          <div className="flex gap-6 font-sans text-[10px] uppercase text-gray-600 tracking-wider">
            <a href="#" className="hover:text-gray-400">Terms of Service</a>
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
