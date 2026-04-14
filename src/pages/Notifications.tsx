import { motion } from 'motion/react';
import { AlertTriangle, ClipboardList, Forward, CheckCircle, Info } from 'lucide-react';

export default function Notifications() {
  const notifications = {
    today: [
      { type: 'Alert', title: 'Urgent Resource Depletion', body: 'Water supplies in Sector 4 reaching critical levels below 15%.', time: '2m ago', icon: AlertTriangle, color: 'error', unread: true },
      { type: 'Assignment', title: 'New Task Assigned', body: 'Verify delivery status for the medical supply shipment #882.', time: '1h ago', icon: ClipboardList, color: 'tertiary', unread: false },
      { type: 'Forwarded', title: 'Forwarded Report', body: 'Coordinator Sarah forwarded the Weekly Impact Summary to you.', time: '3h ago', icon: Forward, color: 'primary', unread: true },
    ],
    yesterday: [
      { type: 'Completed', title: 'Survey Completed', body: 'The Community Health Assessment for District B is now finalized.', time: '1d ago', icon: CheckCircle, color: 'primary', unread: false },
      { type: 'System', title: 'System Maintenance', body: 'Dashboard services will be offline for 2 hours tonight.', time: '1d ago', icon: Info, color: 'error', unread: false },
    ]
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 md:px-8 pt-4 pb-24 md:pb-12 max-w-5xl mx-auto"
    >
      <div className="flex justify-between items-end mb-8 pt-4">
        <div className="space-y-1">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-on-surface">Notifications</h2>
          <p className="text-on-surface-variant text-sm font-bold tracking-tight">Stay updated with real-time field activities.</p>
        </div>
        <button className="px-6 py-2.5 bg-primary/5 text-primary font-black text-sm uppercase tracking-widest rounded-xl hover:bg-primary/10 transition-colors">Mark all read</button>
      </div>

      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-8 -mx-4 px-4 md:mx-0 md:px-0">
        {['All', 'Alerts', 'Assignments', 'Forwarded', 'Completed'].map((filter, i) => (
          <button 
            key={i}
            className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all shadow-sm ${
              i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-10">
          {Object.entries(notifications).map(([day, items]) => (
            <div key={day} className="space-y-6">
              <div className="flex items-center gap-3 px-1">
                <div className="w-1.5 h-4 bg-primary rounded-full"></div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-outline">{day}</h3>
              </div>
              <div className="space-y-4">
                {items.map((item, i) => (
                  <div 
                    key={i} 
                    className={`bg-surface-container-lowest rounded-[24px] p-6 flex items-start gap-5 transition-all hover:shadow-xl hover:translate-y-[-2px] cursor-pointer shadow-sm border border-outline-variant/5 ${
                      item.unread ? 'border-l-8 border-primary' : 'opacity-80 grayscale-[20%]'
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-${item.color}/10 flex items-center justify-center shrink-0 shadow-inner`}>
                      <item.icon size={28} className={`text-${item.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-black text-on-surface text-base tracking-tight truncate pr-4">{item.title}</h4>
                        <span className="text-[10px] font-black text-outline uppercase tracking-widest whitespace-nowrap bg-surface-container-low px-2 py-1 rounded-lg">{item.time}</span>
                      </div>
                      <p className="text-sm font-bold text-on-surface-variant leading-relaxed">{item.body}</p>
                      {item.unread && (
                        <div className="mt-3 flex items-center gap-1.5">
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                          <span className="text-[10px] font-black text-primary uppercase tracking-widest">New Activity</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block space-y-8">
          <div className="sticky top-24">
            <div className="relative w-full h-80 rounded-[40px] overflow-hidden shadow-2xl group">
              <img 
                alt="Global impact" 
                className="w-full h-full object-cover grayscale opacity-40 mix-blend-overlay bg-primary transition-transform duration-1000 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_hL2bM6LL3M510xRjptawV9KGcloqGxHC8Dh8GppTetQkMWJzQ8VIFCplYym5iYi2xLUza7889zvsI1K5aoMMa4p_uVc5JGP6-R_wgaQTEUDTf-HRBCSbNviv-8YnOOQb33X6RDRbj6lhGoSsndvNYJqKSuZOOju1xZ1Meb_8ub-Uo_l023ns-iPqakRo2yMO_ElGKjYj98t1fDj9zlmKAgBvCQXRlPblpU2QVGkkmmm8KGDOYaxOem-3hZQaftabhQ_64pMPYgQX"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <div className="w-12 h-1 bg-white/30 rounded-full mb-6"></div>
                <p className="text-white font-black text-2xl md:text-3xl leading-tight tracking-tighter">Together we track progress and empower change.</p>
                <button className="mt-8 px-8 py-4 bg-white text-primary font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl hover:bg-primary-container hover:text-white transition-all">
                  View Impact Map
                </button>
              </div>
            </div>

            <div className="mt-8 bg-surface-container-lowest p-8 rounded-[32px] border border-outline-variant/10 shadow-sm">
              <h4 className="text-sm font-black text-on-surface uppercase tracking-widest mb-4">Notification Settings</h4>
              <p className="text-xs font-bold text-on-surface-variant mb-6">Manage how you receive critical field alerts and team updates.</p>
              <button className="w-full py-4 bg-surface-container-low text-on-surface font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-surface-container-high transition-colors">
                Configure Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
