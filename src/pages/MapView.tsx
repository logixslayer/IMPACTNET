import { motion } from 'motion/react';
import { MapPin, Share2, HeartPulse, Utensils, Trees, Search, MoreVertical, ArrowLeft } from 'lucide-react';

export default function MapView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative h-full w-full overflow-hidden"
    >
      {/* Background Map */}
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover" 
          alt="Map"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD3XtGl65Pje1hS9PusdpRGOv_lKUi05AmmvHYbFiJ2kQYNjorOhrjgnq3Fjap0a7V6YkjIjAT9lgHhxcdd7paBsZMWu_z_sS8ZFRFWxAw2SpV-JuXRjj35oyhFHoTydf1VWbIxWpu-puQ508XQiM6Ae22npO8Z8qvH1GZWQYMlmb9Fol_RiKACLEjXqyWkwg02AF1q76iFhaXYyxaigr8590HZp3RtQPrnptXjLeCCf6YEqgoxcphL7w7XiQV2OPhXD6KO4hTvGHv"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-transparent to-surface/40 pointer-events-none"></div>
      </div>

      {/* Floating Filter Chips */}
      <div className="absolute top-4 left-0 w-full z-20 px-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 pb-2">
          <button className="flex-shrink-0 px-4 py-2 bg-primary text-white rounded-full text-sm font-semibold shadow-sm transition-transform active:scale-95">All</button>
          <button className="flex-shrink-0 px-4 py-2 bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 rounded-full text-sm font-medium shadow-sm">Food</button>
          <button className="flex-shrink-0 px-4 py-2 bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 rounded-full text-sm font-medium shadow-sm">Medical</button>
          <button className="flex-shrink-0 px-4 py-2 bg-error-container text-on-error-container rounded-full text-sm font-semibold shadow-sm">Critical Only</button>
        </div>
      </div>

      {/* Map Markers */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Critical Pin */}
        <div className="absolute top-1/3 left-1/4 pointer-events-auto flex flex-col items-center">
          <div className="w-10 h-10 bg-error rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            <MapPin size={20} className="text-white fill-current" />
          </div>
          <div className="w-1 h-2 bg-error"></div>
        </div>
        
        {/* High Urgency Pin */}
        <div className="absolute top-1/2 left-2/3 pointer-events-auto flex flex-col items-center scale-90">
          <div className="w-10 h-10 bg-secondary-container rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            <MapPin size={20} className="text-on-secondary-container fill-current" />
          </div>
          <div className="w-1 h-2 bg-secondary-container"></div>
        </div>

        {/* Cluster Bubble */}
        <div className="absolute top-2/3 left-1/2 pointer-events-auto">
          <div className="w-12 h-12 bg-emerald-600/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-lg border-4 border-emerald-100 shadow-xl">
            5
          </div>
        </div>
      </div>

      {/* Selected Issue Bottom Sheet */}
      <div className="absolute bottom-4 left-0 w-full z-40 px-4">
        <div className="bg-surface-container-lowest rounded-[24px] shadow-2xl flex flex-col overflow-hidden">
          <div className="w-full flex justify-center py-3">
            <div className="w-12 h-1.5 bg-outline-variant/30 rounded-full"></div>
          </div>
          <div className="px-6 pb-8 pt-2">
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-1">
                <h2 className="text-xl font-bold tracking-tight text-on-surface">Medical Supply Shortage</h2>
                <p className="text-on-surface-variant flex items-center gap-1 text-sm font-medium">
                  <MapPin size={14} />
                  Kibera West, District 4
                </p>
              </div>
              <Share2 size={20} className="text-on-surface-variant" />
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-error-container text-on-error-container text-[11px] font-bold rounded-full uppercase tracking-wider">Critical Priority</span>
              <span className="px-3 py-1 bg-tertiary-container/20 text-tertiary text-[11px] font-bold rounded-full uppercase tracking-wider">Active Response</span>
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
              Urgent need for antiseptic, clean bandages, and pediatric antibiotics. Last updated 14 minutes ago.
            </p>
            <button className="w-full py-4 cta-gradient text-white rounded-[14px] font-bold shadow-lg transition-all active:scale-[0.98]">
              View Full Details
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
