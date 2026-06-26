import { motion } from 'motion/react';
import { Award, ShieldCheck, Handshake, Star } from 'lucide-react';

export default function StatsBar() {
  const stats = [
    {
      value: '500+',
      label: 'Cars Sold Successfully',
      icon: Award,
    },
    {
      value: '100%',
      label: 'Verified Pre-Owned Vehicles',
      icon: ShieldCheck,
    },
    {
      value: 'EASY',
      label: 'Loan & Finance Help',
      icon: Handshake,
    },
    {
      value: '5 ★',
      label: 'Customer Rated Trust',
      icon: Star,
    },
  ];

  return (
    <section id="why-us" className="bg-brand-black py-8 relative z-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 items-center bg-brand-charcoal/50 border border-white/5 py-8 md:py-6 rounded-2xl backdrop-blur-sm">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center px-4 relative group"
              >
                {/* Icon Wrapper */}
                <div className="mb-2 bg-brand-black p-2 rounded-lg border border-white/5 group-hover:border-brand-red/30 text-brand-red transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                
                {/* Value */}
                <span className="font-display text-4xl font-extrabold text-white tracking-wider">
                  {stat.value}
                </span>
                
                {/* Label */}
                <span className="font-sans text-xs uppercase font-semibold text-gray-400 tracking-wider mt-1">
                  {stat.label}
                </span>

                {/* Vertical Divider for desktop */}
                {idx < stats.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-10 w-[1px] bg-gradient-to-b from-transparent via-brand-red/50 to-transparent"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
