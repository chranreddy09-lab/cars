import { useState, MouseEvent, useEffect } from 'react';
import { Car } from '../types';
import { Fuel, Milestone, Cog, CalendarRange, MessageSquare, Edit2, Trash2, CheckCircle2, X, ChevronLeft, ChevronRight, Eye, Plus, Copy, Download, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CarShowcaseProps {
  isAdmin: boolean;
  cars: Car[];
  onEditCar: (car: Car) => void;
  onRemoveCar: (carId: string) => void;
  onToggleSold: (carId: string) => void;
  onAddCarClick: () => void;
}

export default function CarShowcase({
  isAdmin,
  cars,
  onEditCar,
  onRemoveCar,
  onToggleSold,
  onAddCarClick
}: CarShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Hatchback' | 'Sedan' | 'SUV' | 'MUV'>('All');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [lightboxImageIdx, setLightboxImageIdx] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  useEffect(() => {
    if (selectedCar) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedCar]);

  const filteredCars = activeFilter === 'All' 
    ? cars 
    : cars.filter(car => car.type === activeFilter);

  const categories: ('All' | 'Hatchback' | 'Sedan' | 'SUV' | 'MUV')[] = ['All', 'Hatchback', 'Sedan', 'SUV', 'MUV'];

  // Handler to smoothly scroll to contact section and pre-fill details
  const handleEnquire = (carName: string, carType: string) => {
    setSelectedCar(null); // Close lightbox if open
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      
      // Attempt to auto-select and focus the form fields
      setTimeout(() => {
        const messageInput = document.getElementById('message') as HTMLTextAreaElement;
        const interestDropdown = document.getElementById('interested-in') as HTMLSelectElement;
        const nameInput = document.getElementById('name') as HTMLInputElement;
        
        if (messageInput) {
          messageInput.value = `Hi Urban Machines, I am interested in purchasing the ${carName}. Please confirm the vehicle availability and showroom inspection slot.`;
        }
        if (interestDropdown) {
          interestDropdown.value = carType;
        }
        if (nameInput) {
          nameInput.focus();
        }
      }, 800);
    }
  };

  const handleOpenLightbox = (car: Car) => {
    setSelectedCar(car);
    setLightboxImageIdx(0);
  };

  const nextImage = (e: MouseEvent, total: number) => {
    e.stopPropagation();
    setLightboxImageIdx((prev) => (prev + 1) % total);
  };

  const prevImage = (e: MouseEvent, total: number) => {
    e.stopPropagation();
    setLightboxImageIdx((prev) => (prev - 1 + total) % total);
  };

  return (
    <section id="our-cars" className="bg-brand-charcoal py-24 relative border-y border-white/5">
      {/* Decorative Red ambient blur bubble */}
      <div className="absolute right-10 bottom-10 w-[300px] h-[300px] bg-brand-red/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-mono text-xs uppercase font-semibold text-brand-red tracking-widest block mb-2">
              Ready to Drive
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
              Our Latest Stock
            </h2>
            <div className="w-16 h-[3px] bg-brand-red mt-4 rounded-full"></div>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="font-sans text-sm text-gray-400 max-w-sm">
              Handpicked premium pre-owned certified vehicles, serviced and fully documented to the highest quality.
            </p>
            {isAdmin && (
              <button
                onClick={onAddCarClick}
                className="bg-brand-red hover:bg-brand-red-hover text-white text-xs font-sans font-bold py-3.5 px-5 rounded-lg tracking-wider transition-colors uppercase flex items-center gap-2 cursor-pointer shadow-lg shadow-brand-red/25 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Vehicle</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-white/5">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2.5 rounded-lg font-sans text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeFilter === category
                  ? 'bg-brand-red text-white shadow-lg shadow-brand-red/25'
                  : 'bg-brand-black text-gray-400 hover:text-white border border-white/5 hover:border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cars Showcase Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car: Car) => {
              const carImages = car.images && car.images.length > 0 ? car.images : [car.image];
              const totalImages = carImages.length;

              return (
                <motion.div
                  key={car.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className={`car-card rounded-xl overflow-hidden group flex flex-col h-full shadow-2xl relative ${
                    car.sold ? 'border-zinc-800' : ''
                  }`}
                >
                  {/* Image Area with Zoom */}
                  <div 
                    onClick={() => handleOpenLightbox(car)}
                    className="relative h-56 overflow-hidden bg-zinc-900 cursor-pointer"
                  >
                    <img
                      src={car.image}
                      alt={car.name}
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        car.sold ? 'opacity-40 filter grayscale' : 'group-hover:scale-110'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    {/* Dark Elegant overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-transparent"></div>
                    
                    {/* Sold Ribbon / Badge */}
                    {car.sold ? (
                      <div className="absolute top-4 left-4 bg-zinc-800 border border-white/10 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5 z-10">
                        <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full"></span>
                        <span>SOLD</span>
                      </div>
                    ) : (
                      /* Category Pill */
                      <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-lg z-10">
                        {car.type}
                      </div>
                    )}

                    {/* Photo Count tag */}
                    {totalImages > 1 && (
                      <div className="absolute bottom-4 right-4 bg-black/75 backdrop-blur-sm text-white text-[9px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/10">
                        {totalImages} PHOTOS
                      </div>
                    )}

                    {/* Year Tag */}
                    <div className="absolute top-4 right-4 bg-brand-charcoal/90 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-white/10 flex items-center gap-1 z-10">
                      <CalendarRange className="w-3.5 h-3.5 text-brand-red" />
                      <span>{car.year}</span>
                    </div>

                    {/* Admin Actions Overlay (if admin logged in) */}
                    {isAdmin && (
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-20" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onEditCar(car)}
                          title="Edit Vehicle Details"
                          className="w-10 h-10 bg-brand-charcoal hover:bg-brand-red text-white rounded-full flex items-center justify-center border border-white/10 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onToggleSold(car.id)}
                          title={car.sold ? 'Mark as Available' : 'Mark as Sold'}
                          className={`w-10 h-10 ${
                            car.sold ? 'bg-emerald-600 text-white' : 'bg-brand-charcoal hover:bg-emerald-600'
                          } text-white rounded-full flex items-center justify-center border border-white/10 transition-colors cursor-pointer`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onRemoveCar(car.id)}
                          title="Remove Vehicle"
                          className="w-10 h-10 bg-brand-charcoal hover:bg-brand-red text-white rounded-full flex items-center justify-center border border-white/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {/* View Details Hover Overlay (for customers) */}
                    {!isAdmin && !car.sold && (
                      <div className="absolute inset-0 bg-brand-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
                        <div className="bg-black/80 text-white px-4 py-2 rounded-lg border border-white/10 text-xs font-sans font-bold flex items-center gap-1.5 uppercase tracking-widest">
                          <Eye className="w-3.5 h-3.5 text-brand-red" />
                          <span>View Showcase</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info Content */}
                  <div className="p-6 flex flex-col flex-grow bg-brand-black/30">
                    {/* Name and Price Row */}
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 
                        onClick={() => handleOpenLightbox(car)}
                        className="font-display text-2xl font-bold uppercase text-white group-hover:text-brand-red transition-colors duration-300 cursor-pointer"
                      >
                        {car.name}
                      </h3>
                      <span className="font-display text-xl font-extrabold text-brand-red shrink-0 whitespace-nowrap">
                        {car.price}
                      </span>
                    </div>

                    {/* Desc snippet */}
                    {car.desc && (
                      <p className="font-sans text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
                        {car.desc}
                      </p>
                    )}

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-white/5 mb-4 mt-auto"></div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-3 gap-2 mb-6 text-gray-400 text-[11px] font-sans">
                      <div className="flex flex-col items-center p-2.5 bg-brand-charcoal/40 rounded-lg border border-white/5">
                        <Fuel className="w-4 h-4 text-brand-red mb-1.5" />
                        <span className="font-semibold text-white uppercase tracking-wider">{car.fuel}</span>
                        <span className="text-[9px] text-gray-500 uppercase">Fuel</span>
                      </div>

                      <div className="flex flex-col items-center p-2.5 bg-brand-charcoal/40 rounded-lg border border-white/5">
                        <Milestone className="w-4 h-4 text-brand-red mb-1.5" />
                        <span className="font-semibold text-white">{car.kms.toLocaleString()}</span>
                        <span className="text-[9px] text-gray-500 uppercase">KMs</span>
                      </div>

                      <div className="flex flex-col items-center p-2.5 bg-brand-charcoal/40 rounded-lg border border-white/5">
                        <Cog className="w-4 h-4 text-brand-red mb-1.5" />
                        <span className="font-semibold text-white uppercase tracking-wider">{car.transmission.substring(0, 4)}</span>
                        <span className="text-[9px] text-gray-500 uppercase">Gear</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 mt-auto">
                      <button
                        onClick={() => handleOpenLightbox(car)}
                        className="flex items-center justify-center gap-1.5 bg-brand-charcoal hover:bg-white/5 text-gray-300 hover:text-white font-sans font-bold text-[10px] py-3.5 px-3 rounded-lg border border-white/5 hover:border-white/20 transition-all duration-300 cursor-pointer uppercase tracking-wider"
                      >
                        <Eye className="w-3.5 h-3.5 text-brand-red" />
                        <span>KNOW MORE</span>
                      </button>

                      {car.sold ? (
                        <button
                          disabled
                          className="flex items-center justify-center gap-1 bg-zinc-850 text-gray-500 font-sans font-bold text-[10px] py-3.5 px-3 rounded-lg border border-white/5 cursor-not-allowed uppercase tracking-wider"
                        >
                          <span>SOLD OUT</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleEnquire(car.name, car.type)}
                          className="flex items-center justify-center gap-1.5 bg-brand-red hover:bg-brand-red-hover text-white font-sans font-bold text-[10px] py-3.5 px-3 rounded-lg border border-brand-red/10 hover:shadow-lg hover:shadow-brand-red/20 transition-all duration-300 cursor-pointer uppercase tracking-wider"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>ENQUIRE</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Lightbox / Slideshow Modal for multiple images (Supports 10-15 images) */}
        <AnimatePresence>
          {selectedCar && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCar(null)}
                className="fixed inset-0 bg-black/95 backdrop-blur-md"
              />

              {/* Lightbox Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-5xl bg-brand-charcoal rounded-xl border border-white/10 shadow-2xl relative z-10 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] custom-scrollbar"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCar(null)}
                  className="absolute top-4 right-4 z-30 text-white/70 hover:text-white bg-black/50 p-2 rounded-full hover:bg-black/80 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Left Area: Dynamic Photo Slider (10-15 images carousel) */}
                <div className="lg:col-span-8 bg-zinc-950 flex flex-col justify-between p-4 relative h-[350px] sm:h-[450px] lg:h-[600px] border-b lg:border-b-0 lg:border-r border-white/5">
                  
                  {/* Image Holder */}
                  <div className="relative w-full h-full flex items-center justify-center group overflow-hidden">
                    <img
                      src={
                        selectedCar.images && selectedCar.images.length > lightboxImageIdx
                          ? selectedCar.images[lightboxImageIdx]
                          : selectedCar.image
                      }
                      alt={`${selectedCar.name} detail`}
                      className="max-w-full max-h-full object-contain rounded-lg"
                      referrerPolicy="no-referrer"
                    />

                    {/* Navigation Arrows */}
                    {(selectedCar.images && selectedCar.images.length > 1) && (
                      <>
                        <button
                          onClick={(e) => prevImage(e, selectedCar.images!.length)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-brand-red text-white p-2.5 rounded-full transition-colors border border-white/10 cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={(e) => nextImage(e, selectedCar.images!.length)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-brand-red text-white p-2.5 rounded-full transition-colors border border-white/10 cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Image Option Details & Actions Bar (Requirement: "add option under the cars images details") */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-brand-black/40 border border-white/10 rounded-lg p-3 gap-3 mt-3 text-xs shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse shrink-0"></span>
                      <div>
                        <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block leading-none">Photo Specification</span>
                        <span className="font-sans font-extrabold text-white uppercase tracking-wider text-xs">
                          {selectedCar.imageLabels && selectedCar.imageLabels[lightboxImageIdx]
                            ? selectedCar.imageLabels[lightboxImageIdx]
                            : lightboxImageIdx === 0
                            ? 'Primary Cover'
                            : `Showcase detail #${lightboxImageIdx + 1}`}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0 justify-end flex-wrap">
                      {/* High resolution Link */}
                      <a
                        href={
                          selectedCar.images && selectedCar.images.length > lightboxImageIdx
                            ? selectedCar.images[lightboxImageIdx]
                            : selectedCar.image
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/5 text-gray-300 hover:text-white px-2.5 py-1.5 rounded-md font-sans text-[10px] font-bold uppercase tracking-wider transition-all"
                        title="Open image in full-screen high-resolution view"
                      >
                        <ExternalLink className="w-3 h-3 text-brand-red" />
                        <span>High-Res</span>
                      </a>

                      {/* Download Link */}
                      <a
                        href={
                          selectedCar.images && selectedCar.images.length > lightboxImageIdx
                            ? selectedCar.images[lightboxImageIdx]
                            : selectedCar.image
                        }
                        download={`${selectedCar.name.replace(/\s+/g, '-')}-image-${lightboxImageIdx + 1}.jpg`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/5 text-gray-300 hover:text-white px-2.5 py-1.5 rounded-md font-sans text-[10px] font-bold uppercase tracking-wider transition-all"
                        title="Save photo to system storage"
                      >
                        <Download className="w-3 h-3 text-gray-400" />
                        <span>Download</span>
                      </a>

                      {/* Copy URL Link */}
                      <button
                        onClick={() => {
                          const currentUrl = selectedCar.images && selectedCar.images.length > lightboxImageIdx
                            ? selectedCar.images[lightboxImageIdx]
                            : selectedCar.image;
                          navigator.clipboard.writeText(currentUrl);
                          setCopiedLink(true);
                          setTimeout(() => setCopiedLink(false), 2000);
                        }}
                        className="flex items-center gap-1.5 bg-brand-red/10 hover:bg-brand-red/20 border border-brand-red/25 text-brand-red px-2.5 py-1.5 rounded-md font-sans text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer min-w-[90px] justify-center"
                        title="Copy direct share link to clipboard"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedLink ? 'Copied ✓' : 'Copy Link'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Thumbnail Selector list (supports up to 15 thumbnails perfectly!) */}
                  {(selectedCar.images && selectedCar.images.length > 1) && (
                    <div className="flex gap-2 mt-4 overflow-x-auto py-2 custom-scrollbar justify-start md:justify-center shrink-0">
                      {selectedCar.images.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          onClick={() => setLightboxImageIdx(idx)}
                          className={`w-14 h-10 rounded-md overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                            lightboxImageIdx === idx ? 'border-brand-red scale-105 shadow-md shadow-brand-red/25' : 'border-white/10 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt="thumbnail"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Area: Showcase Technical Details */}
                <div className="lg:col-span-4 p-8 flex flex-col justify-between overflow-y-auto max-h-[400px] lg:max-h-[600px]">
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start gap-3 mb-4">
                      <div>
                        <span className="font-mono text-[9px] uppercase font-bold text-brand-red tracking-widest bg-brand-red/10 border border-brand-red/20 px-2.5 py-0.5 rounded-full">
                          {selectedCar.type}
                        </span>
                        <h3 className="font-display text-2xl font-bold uppercase text-white mt-2">
                          {selectedCar.name}
                        </h3>
                      </div>
                      <span className="font-display text-xl font-extrabold text-brand-red shrink-0 whitespace-nowrap bg-brand-black/50 px-3 py-1 rounded-lg border border-white/5">
                        {selectedCar.price}
                      </span>
                    </div>

                    {/* Specs List */}
                    <div className="grid grid-cols-2 gap-3 my-6 font-sans text-xs">
                      <div className="bg-brand-black/50 p-3 rounded-lg border border-white/5">
                        <span className="text-gray-500 uppercase text-[9px] tracking-wide block">Reg. Year</span>
                        <span className="font-bold text-white text-sm">{selectedCar.year}</span>
                      </div>
                      <div className="bg-brand-black/50 p-3 rounded-lg border border-white/5">
                        <span className="text-gray-500 uppercase text-[9px] tracking-wide block">Fuel Class</span>
                        <span className="font-bold text-white text-sm uppercase">{selectedCar.fuel}</span>
                      </div>
                      <div className="bg-brand-black/50 p-3 rounded-lg border border-white/5">
                        <span className="text-gray-500 uppercase text-[9px] tracking-wide block">Distance Run</span>
                        <span className="font-bold text-white text-sm">{selectedCar.kms.toLocaleString()} KMs</span>
                      </div>
                      <div className="bg-brand-black/50 p-3 rounded-lg border border-white/5">
                        <span className="text-gray-500 uppercase text-[9px] tracking-wide block">Transmission</span>
                        <span className="font-bold text-white text-sm uppercase">{selectedCar.transmission}</span>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-white/5 my-6"></div>

                    {/* Vehicle Description */}
                    <div className="space-y-2">
                      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                        Showroom Remarks
                      </h4>
                      <p className="font-sans text-xs text-gray-400 leading-relaxed">
                        {selectedCar.desc || 'Certified pre-owned vehicle, rigorously tested for performance and safety. Full documentation ready for instant RC transfer.'}
                      </p>
                    </div>

                    {/* Inspection stamp */}
                    <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4 flex gap-3 mt-6 items-start">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider">
                          Urban Certified ✓
                        </h5>
                        <p className="font-sans text-[10px] text-gray-400 mt-0.5 leading-relaxed">
                          This vehicle has cleared our intensive checks and comes with transparent service validation.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* CTA Actions */}
                  <div className="pt-8 mt-6 border-t border-white/5 space-y-3">
                    {isAdmin && (
                      <button
                        onClick={() => {
                          const carToEdit = selectedCar;
                          setSelectedCar(null);
                          // Trigger edit mode after state closes
                          setTimeout(() => {
                            onEditCar(carToEdit);
                          }, 150);
                        }}
                        className="w-full bg-brand-charcoal hover:bg-brand-red text-white font-sans font-bold text-xs py-4 rounded-lg tracking-wider border border-white/10 transition-colors cursor-pointer uppercase flex items-center justify-center gap-2"
                      >
                        <Edit2 className="w-4 h-4 text-brand-red" />
                        <span>EDIT VEHICLE DETAILS</span>
                      </button>
                    )}

                    {selectedCar.sold ? (
                      <button
                        disabled
                        className="w-full bg-zinc-800 text-gray-500 font-sans font-bold text-xs py-4 rounded-lg tracking-wider border border-white/5 cursor-not-allowed uppercase"
                      >
                        SOLD OUT
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEnquire(selectedCar.name, selectedCar.type)}
                        className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-sans font-bold text-xs py-4 rounded-lg tracking-wider transition-colors cursor-pointer uppercase shadow-lg shadow-brand-red/20 glow-hover flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>BOOK PRIVATE VIEWING</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
