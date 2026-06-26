import { SERVICES } from '../data';
import * as LucideIcons from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  return (
    <section id="services" className="bg-brand-black py-24 relative overflow-hidden">
      {/* Decorative accent blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-brand-red/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase font-semibold text-brand-red tracking-widest block mb-2">
            Professional Standards
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            Our Premium Services
          </h2>
          <div className="w-16 h-[3px] bg-brand-red mx-auto mt-4 rounded-full"></div>
          <p className="font-sans text-sm text-gray-400 mt-4 leading-relaxed">
            At Urban Machines, we offer comprehensive services that make buying and owning a pre-owned car absolute peace of mind.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            // Get Lucide icon dynamically from the lucide-react module
            const IconComponent = (LucideIcons as any)[service.iconName] || LucideIcons.Car;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="car-card rounded-xl p-8 flex flex-col items-start group shadow-lg shadow-black/10"
              >
                {/* Icon Box */}
                <div className="bg-brand-black p-3.5 rounded-lg border border-white/5 text-brand-red group-hover:scale-105 transition-transform duration-300 mb-6">
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Service Title */}
                <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide mb-3 group-hover:text-brand-red transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="font-sans text-sm text-gray-400 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Subtle visual accent */}
                <div className="w-0 group-hover:w-full h-[2px] bg-brand-red transition-all duration-300 mt-auto pt-[2px] rounded-full self-start"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
