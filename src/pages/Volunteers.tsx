import { motion } from 'motion/react';
import { Search, MapPin, MessageSquare, Navigation } from 'lucide-react';

export default function Volunteers() {
  const volunteers = [
    { name: 'Amara Rodriguez', role: 'Medical Specialist', location: 'Downtown Hub • 0.8 mi', initial: 'AR', status: 'Available Now', color: 'emerald' },
    { name: 'James Park', role: 'Logistics Coordinator', location: 'East Sector • 2.4 mi', initial: 'JP', status: 'Away', color: 'blue' },
    { name: 'Kaitlyn Lowe', role: 'Primary Educator', location: 'Central Park • 1.1 mi', initial: 'KL', status: 'Available Now', color: 'amber' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 space-y-6 pt-4"
    >
      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search size={20} className="text-outline" />
        </div>
        <input 
          className="w-full h-12 pl-12 pr-4 bg-surface-container-low border-none rounded-[14px] focus:ring-2 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all text-on-surface-variant placeholder:text-outline" 
          placeholder="Search volunteers..." 
          type="text" 
        />
      </div>

      {/* Filter Chips */}
      <div className="flex overflow-x-auto gap-2 no-scrollbar -mx-4 px-4 pb-2">
        <button className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold whitespace-nowrap shadow-sm">All Skills</button>
        <button className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium whitespace-nowrap">Medical</button>
        <button className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium whitespace-nowrap">Teaching</button>
        <button className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium whitespace-nowrap">Logistics</button>
      </div>

      {/* Volunteer List */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-bold uppercase tracking-widest text-outline">Active Volunteers</h2>
          <span className="text-xs font-medium text-primary cursor-pointer hover:underline">Sort by distance</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {volunteers.map((v, i) => (
            <div key={i} className="bg-surface-container-lowest p-5 rounded-[20px] flex flex-col gap-4 shadow-sm hover:shadow-md transition-all border border-outline-variant/5">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-${v.color}-100 flex items-center justify-center flex-shrink-0 text-${v.color}-800 font-black text-xl shadow-inner`}>
                  {v.initial}
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-start">
                    <div className="truncate">
                      <h3 className="font-black text-on-surface leading-tight truncate">{v.name}</h3>
                      <p className="text-xs text-on-surface-variant font-bold mt-0.5">{v.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-outline">
                    <MapPin size={14} className="text-primary" />
                    <span className="text-xs font-bold">{v.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/5">
                <div className={`${v.status === 'Available Now' ? 'bg-emerald-100/50 text-primary' : 'bg-surface-container text-outline'} px-3 py-1 rounded-full flex items-center gap-1.5`}>
                  {v.status === 'Available Now' && <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>}
                  <span className="text-[10px] font-black uppercase tracking-wider">{v.status}</span>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 border border-outline-variant/30 flex items-center justify-center rounded-xl text-primary hover:bg-primary/5 transition-colors">
                    <MessageSquare size={18} />
                  </button>
                  <button className="px-6 h-10 bg-primary-container text-white text-xs font-black rounded-xl shadow-sm hover:brightness-110 active:scale-95 transition-all">
                    Assign
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hint */}
      <div className="bg-surface-container-high rounded-[20px] p-6 text-center border-dashed border-2 border-outline-variant/50">
        <p className="text-sm font-medium text-on-surface-variant">Tap a profile to view coordination details</p>
      </div>

      {/* FAB Location */}
      <div className="fixed bottom-24 right-4 z-40">
        <button className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-primary active:scale-90 transition-transform">
          <Navigation size={28} />
        </button>
      </div>
    </motion.div>
  );
}
