import { motion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-brand-black"
    >
      {/* Premium Ambient Background Shift */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-brand-red/10 blur-[120px] animate-pulse duration-[8000ms]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-red-900/5 blur-[150px] animate-pulse duration-[12000ms]"></div>
        
        {/* Sleek overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/90 to-brand-charcoal/40"></div>
        
        {/* Subtle grid pattern background for technical theme */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        {/* Large Sleek "DRIVE" Watermark Background Text */}
        <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-12 p-4 md:p-12 opacity-[0.03] md:opacity-[0.07] text-[120px] md:text-[240px] leading-none select-none font-extrabold tracking-tighter text-white font-display pointer-events-none">
          DRIVE
        </div>
      </div>

      {/* Hero Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Showroom Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-brand-charcoal border border-white/10 px-4 py-1.5 rounded-full mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-brand-red animate-ping"></span>
          <span className="text-xs uppercase font-semibold text-gray-300 tracking-widest font-sans">
            Secunderabad's Premium Car Hub
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-white leading-none mb-6"
          id="hero-title"
        >
          FIND YOUR <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-brand-red">
            PERFECT DRIVE
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-base md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed"
          id="hero-subtitle"
        >
          Premium Pre-Owned Cars at Unbeatable Prices. Secunderabad's Most Trusted Used Car Dealer — Thoroughly Inspected, Certified, and Ready for Your Journey.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          id="hero-ctas"
        >
          <a
            href="#our-cars"
            className="group flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-sans font-bold text-base px-8 py-4 rounded-lg tracking-wider transition-all duration-300 shadow-xl shadow-brand-red/30 glow-hover"
          >
            <span>BROWSE CARS</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="tel:09618126767"
            className="flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-white/50 font-sans font-semibold text-base px-8 py-4 rounded-lg tracking-wider transition-all duration-300"
          >
            <Phone className="w-5 h-5" />
            <span>CALL US NOW</span>
          </a>
        </motion.div>

        {/* Key trust badges below CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 text-gray-500 font-mono text-xs tracking-wider flex items-center gap-4 justify-center"
        >
          <span>✦ LIVE INVENTORY</span>
          <span className="text-brand-red">|</span>
          <span>✦ SECURE OWNERSHIP</span>
          <span className="text-brand-red">|</span>
          <span>✦ OLD ALWAL</span>
        </motion.div>
      </div>
    </section>
  );
}
