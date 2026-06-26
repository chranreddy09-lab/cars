import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Services from './components/Services';
import CarShowcase from './components/CarShowcase';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLoginModal from './components/AdminLoginModal';
import CarFormModal from './components/CarFormModal';
import { Car } from './types';
import { CARS } from './data';
import { CheckCircle2, AlertTriangle, X, ShieldAlert, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export default function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isCarFormOpen, setIsCarFormOpen] = useState<boolean>(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Initialize data on mount
  useEffect(() => {
    // 1. Cars list persistence
    const savedCars = localStorage.getItem('urban_machines_cars');
    if (savedCars) {
      try {
        setCars(JSON.parse(savedCars));
      } catch (e) {
        setCars([...CARS]);
      }
    } else {
      setCars([...CARS]);
      localStorage.setItem('urban_machines_cars', JSON.stringify(CARS));
    }

    // 2. Admin login status persistence
    const adminStatus = localStorage.getItem('urban_machines_admin') === 'true';
    setIsAdmin(adminStatus);
  }, []);

  const triggerToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    const newToast: Toast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);

    // Auto clear after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    localStorage.setItem('urban_machines_admin', 'true');
    triggerToast('Administrator verification completed successfully ✓', 'success');
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.setItem('urban_machines_admin', 'false');
    triggerToast('Administrator signed out securely', 'info');
  };

  const handleSaveCar = (carData: Omit<Car, 'id'> & { id?: string }) => {
    let updatedCarsList: Car[] = [];

    if (carData.id) {
      // Edit mode
      updatedCarsList = cars.map((c) => {
        if (c.id === carData.id) {
          return { ...c, ...carData } as Car;
        }
        return c;
      });
      triggerToast(`${carData.name} updated successfully ✓`, 'success');
    } else {
      // Add mode
      const newId = carData.name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now();
      const newCar: Car = {
        ...carData,
        id: newId,
      } as Car;
      updatedCarsList = [newCar, ...cars];
      triggerToast(`${carData.name} listed successfully ✓`, 'success');

      // Scroll to showcase so the user can see their added item
      setTimeout(() => {
        document.getElementById('our-cars')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }

    setCars(updatedCarsList);
    localStorage.setItem('urban_machines_cars', JSON.stringify(updatedCarsList));
    setEditingCar(null);
  };

  const handleRemoveCar = (carId: string) => {
    const car = cars.find((c) => c.id === carId);
    if (!car) return;

    const updatedList = cars.filter((c) => c.id !== carId);
    setCars(updatedList);
    localStorage.setItem('urban_machines_cars', JSON.stringify(updatedList));
    triggerToast(`${car.name} removed successfully`, 'info');
  };

  const handleToggleSold = (carId: string) => {
    const updatedList = cars.map((c) => {
      if (c.id === carId) {
        const nextSold = !c.sold;
        triggerToast(`${c.name} is now marked as ${nextSold ? 'SOLD' : 'AVAILABLE'}`, 'success');
        return { ...c, sold: nextSold };
      }
      return c;
    });
    setCars(updatedList);
    localStorage.setItem('urban_machines_cars', JSON.stringify(updatedList));
  };

  const handleEditCarTrigger = (car: Car) => {
    setEditingCar(car);
    setIsCarFormOpen(true);
  };

  const handleAddCarTrigger = () => {
    setEditingCar(null);
    setIsCarFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-brand-black text-white selection:bg-brand-red selection:text-white font-sans antialiased">
      {/* Sticky Navigation */}
      <Navbar
        isAdmin={isAdmin}
        onAdminClick={() => setIsLoginModalOpen(true)}
        onAdminLogout={handleAdminLogout}
      />

      {/* Admin Dashboard Active Strip */}
      {isAdmin && (
        <div className="fixed bottom-6 left-6 z-40 bg-zinc-900/95 backdrop-blur-md border border-emerald-500/30 text-white px-5 py-4 rounded-xl flex items-center gap-4 shadow-2xl shadow-black/80 max-w-sm">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shrink-0"></div>
          <div className="flex-grow">
            <h5 className="font-sans text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
              Showroom Control Panel
            </h5>
            <p className="font-sans text-xs text-gray-400 mt-0.5 font-medium leading-none">
              Admin active: Edit mode unlocked
            </p>
          </div>
          <div className="flex gap-2 shrink-0 border-l border-white/10 pl-3">
            <button
              onClick={handleAddCarTrigger}
              className="bg-brand-red hover:bg-brand-red-hover text-white text-[10px] uppercase font-bold py-1.5 px-3 rounded-lg transition-colors cursor-pointer"
            >
              Add Car
            </button>
            <button
              onClick={handleAdminLogout}
              title="Secure Logout"
              className="bg-zinc-800 hover:bg-zinc-750 text-gray-400 hover:text-white p-1.5 rounded-lg border border-white/5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Sections */}
      <main>
        {/* Full-width premium introductory showcase */}
        <Hero />

        {/* Live statistic counters and trust badges */}
        <StatsBar />

        {/* Certified vehicle showcase list with filters */}
        <CarShowcase
          isAdmin={isAdmin}
          cars={cars}
          onEditCar={handleEditCarTrigger}
          onRemoveCar={handleRemoveCar}
          onToggleSold={handleToggleSold}
          onAddCarClick={handleAddCarTrigger}
        />

        {/* Comprehensive client dealership support services */}
        <Services />

        {/* Real Hyderabad local context customer endorsements */}
        <Testimonials />

        {/* Actionable interactive contact and dynamic message capture */}
        <Contact />
      </main>

      {/* Structured footer with maps and social links */}
      <Footer />

      {/* ==================== MODALS ==================== */}
      
      {/* Admin Verification Security Modal */}
      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Car Form Modal (Add & Edit vehicle with 10-15 images support) */}
      <CarFormModal
        isOpen={isCarFormOpen}
        onClose={() => setIsCarFormOpen(false)}
        onSave={handleSaveCar}
        editingCar={editingCar}
      />

      {/* ==================== TOAST NOTIFICATIONS ==================== */}
      <div className="fixed top-24 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full">
        <AnimatePresence>
          {toasts.map((toast) => {
            const isSuccess = toast.type === 'success';
            const isInfo = toast.type === 'info';
            
            let icon = <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />;
            let borderColor = 'border-emerald-500/20';
            if (toast.type === 'error') {
              icon = <AlertTriangle className="w-5 h-5 text-brand-red shrink-0" />;
              borderColor = 'border-brand-red/20';
            } else if (isInfo) {
              icon = <ShieldAlert className="w-5 h-5 text-blue-400 shrink-0" />;
              borderColor = 'border-blue-500/20';
            }

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                className={`flex items-start gap-3 p-4 bg-zinc-900/95 backdrop-blur-md rounded-xl border ${borderColor} text-white shadow-2xl pointer-events-auto w-full`}
              >
                {icon}
                <div className="flex-grow">
                  <p className="font-sans text-xs font-bold uppercase tracking-wider leading-relaxed">
                    {toast.message}
                  </p>
                </div>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-gray-500 hover:text-white transition-colors cursor-pointer shrink-0 mt-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
