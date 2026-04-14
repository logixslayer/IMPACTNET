import { motion } from 'motion/react';
import { Utensils, Droplets, School, HeartPulse, Leaf, AlertTriangle } from 'lucide-react';

export default function Survey() {
  const categories = [
    { label: 'Food', icon: Utensils, selected: false },
    { label: 'Water', icon: Droplets, selected: false },
    { label: 'Education', icon: School, selected: false },
    { label: 'Medical', icon: HeartPulse, selected: true },
    { label: 'Environment', icon: Leaf, selected: false },
    { label: 'Disaster', icon: AlertTriangle, selected: false },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="px-6 pb-32 pt-6"
    >
      {/* Progress Section */}
      <section className="mb-8">
        <div className="flex justify-between items-end mb-3">
          <span className="text-on-surface-variant font-medium text-[13px] tracking-wide uppercase">Step 2 of 3</span>
          <span className="text-primary font-bold text-[13px]">66% Complete</span>
        </div>
        <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
          <div className="h-full bg-primary-container w-2/3 transition-all duration-500"></div>
        </div>
      </section>

      {/* Issue Category Selection */}
      <section className="mb-10">
        <h1 className="text-2xl font-bold tracking-tight text-on-surface mb-6">What is the primary issue?</h1>
        <div className="grid grid-cols-2 gap-4">
          {categories.map((cat, i) => (
            <button 
              key={i}
              className={`flex flex-col items-center justify-center p-6 rounded-[16px] transition-all ${
                cat.selected 
                  ? 'bg-surface-container-lowest border-2 border-primary-container ring-4 ring-primary-container/10' 
                  : 'bg-surface-container-lowest border border-transparent hover:bg-surface-container-low'
              }`}
            >
              <cat.icon size={32} className={cat.selected ? 'text-primary' : 'text-on-surface-variant'} />
              <span className={`text-sm mt-2 ${cat.selected ? 'font-bold text-primary' : 'font-semibold text-on-surface-variant'}`}>
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Details Textarea */}
      <section className="mb-10">
        <label className="block text-sm font-bold text-on-surface mb-3 tracking-tight">Describe the situation</label>
        <textarea 
          className="w-full rounded-[14px] bg-surface-container-low border-0 focus:ring-2 focus:ring-primary-container/40 p-4 text-on-surface placeholder:text-slate-400 transition-all resize-none" 
          placeholder="Provide key details about the medical needs..." 
          rows={4}
        />
      </section>

      {/* People Affected Slider */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <label className="text-sm font-bold text-on-surface tracking-tight">People affected</label>
          <span className="bg-primary-container/10 text-primary px-3 py-1 rounded-full text-xs font-bold">~ 250 individuals</span>
        </div>
        <input 
          className="w-full h-1.5 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary" 
          max="1000" 
          min="0" 
          type="range" 
          defaultValue="250"
        />
        <div className="flex justify-between mt-2 px-1">
          <span className="text-[10px] text-on-surface-variant font-medium">0</span>
          <span className="text-[10px] text-on-surface-variant font-medium">500+</span>
          <span className="text-[10px] text-on-surface-variant font-medium">1000+</span>
        </div>
      </section>

      {/* Urgency Selector */}
      <section className="mb-12">
        <label className="block text-sm font-bold text-on-surface mb-4 tracking-tight">Urgency Level</label>
        <div className="flex gap-2">
          <button className="flex-1 py-3 px-2 rounded-full text-xs font-bold border border-emerald-600/20 bg-emerald-50 text-emerald-700">Low</button>
          <button className="flex-1 py-3 px-2 rounded-full text-xs font-bold bg-secondary-container/10 text-secondary border border-secondary/10">Medium</button>
          <button className="flex-1 py-3 px-2 rounded-full text-xs font-bold bg-error text-white shadow-lg shadow-error/20">Critical</button>
        </div>
      </section>

      {/* Sticky Footer Navigation */}
      <div className="fixed bottom-20 left-0 right-0 bg-surface/80 backdrop-blur-xl p-6 flex gap-4 max-w-[390px] mx-auto border-t border-outline-variant/10">
        <button className="flex-1 py-4 px-6 rounded-[14px] text-primary font-bold border border-primary/20 hover:bg-primary/5 transition-all">
          Back
        </button>
        <button className="flex-[2] py-4 px-6 rounded-[14px] cta-gradient text-white font-bold shadow-lg shadow-primary/20 transition-all">
          Next
        </button>
      </div>
    </motion.div>
  );
}
