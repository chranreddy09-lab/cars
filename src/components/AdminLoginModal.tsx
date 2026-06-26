import React, { useState } from 'react';
import { X, Lock, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess }: AdminLoginModalProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (password === '9618126767') {
      onLoginSuccess();
      setPassword('');
      onClose();
    } else {
      setIsShaking(true);
      setErrorMsg('Incorrect credentials. Try again.');
      setPassword('');
      setTimeout(() => setIsShaking(false), 400);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className={`w-full max-w-md bg-brand-charcoal rounded-xl border border-white/10 p-8 shadow-2xl relative z-10 ${
              isShaking ? 'animate-bounce' : ''
            }`}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title */}
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center border border-brand-red/20 mx-auto mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wider">
                Admin Control
              </h3>
              <p className="font-sans text-xs text-gray-500 mt-1 uppercase tracking-widest">
                Restricted Showroom Access
              </p>
            </div>

            {/* Error message */}
            {errorMsg && (
              <div className="bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs p-3 rounded-lg font-sans font-medium text-center mb-4">
                {errorMsg}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  Access Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full bg-brand-black text-white text-sm border border-white/5 focus:border-brand-red/50 focus:outline-none p-3.5 pr-12 rounded-lg font-sans transition-colors"
                    required
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-sans font-bold text-xs py-3.5 rounded-lg tracking-wider transition-colors cursor-pointer uppercase glow-hover"
                >
                  VERIFY ACCESS
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full bg-transparent hover:bg-white/5 text-gray-400 hover:text-white border border-white/5 hover:border-white/10 font-sans font-bold text-xs py-3 rounded-lg tracking-wider transition-all cursor-pointer"
                >
                  CANCEL
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
