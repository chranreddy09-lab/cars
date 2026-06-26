import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: 'Any',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Quick basic validation
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('Please enter your phone number.');
      return;
    }
    if (formData.phone.trim().length < 10) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setIsSubmitting(true);

    // Simulate standard server latency
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset form
      setFormData({
        name: '',
        phone: '',
        interest: 'Any',
        message: '',
      });
    }, 1500);
  };

  return (
    <section id="contact" className="bg-brand-charcoal py-24 relative overflow-hidden">
      {/* Red ambient blur bubble */}
      <div className="absolute top-10 left-10 w-[350px] h-[350px] bg-brand-red/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase font-semibold text-brand-red tracking-widest block mb-2">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            Contact & Enquiry
          </h2>
          <div className="w-16 h-[3px] bg-brand-red mx-auto mt-4 rounded-full"></div>
          <p className="font-sans text-sm text-gray-400 mt-4">
            Interested in viewing or pricing a machine? Message us or call our Alwal showroom directly.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Side: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-brand-black p-8 rounded-xl border border-white/5 space-y-8">
              <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide border-b border-white/5 pb-4">
                Showroom Details
              </h3>

              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="bg-brand-charcoal p-3 rounded-lg text-brand-red border border-white/5 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider mb-1">
                    Showroom Location
                  </h4>
                  <p className="font-sans text-sm text-gray-400 leading-relaxed">
                    PLOT NO 322, Alwal Road,<br />
                    Father Balaiah Nagar, Old Alwal,<br />
                    Secunderabad, Telangana 500010
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">
                <div className="bg-brand-charcoal p-3 rounded-lg text-brand-red border border-white/5 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider mb-1">
                    Call Direct
                  </h4>
                  <a
                    href="tel:09618126767"
                    className="font-display text-2xl font-bold text-brand-red hover:text-white transition-colors duration-300"
                  >
                    09618126767
                  </a>
                  <p className="font-sans text-xs text-gray-500 mt-1">Click to call immediately from mobile</p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex gap-4 items-start">
                <div className="bg-brand-charcoal p-3 rounded-lg text-brand-red border border-white/5 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider mb-1">
                    Business Hours
                  </h4>
                  <p className="font-sans text-sm text-gray-400 leading-relaxed">
                    <span className="font-semibold text-white">Mon–Sat:</span> 9:00 AM – 7:00 PM <br />
                    <span className="font-semibold text-white">Sunday:</span> 10:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-brand-black p-8 rounded-xl border border-white/5 shadow-2xl relative">
              
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center py-12"
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-500/20 mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="font-display text-3xl font-bold uppercase text-white tracking-wide mb-2">
                      Enquiry Submitted!
                    </h3>
                    <p className="font-sans text-sm text-gray-400 max-w-md mb-8">
                      Thank you for contacting Urban Machines. Our certified sales advisors will review your interest and reach out to you within 2 hours.
                    </p>
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="px-6 py-3 bg-brand-charcoal hover:bg-brand-red text-white text-sm font-bold rounded-lg border border-white/10 hover:border-brand-red transition-all duration-300"
                    >
                      SEND ANOTHER ENQUIRY
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide border-b border-white/5 pb-4">
                      Send Us an Enquiry
                    </h3>

                    {/* Error Notice */}
                    {errorMsg && (
                      <div className="flex items-center gap-2 bg-brand-red/10 border border-brand-red/30 p-4 rounded-lg text-brand-red text-sm font-sans">
                        <AlertCircle className="w-4 h-4" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="font-sans text-xs uppercase font-bold text-gray-400 tracking-wider">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your name"
                          className="w-full bg-brand-charcoal text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors"
                          required
                        />
                      </div>

                      {/* Phone Number */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="font-sans text-xs uppercase font-bold text-gray-400 tracking-wider">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. 0987654321"
                          className="w-full bg-brand-charcoal text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors"
                          required
                        />
                      </div>
                    </div>

                    {/* Interested In */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="interested-in" className="font-sans text-xs uppercase font-bold text-gray-400 tracking-wider">
                        Interested In
                      </label>
                      <select
                        id="interested-in"
                        name="interest"
                        value={formData.interest}
                        onChange={handleInputChange}
                        className="w-full bg-brand-charcoal text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors cursor-pointer appearance-none"
                      >
                        <option value="Any">Any Type (Hatchback / Sedan / SUV / MUV)</option>
                        <option value="Hatchback">Hatchback</option>
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="MUV">MUV</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="font-sans text-xs uppercase font-bold text-gray-400 tracking-wider">
                        Your Message / Requirements
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Type your message, preferred test drive times, or budget specifications..."
                        className="w-full bg-brand-charcoal text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors resize-none"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover disabled:bg-red-800 text-white font-sans font-bold text-sm py-4 px-6 rounded-lg transition-all duration-300 shadow-lg shadow-brand-red/20 cursor-pointer glow-hover"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>SEND ENQUIRY</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Google Maps Section */}
        <div className="w-full bg-brand-black rounded-xl overflow-hidden border border-white/5 shadow-2xl h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.852445037169!2d78.50348757516773!3d17.514571783398906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9bf3378d30e3%3A0xe6bf4be6c19f56e9!2sFather%20Balaiah%20Nagar%2C%20Old%20Alwal%2C%20Alwal%2C%20Secunderabad%2C%20Telangana%20500010!5e0!3m2!1sen!2sin!4v1719360000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Urban Machines Showroom Location Map"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
