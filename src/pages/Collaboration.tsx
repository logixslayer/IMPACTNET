import { motion } from 'motion/react';
import { Network, ChevronRight, TrendingUp, Plus } from 'lucide-react';

export default function Collaboration() {
  const partners = [
    { name: 'EcoShield Global', tags: ['Climate', 'Relief'], logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCttxnfGKbt2USsw-U-TXHqmzyQgy1IXSKyTsCgTUDW_XjciN-mNrqryKMqcbwN7muag9LIllF-fWGKArNwGa5kpGjMBCNyK3HSmXtuKbI4eXuvu-VqmzHugXwwbom_4RHQKcHK3pqZEiROXNNh5_s9V8-NspC0PzSLTkQWTVzHOgS7ErcoYxAYdarq14RlRoSd0XOs7xWSaSti5hGd6B7h4PUbZTyIbEiFQpyiDuhCUcLkqbGE5MFVJzGCVrzBtTT5iu19dUk7QTrv' },
    { name: 'HealthPath Intl.', tags: ['Medical', 'Logistics'], logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZDzBt6jjtsYx7Cmapvp1yE4Zkl0SirfvzmbuWiT07t7KegIae_tBqrgR8lkac5AqYojonA9ui-Y4wc0RXlxf9602ONu1lqVfnf9MvBSMTNL3SI7xrVt-GkeI9zhAcPlINiX7PY-RQpV6kJbkQDAzb3sCvU8XI8z6vn5L_IOkAstqrZRdoQI8djMFxCkVglKuhehwY_Ug104FqlsCAt3LvmSBazEz9WSpKSJVxHChqii-mClLt4Ji2OSwyNHkPc1bw3hbcHm4rIjMX' },
  ];

  const cases = [
    { title: 'Water Supply Infrastructure Repair - Block B', status: 'Urgent', from: 'You', to: 'EcoShield', time: 'Forwarded 2h ago', action: 'Awaiting Review' },
    { title: 'Medical Supplies Last Mile Delivery', status: 'In Progress', from: 'You', to: 'HealthPath', time: 'Forwarded yesterday', action: 'Tracking Live' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24 md:pb-12"
    >
      <section className="p-4 md:p-6">
        <div className="relative overflow-hidden rounded-[32px] h-56 md:h-64 cta-gradient flex flex-col justify-end p-8 md:p-12 group shadow-2xl shadow-primary/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-container/20 rounded-full -ml-20 -mb-20 blur-2xl"></div>
          <div className="z-10 max-w-2xl">
            <h2 className="text-white text-3xl md:text-5xl font-black tracking-tighter leading-none mb-4">Multi-NGO Collaboration</h2>
            <p className="text-white/90 text-sm md:text-lg font-bold tracking-tight">Strengthening global impact through synchronized field operations and real-time resource sharing.</p>
          </div>
          <div className="absolute top-8 right-8 opacity-20 scale-[2] md:scale-[3] transition-transform group-hover:rotate-12 duration-700">
            <Network size={64} className="text-white" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-4 md:px-6 mt-6">
        {/* Partner NGOs Column */}
        <section className="lg:col-span-5 space-y-6">
          <div className="flex justify-between items-baseline mb-2 px-2">
            <h3 className="text-on-surface font-black text-xl tracking-tight uppercase">Partner NGOs</h3>
            <span className="text-primary text-[11px] font-black uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full">ACTIVE (12)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {partners.map((p, i) => (
              <div key={i} className="flex items-center gap-5 bg-surface-container-lowest p-5 rounded-[24px] shadow-sm border border-outline-variant/5 hover:shadow-xl hover:translate-y-[-2px] transition-all group cursor-pointer">
                <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 bg-surface-container-low shadow-inner border border-outline-variant/10">
                  <img src={p.logo} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-on-surface font-black text-base tracking-tight">{p.name}</h4>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {p.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface-variant text-[10px] font-black uppercase tracking-widest">{tag}</span>
                    ))}
                  </div>
                </div>
                <button className="p-3 bg-surface-container-low text-primary rounded-2xl hover:bg-primary hover:text-white transition-all">
                  <ChevronRight size={20} />
                </button>
              </div>
            ))}
          </div>
          
          <button className="w-full py-4 rounded-2xl border-2 border-dashed border-outline-variant/30 text-outline font-black text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-all">
            + Add New Partner
          </button>
        </section>

        {/* Forwarded Cases Column */}
        <section className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-baseline mb-2 px-2">
            <h3 className="text-on-surface font-black text-xl tracking-tight uppercase">Forwarded Cases</h3>
            <div className="flex gap-4">
              <button className="text-primary font-black text-[11px] uppercase tracking-widest border-b-2 border-primary pb-1">Sent</button>
              <button className="text-outline font-black text-[11px] uppercase tracking-widest pb-1 hover:text-on-surface transition-colors">Received</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
            {cases.map((c, i) => (
              <div key={i} className="bg-surface-container-lowest p-6 rounded-[24px] shadow-sm border border-outline-variant/5 hover:shadow-xl transition-all">
                <div className="flex justify-between items-start mb-4">
                  <h5 className="text-on-surface font-black text-lg leading-tight pr-6">{c.title}</h5>
                  <span className={`px-3 py-1.5 rounded-full ${c.status === 'Urgent' ? 'bg-error-container text-on-error-container' : 'bg-primary-container/20 text-primary'} text-[10px] font-black uppercase tracking-widest whitespace-nowrap shadow-sm`}>
                    {c.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-on-surface-variant mb-6 bg-surface-container-low/50 p-3 rounded-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-outline">From</span>
                    <span className="text-xs font-black text-on-surface bg-white px-2 py-1 rounded-lg shadow-sm">{c.from}</span>
                  </div>
                  <ChevronRight size={14} className="text-outline" />
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-outline">To</span>
                    <span className="text-xs font-black text-on-surface bg-white px-2 py-1 rounded-lg shadow-sm">{c.to}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-5 border-t border-outline-variant/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <span className="text-outline font-black text-[10px] uppercase tracking-widest">{c.time}</span>
                  </div>
                  <button className="flex items-center gap-2 text-primary group">
                    <span className="text-xs font-black uppercase tracking-widest group-hover:mr-1 transition-all">{c.action}</span>
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <button className="fixed bottom-24 md:bottom-8 right-8 w-16 h-16 cta-gradient shadow-2xl flex items-center justify-center text-white z-50 active:scale-95 transition-all rounded-2xl hover:brightness-110 hover:scale-105">
        <Plus size={32} />
      </button>
    </motion.div>
  );
}
