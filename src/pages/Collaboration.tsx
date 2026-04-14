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
      className="pb-24"
    >
      <section className="p-4">
        <div className="relative overflow-hidden rounded-[16px] h-44 cta-gradient flex flex-col justify-end p-6 group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-container/20 rounded-full -ml-16 -mb-16 blur-2xl"></div>
          <h2 className="text-white text-2xl font-extrabold tracking-tight leading-tight z-10">Multi-NGO Collaboration</h2>
          <p className="text-white/80 text-sm font-medium z-10 mt-1">Strengthening global impact through synchronized field operations.</p>
          <div className="absolute top-4 right-4 opacity-20 scale-150">
            <Network size={64} className="text-white" />
          </div>
        </div>
      </section>

      <section className="mt-4 px-4">
        <div className="flex justify-between items-baseline mb-4">
          <h3 className="text-on-surface font-semibold text-lg tracking-tight">Partner NGOs</h3>
          <span className="text-primary text-xs font-bold uppercase tracking-widest">Active (12)</span>
        </div>
        <div className="space-y-4">
          {partners.map((p, i) => (
            <div key={i} className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-[16px] shadow-sm transition-transform active:scale-98">
              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container-low">
                <img src={p.logo} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <h4 className="text-on-surface font-semibold text-sm">{p.name}</h4>
                <div className="flex flex-wrap gap-1 mt-1">
                  {p.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[10px] font-bold">{tag}</span>
                  ))}
                </div>
              </div>
              <button className="px-4 py-2 bg-surface-container-low text-primary font-bold text-xs rounded-[14px]">View</button>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 px-4">
        <h3 className="text-on-surface font-semibold text-lg tracking-tight mb-4">Forwarded Cases</h3>
        <div className="flex gap-6 mb-6 border-b border-outline-variant/10">
          <button className="relative pb-3 text-primary font-bold text-sm">
            Sent
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full"></div>
          </button>
          <button className="relative pb-3 text-on-surface-variant font-medium text-sm">Received</button>
        </div>

        <div className="space-y-4">
          {cases.map((c, i) => (
            <div key={i} className="bg-surface-container-lowest p-5 rounded-[16px] shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <h5 className="text-on-surface font-bold text-sm leading-snug pr-4">{c.title}</h5>
                <span className={`px-2 py-1 rounded-full ${c.status === 'Urgent' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'} text-[10px] font-bold whitespace-nowrap`}>
                  {c.status}
                </span>
              </div>
              <div className="flex items-center gap-3 text-on-surface-variant mb-4">
                <span className="text-[11px] font-semibold bg-surface-container px-2 py-1 rounded">{c.from}</span>
                <ChevronRight size={12} />
                <span className="text-[11px] font-semibold bg-surface-container px-2 py-1 rounded">{c.to}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-outline-variant/10">
                <span className="text-outline text-[11px]">{c.time}</span>
                <div className="flex items-center gap-1 text-primary">
                  <span className="text-[11px] font-bold uppercase tracking-wider">{c.action}</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <button className="fixed bottom-24 right-6 w-14 h-14 cta-gradient shadow-xl flex items-center justify-center text-white z-50 active:scale-95 transition-transform rounded-[16px]">
        <Plus size={24} />
      </button>
    </motion.div>
  );
}
