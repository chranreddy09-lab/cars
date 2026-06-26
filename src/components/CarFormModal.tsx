import React, { useState, useEffect, useRef } from 'react';
import { X, Plus, Trash2, Image as ImageIcon, HelpCircle, Upload, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Car } from '../types';

interface CarFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (carData: Omit<Car, 'id'> & { id?: string }) => void;
  editingCar: Car | null;
}

const DEFAULT_SAMPLE_IMAGES = [
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80'
];

export default function CarFormModal({ isOpen, onClose, onSave, editingCar }: CarFormModalProps) {
  const [name, setName] = useState('');
  const [year, setYear] = useState<number>(2022);
  const [type, setType] = useState<Car['type']>('Hatchback');
  const [fuel, setFuel] = useState<Car['fuel']>('Petrol');
  const [kms, setKms] = useState<number>(30000);
  const [transmission, setTransmission] = useState<Car['transmission']>('Manual');
  const [priceValue, setPriceValue] = useState<number>(5.5);
  const [desc, setDesc] = useState('');
  const [sold, setSold] = useState(false);
  
  // Array of image URLs (can hold 10-15 images)
  const [images, setImages] = useState<string[]>(['']);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (editingCar) {
      setName(editingCar.name);
      setYear(editingCar.year);
      setType(editingCar.type);
      setFuel(editingCar.fuel || 'Petrol');
      setKms(editingCar.kms);
      setTransmission(editingCar.transmission);
      setPriceValue(editingCar.priceValue || parseFloat(editingCar.price.replace(/[^\d.]/g, '')) || 0);
      setDesc(editingCar.desc || '');
      setSold(editingCar.sold || false);
      
      // Load current images array, or default to single item from 'image'
      if (editingCar.images && editingCar.images.length > 0) {
        setImages([...editingCar.images]);
      } else if (editingCar.image) {
        setImages([editingCar.image]);
      } else {
        setImages(['']);
      }
    } else {
      // Clear fields for add flow
      setName('');
      setYear(2022);
      setType('Hatchback');
      setFuel('Petrol');
      setKms(30000);
      setTransmission('Manual');
      setPriceValue(5.5);
      setDesc('');
      setSold(false);
      setImages(['']);
    }
    setUploadStatus('');
  }, [editingCar, isOpen]);

  const handleAddImageField = () => {
    if (images.length >= 15) return; // limit to 15 max
    setImages([...images, '']);
  };

  const handleRemoveImageField = (index: number) => {
    // Keep at least one image input field
    if (images.length <= 1) {
      setImages(['']);
      return;
    }
    const updatedImages = [...images];
    updatedImages.splice(index, 1);
    setImages(updatedImages);
  };

  const handleImageURLChange = (index: number, val: string) => {
    const updated = [...images];
    updated[index] = val;
    setImages(updated);
  };

  const handleApplyPreset = (index: number) => {
    const randomPreset = DEFAULT_SAMPLE_IMAGES[Math.floor(Math.random() * DEFAULT_SAMPLE_IMAGES.length)];
    const updated = [...images];
    updated[index] = randomPreset;
    setImages(updated);
  };

  // Drag and Drop files upload handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFiles = (files: FileList) => {
    const loadedUrls: string[] = [];
    const filesArray = Array.from(files);
    
    // Filter out non-images
    const imageFiles = filesArray.filter(f => f.type.startsWith('image/')).slice(0, 15 - (images[0] === '' ? 0 : images.length));
    
    if (imageFiles.length === 0) {
      setUploadStatus('Please drop image files only!');
      setTimeout(() => setUploadStatus(''), 3000);
      return;
    }

    setUploadStatus(`Loading ${imageFiles.length} images...`);
    let loadedCount = 0;

    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result && typeof event.target.result === 'string') {
          loadedUrls.push(event.target.result);
        }

        loadedCount++;
        if (loadedCount === imageFiles.length) {
          if (images.length === 1 && images[0] === '') {
            setImages(loadedUrls);
          } else {
            setImages(prev => [...prev, ...loadedUrls].slice(0, 15));
          }
          setUploadStatus(`Successfully added ${imageFiles.length} photos!`);
          setTimeout(() => setUploadStatus(''), 3000);
        }
      };
      reader.onerror = () => {
        setUploadStatus('Error reading files.');
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Clean images and labels array (remove empty fields, but fall back to a default premium Unsplash if empty)
    let cleanedImages: string[] = [];
    let cleanedLabels: string[] = [];
    
    const standardLabels = [
      'Primary Cover',
      'Exterior Front',
      'Interior Cabin',
      'Exterior Rear',
      'Engine Bay',
      'Boot Space',
      'Dashboard Console',
      'Side Profile',
      'Alloy Wheels',
      'Rear Seat Comfort',
      'Instrument Cluster',
      'Gear Shifter & Console',
      'Headlights & Grille',
      'Steering Wheel Controls',
      'Sunroof / Roof View'
    ];

    images.forEach((url, i) => {
      const trimmedUrl = url.trim();
      if (trimmedUrl) {
        cleanedImages.push(trimmedUrl);
        cleanedLabels.push(standardLabels[cleanedImages.length - 1] || `Showcase Detail #${cleanedImages.length}`);
      }
    });
    
    if (cleanedImages.length === 0) {
      // Pick a random beautiful placeholder
      cleanedImages = [DEFAULT_SAMPLE_IMAGES[Math.floor(Math.random() * DEFAULT_SAMPLE_IMAGES.length)]];
      cleanedLabels = ['Primary Cover'];
    }

    const primaryImage = cleanedImages[0];
    const formattedPrice = `₹${priceValue.toFixed(2).replace(/\.00$/, '')} Lakh`;

    onSave({
      name: name.trim(),
      year,
      type,
      fuel,
      kms,
      transmission,
      price: formattedPrice,
      priceValue,
      image: primaryImage,
      images: cleanedImages,
      imageLabels: cleanedLabels,
      desc: desc.trim(),
      sold,
    });

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="w-full max-w-2xl bg-brand-charcoal rounded-xl border border-white/10 shadow-2xl relative z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold uppercase tracking-wider text-white">
                {editingCar ? 'Edit Vehicle Details' : 'Add New Vehicle'}
              </h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Scrollable Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Car Name & Year */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-3 flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    Car Name & Series *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maruti Swift VXI"
                    className="bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    Year *
                  </label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(parseInt(e.target.value) || 2022)}
                    placeholder="2022"
                    min="2000"
                    max={new Date().getFullYear() + 2}
                    className="bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Specs Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    Fuel Type *
                  </label>
                  <select
                    value={fuel}
                    onChange={(e) => setFuel(e.target.value as Car['fuel'])}
                    className="bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors cursor-pointer appearance-none"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="CNG">CNG</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    KMs Driven *
                  </label>
                  <input
                    type="number"
                    value={kms}
                    onChange={(e) => setKms(parseInt(e.target.value) || 0)}
                    placeholder="e.g. 45000"
                    className="bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    Transmission *
                  </label>
                  <select
                    value={transmission}
                    onChange={(e) => setTransmission(e.target.value as Car['transmission'])}
                    className="bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors cursor-pointer appearance-none"
                  >
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </div>
              </div>

              {/* Price, Category & Sold status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    Price (₹ Lakh) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={priceValue}
                    onChange={(e) => setPriceValue(parseFloat(e.target.value) || 0)}
                    placeholder="e.g. 5.50"
                    className="bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    Category *
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as Car['type'])}
                    className="bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors cursor-pointer appearance-none"
                  >
                    <option value="Hatchback">Hatchback</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="MUV">MUV</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2 justify-end">
                  <label className="flex items-center gap-3 p-3.5 bg-brand-black rounded-lg border border-white/5 cursor-pointer hover:border-white/10 transition-colors">
                    <input
                      type="checkbox"
                      checked={sold}
                      onChange={(e) => setSold(e.target.checked)}
                      className="w-4 h-4 rounded border-white/10 text-brand-red focus:ring-brand-red bg-brand-charcoal accent-brand-red"
                    />
                    <span className="font-sans text-xs uppercase font-bold text-gray-300 tracking-wider">
                      Mark as Sold
                    </span>
                  </label>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2">
                <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  Description / Additional Notes
                </label>
                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={3}
                  placeholder="Single owner, comprehensive bumper-to-bumper inspection, premium accessories..."
                  className="bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 rounded-lg font-sans transition-colors resize-none"
                ></textarea>
              </div>

              {/* Multiple Images Upload Form Container (Core Feature) */}
              <div className="border border-white/5 rounded-xl p-5 bg-brand-black/40 space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div>
                    <h4 className="font-display text-base font-bold text-white uppercase tracking-wider">
                      Vehicle Images ({images.length} / 15)
                    </h4>
                    <p className="text-[10px] text-gray-500 font-sans mt-0.5 uppercase tracking-wide">
                      Add up to 15 images. The first image will be the primary card cover.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddImageField}
                    disabled={images.length >= 15}
                    className="flex items-center gap-1 bg-brand-red hover:bg-brand-red-hover disabled:bg-zinc-800 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-sans text-xs font-bold px-3 py-2 rounded-lg transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>ADD URL FIELD</span>
                  </button>
                </div>

                {/* Drag and Drop Zone */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 ${
                    isDragging
                      ? 'border-brand-red bg-brand-red/10 text-white scale-[1.01]'
                      : 'border-white/10 hover:border-white/25 bg-brand-black/20 text-gray-400 hover:text-white'
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    multiple
                    accept="image/*"
                    className="hidden"
                  />
                  <Upload className={`w-8 h-8 mx-auto mb-2 transition-transform duration-300 ${isDragging ? 'scale-110 text-brand-red' : 'text-gray-500 group-hover:text-white'}`} />
                  <p className="font-sans text-xs font-bold uppercase tracking-wider">
                    Drag & Drop Car Photos Here
                  </p>
                  <p className="font-sans text-[10px] text-gray-500 mt-1 uppercase">
                    or click to browse local files (converts to persistent local cache)
                  </p>
                  
                  {uploadStatus && (
                    <div className="mt-3 px-3 py-1 bg-brand-red/20 text-brand-red font-sans text-[10px] uppercase font-extrabold tracking-widest rounded-full inline-block">
                      {uploadStatus}
                    </div>
                  )}
                </div>

                {/* List of Image URLs and Descriptions */}
                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                  {images.map((imgUrl, idx) => (
                    <div key={idx} className="flex gap-4 items-start bg-brand-charcoal/50 p-4 rounded-lg border border-white/5 relative group">
                      {/* Image Thumbnail Preview */}
                      <div className="w-16 h-16 bg-brand-black rounded-lg overflow-hidden border border-white/5 shrink-0 flex items-center justify-center text-gray-600 relative">
                        {imgUrl.trim() ? (
                          <img
                            src={imgUrl}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-gray-600" />
                        )}
                        <span className="absolute bottom-1 right-1 bg-black/75 px-1.5 py-0.5 rounded text-[8px] font-mono text-gray-400">
                          #{idx + 1}
                        </span>
                      </div>

                      {/* Details & URL Inputs */}
                      <div className="flex-grow flex flex-col gap-2">
                        {/* URL row */}
                        <div className="flex gap-2">
                          <div className="flex-grow">
                            <span className="font-sans text-[9px] uppercase font-bold text-gray-500 tracking-wider block mb-1">
                              {idx === 0 ? 'Primary Cover Image *' : `Showcase Image #${idx + 1}`}
                            </span>
                            <input
                              type="text"
                              value={imgUrl}
                              onChange={(e) => handleImageURLChange(idx, e.target.value)}
                              placeholder="https://images.unsplash.com/... or base64 data"
                              className="w-full bg-brand-black text-white text-xs border border-white/5 focus:border-brand-red/50 focus:outline-none p-2 rounded-md font-sans transition-colors"
                            />
                          </div>
                          
                          <div className="flex gap-1 items-end">
                            {/* Suggest random photo helper button */}
                            <button
                              type="button"
                              onClick={() => handleApplyPreset(idx)}
                              title="Auto fill random vehicle image"
                              className="bg-brand-charcoal hover:bg-white/5 text-gray-400 hover:text-white p-2.5 rounded-md border border-white/5 transition-colors cursor-pointer h-[32px] flex items-center justify-center"
                            >
                              <HelpCircle className="w-4 h-4" />
                            </button>

                            {/* Delete Field button */}
                            <button
                              type="button"
                              onClick={() => handleRemoveImageField(idx)}
                              className="bg-brand-red/10 hover:bg-brand-red text-brand-red hover:text-white p-2.5 rounded-md transition-all cursor-pointer h-[32px] flex items-center justify-center"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </form>

            {/* Sticky Actions Footer */}
            <div className="p-6 border-t border-white/5 flex gap-4 bg-brand-charcoal rounded-b-xl">
              <button
                type="button"
                onClick={handleSubmit}
                className="flex-grow bg-brand-red hover:bg-brand-red-hover text-white font-sans font-bold text-sm py-4 rounded-lg tracking-wider transition-colors cursor-pointer uppercase glow-hover"
              >
                {editingCar ? 'SAVE CHANGES' : 'CREATE VEHICLE'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="bg-brand-black hover:bg-brand-black/50 text-gray-400 hover:text-white border border-white/5 hover:border-white/10 font-sans font-bold text-xs py-4 px-6 rounded-lg tracking-wider transition-all cursor-pointer uppercase"
              >
                CANCEL
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
