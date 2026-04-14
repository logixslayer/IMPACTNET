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
      className="px-4 pt-4 pb-24"
    >
      <div className="flex justify-between items-end mb-6 pt-4">
        <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Notifications</h2>
        <button className="text-primary font-semibold text-sm">Mark all read</button>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-6 -mx-4 px-4">
        {['All', 'Alerts', 'Assignments', 'Forwarded', 'Completed'].map((filter, i) => (
          <button 
            key={i}
            className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              i === 0 ? 'bg-primary text-white shadow-sm' : 'bg-surface-container-high text-on-surface-variant'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {Object.entries(notifications).map(([day, items]) => (
          <div key={day} className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-outline pl-1">{day}</h3>
            <div className="space-y-3">
              {items.map((item, i) => (
                <div 
                  key={i} 
                  className={`bg-surface-container-lowest rounded-2xl p-4 flex items-start gap-4 transition-all active:scale-[0.99] shadow-sm ${
                    item.unread ? 'border-l-4 border-primary' : 'opacity-80'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full bg-${item.color}/10 flex items-center justify-center shrink-0`}>
                    <item.icon size={24} className={`text-${item.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-on-surface truncate pr-2">{item.title}</h4>
                      <span className="text-[11px] font-medium text-outline whitespace-nowrap">{item.time}</span>
                    </div>
                    <p className="text-sm text-on-surface-variant line-clamp-1">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 mb-8">
        <div className="relative w-full h-48 rounded-[24px] overflow-hidden shadow-lg">
          <img 
            alt="Global impact" 
            className="w-full h-full object-cover grayscale opacity-40 mix-blend-overlay bg-primary"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_hL2bM6LL3M510xRjptawV9KGcloqGxHC8Dh8GppTetQkMWJzQ8VIFCplYym5iYi2xLUza7889zvsI1K5aoMMa4p_uVc5JGP6-R_wgaQTEUDTf-HRBCSbNviv-8YnOOQb33X6RDRbj6lhGoSsndvNYJqKSuZOOju1xZ1Meb_8ub-Uo_l023ns-iPqakRo2yMO_ElGKjYj98t1fDj9zlmKAgBvCQXRlPblpU2QVGkkmmm8KGDOYaxOem-3hZQaftabhQ_64pMPYgQX"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-white font-bold text-lg leading-tight">Together we track progress and empower change.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
