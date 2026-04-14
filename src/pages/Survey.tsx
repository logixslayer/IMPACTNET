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
      className="px-6 pb-32 md:pb-12 pt-6 max-w-4xl mx-auto"
    >
      {/* Progress Section */}
      <section className="mb-12">
        <div className="flex justify-between items-end mb-4">
          <span className="text-on-surface-variant font-black text-[13px] tracking-widest uppercase">Step 2 of 3</span>
          <span className="text-primary font-black text-[13px] tracking-widest">66% COMPLETE</span>
        </div>
        <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden shadow-inner">
          <div className="h-full bg-primary-container w-2/3 transition-all duration-700 ease-out"></div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-10">
          {/* Issue Category Selection */}
          <section>
            <h1 className="text-3xl font-black tracking-tight text-on-surface mb-8 leading-tight">What is the primary issue?</h1>
            <div className="grid grid-cols-2 gap-4">
              {categories.map((cat, i) => (
                <button 
                  key={i}
                  className={`flex flex-col items-center justify-center p-8 rounded-[24px] transition-all duration-300 group ${
                    cat.selected 
                      ? 'bg-surface-container-lowest border-2 border-primary-container ring-8 ring-primary-container/5 shadow-lg' 
                      : 'bg-surface-container-lowest border border-outline-variant/10 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <cat.icon size={40} className={`transition-transform group-hover:scale-110 ${cat.selected ? 'text-primary' : 'text-on-surface-variant'}`} />
                  <span className={`text-sm mt-4 tracking-tight ${cat.selected ? 'font-black text-primary' : 'font-bold text-on-surface-variant'}`}>
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Details Textarea */}
          <section>
            <label className="block text-sm font-black text-on-surface mb-4 tracking-widest uppercase">Describe the situation</label>
            <textarea 
              className="w-full rounded-[20px] bg-surface-container-low border-2 border-transparent focus:border-primary-container/30 focus:bg-white focus:ring-8 focus:ring-primary-container/5 p-6 text-on-surface placeholder:text-slate-400 transition-all resize-none shadow-sm" 
              placeholder="Provide key details about the medical needs, specific supplies required, and current environment..." 
              rows={6}
            />
          </section>
        </div>

        <div className="space-y-10">
          {/* People Affected Slider */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <label className="text-sm font-black text-on-surface tracking-widest uppercase">People affected</label>
              <span className="bg-primary-container/10 text-primary px-4 py-1.5 rounded-full text-xs font-black tracking-widest">~ 250 INDIVIDUALS</span>
            </div>
            <div className="bg-surface-container-low p-8 rounded-[24px] shadow-sm">
              <input 
                className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary" 
                max="1000" 
                min="0" 
                type="range" 
                defaultValue="250"
              />
              <div className="flex justify-between mt-4 px-1">
                <span className="text-[11px] text-on-surface-variant font-black tracking-widest">0</span>
                <span className="text-[11px] text-on-surface-variant font-black tracking-widest">500+</span>
                <span className="text-[11px] text-on-surface-variant font-black tracking-widest">1000+</span>
              </div>
            </div>
          </section>

          {/* Urgency Selector */}
          <section>
            <label className="block text-sm font-black text-on-surface mb-6 tracking-widest uppercase">Urgency Level</label>
            <div className="flex gap-3">
              <button className="flex-1 py-4 px-2 rounded-2xl text-xs font-black tracking-widest uppercase border-2 border-emerald-600/10 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors">Low</button>
              <button className="flex-1 py-4 px-2 rounded-2xl text-xs font-black tracking-widest uppercase bg-secondary-container/10 text-secondary border-2 border-secondary/5 hover:bg-secondary-container/20 transition-colors">Medium</button>
              <button className="flex-1 py-4 px-2 rounded-2xl text-xs font-black tracking-widest uppercase bg-error text-white shadow-xl shadow-error/20 hover:brightness-110 transition-all">Critical</button>
            </div>
          </section>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-4 pt-10">
            <button className="flex-1 py-5 px-8 rounded-2xl text-primary font-black tracking-widest uppercase border-2 border-primary/10 hover:bg-primary/5 transition-all">
              Back
            </button>
            <button className="flex-[2] py-5 px-8 rounded-2xl cta-gradient text-white font-black tracking-widest uppercase shadow-xl shadow-primary/20 hover:brightness-110 transition-all">
              Submit Report
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Footer Navigation */}
      <div className="md:hidden fixed bottom-20 left-0 right-0 bg-surface/80 backdrop-blur-xl p-6 flex gap-4 border-t border-outline-variant/10 z-50">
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
