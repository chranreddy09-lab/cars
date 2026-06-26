import { TESTIMONIALS } from '../data';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-brand-black py-24 relative overflow-hidden">
      {/* Accent glowing aura */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-red/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase font-semibold text-brand-red tracking-widest block mb-2">
            Verified Reviews
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            Customer Testimonials
          </h2>
          <div className="w-16 h-[3px] bg-brand-red mx-auto mt-4 rounded-full"></div>
          <p className="font-sans text-sm text-gray-400 mt-4">
            Hear from our satisfied Hyderabad and Secunderabad buyers who found their dream drives at Urban Machines Alwal.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="car-card accent-border rounded-xl p-8 border-y border-r border-white/5 shadow-xl relative flex flex-col justify-between group"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-red/10 group-hover:text-brand-red/20 transition-colors" />

              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-6 text-brand-red">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-red" />
                  ))}
                </div>

                {/* Review Telugu Context */}
                <p className="font-sans text-sm text-gray-300 italic leading-relaxed mb-4">
                  "{review.text}"
                </p>

                {/* Telugu transliteration fallback for local flavor */}
                {review.textEnglish && (
                  <p className="font-sans text-xs text-gray-500 leading-relaxed mb-6 border-t border-white/5 pt-4">
                    {review.textEnglish}
                  </p>
                )}
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-4 mt-6">
                {/* Initial Avatar */}
                <div className="w-10 h-10 rounded-full bg-brand-red/15 border border-brand-red/30 flex items-center justify-center font-display text-sm font-bold text-brand-red">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-white uppercase">
                    {review.name}
                  </h4>
                  <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                    {review.city}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
