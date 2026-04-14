import { motion } from 'motion/react';
import { MapPin, Share2, HeartPulse, Utensils, Trees, Search, MoreVertical, ArrowLeft } from 'lucide-react';

export default function MapView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative h-[calc(100vh-64px)] md:h-[calc(100vh-80px)] w-full overflow-hidden"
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
        <div className="flex gap-2 pb-2 max-w-5xl mx-auto">
          <button className="flex-shrink-0 px-6 py-2.5 bg-primary text-white rounded-full text-sm font-black shadow-lg transition-transform active:scale-95">All Issues</button>
          <button className="flex-shrink-0 px-6 py-2.5 bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 rounded-full text-sm font-bold shadow-md hover:bg-white transition-colors">Food & Water</button>
          <button className="flex-shrink-0 px-6 py-2.5 bg-surface-container-lowest text-on-surface-variant border border-outline-variant/20 rounded-full text-sm font-bold shadow-md hover:bg-white transition-colors">Medical Relief</button>
          <button className="flex-shrink-0 px-6 py-2.5 bg-error-container text-on-error-container rounded-full text-sm font-black shadow-lg hover:brightness-110 transition-all">Critical Only</button>
        </div>
      </div>

      {/* Map Markers */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Critical Pin */}
        <div className="absolute top-1/3 left-1/4 pointer-events-auto flex flex-col items-center group cursor-pointer">
          <div className="w-12 h-12 bg-error rounded-full flex items-center justify-center shadow-2xl border-4 border-white group-hover:scale-110 transition-transform">
            <MapPin size={24} className="text-white fill-current" />
          </div>
          <div className="w-1.5 h-3 bg-error shadow-lg"></div>
        </div>
        
        {/* High Urgency Pin */}
        <div className="absolute top-1/2 left-2/3 pointer-events-auto flex flex-col items-center scale-90 group cursor-pointer">
          <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center shadow-2xl border-4 border-white group-hover:scale-110 transition-transform">
            <MapPin size={24} className="text-on-secondary-container fill-current" />
          </div>
          <div className="w-1.5 h-3 bg-secondary-container shadow-lg"></div>
        </div>

        {/* Cluster Bubble */}
        <div className="absolute top-2/3 left-1/2 pointer-events-auto cursor-pointer group">
          <div className="w-14 h-14 bg-emerald-600/90 backdrop-blur-md rounded-full flex items-center justify-center text-white font-black text-xl border-4 border-emerald-100 shadow-2xl group-hover:scale-110 transition-transform">
            5
          </div>
        </div>
      </div>

      {/* Selected Issue Bottom Sheet / Side Panel */}
      <div className="absolute bottom-4 md:bottom-auto md:top-20 md:right-6 left-0 md:left-auto w-full md:w-[400px] z-40 px-4 md:px-0">
        <div className="bg-surface-container-lowest rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden border border-outline-variant/10">
          <div className="w-full flex justify-center py-3 md:hidden">
            <div className="w-12 h-1.5 bg-outline-variant/30 rounded-full"></div>
          </div>
          <div className="px-8 pb-10 pt-6">
            <div className="flex justify-between items-start mb-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-black tracking-tight text-on-surface leading-tight">Medical Supply Shortage</h2>
                <p className="text-on-surface-variant flex items-center gap-2 text-sm font-bold">
                  <MapPin size={16} className="text-primary" />
                  Kibera West, District 4
                </p>
              </div>
              <button className="p-3 bg-surface-container-low rounded-2xl text-on-surface-variant hover:text-primary transition-colors">
                <Share2 size={22} />
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-4 py-1.5 bg-error-container text-on-error-container text-[11px] font-black rounded-full uppercase tracking-widest shadow-sm">Critical Priority</span>
              <span className="px-4 py-1.5 bg-tertiary-container/20 text-tertiary text-[11px] font-black rounded-full uppercase tracking-widest shadow-sm">Active Response</span>
            </div>

            <div className="bg-surface-container-low p-5 rounded-2xl mb-8">
              <p className="text-on-surface-variant text-sm font-bold leading-relaxed">
                Urgent need for antiseptic, clean bandages, and pediatric antibiotics. Last updated 14 minutes ago by Field Lead Sarah.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="bg-surface-container-low p-4 rounded-2xl text-center">
                <p className="text-[10px] font-black text-outline uppercase tracking-widest mb-1">Impact</p>
                <p className="text-lg font-black text-on-surface">250+</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-2xl text-center">
                <p className="text-[10px] font-black text-outline uppercase tracking-widest mb-1">Volunteers</p>
                <p className="text-lg font-black text-on-surface">12 Active</p>
              </div>
            </div>

            <button className="w-full py-5 cta-gradient text-white rounded-2xl font-black shadow-xl shadow-primary/20 transition-all active:scale-[0.98] hover:brightness-110">
              View Full Details & Coordinate
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
