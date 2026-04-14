import { motion } from 'motion/react';
import { ClipboardList, Users, AlertCircle, CheckSquare, MapPin, Package, MessageSquare, FileText, Plus } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Surveys Submitted', value: '12', trend: '+8%', icon: ClipboardList, color: 'primary' },
    { label: 'Active Volunteers', value: '48', trend: '+12', icon: Users, color: 'secondary' },
    { label: 'Open Issues', value: '5', trend: '+2', icon: AlertCircle, color: 'error' },
    { label: 'Tasks Done', value: '32', trend: 'Full', icon: CheckSquare, color: 'tertiary' },
  ];

  const priorityIssues = [
    { 
      category: 'Medical', 
      title: 'Emergency Medical Supply Shortage', 
      location: 'North Sector A', 
      affected: '120 Affected', 
      urgency: 'Critical',
      borderColor: 'border-error'
    },
    { 
      category: 'Water', 
      title: 'Potable Water Pump Failure', 
      location: 'West Village', 
      affected: '85 Affected', 
      urgency: 'High',
      borderColor: 'border-secondary-container'
    },
  ];

  const tasks = [
    { title: 'Supply Inventory Check', meta: 'Due in 2 hours • Warehouse B', status: 'In Progress', icon: Package, color: 'primary' },
    { title: 'Volunteer Briefing', meta: '14:00 • Conference Room', status: 'Pending', icon: MessageSquare, color: 'secondary' },
    { title: 'Impact Report Submission', meta: 'Daily Routine', status: 'Pending', icon: FileText, color: 'tertiary' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 px-4 pt-4"
    >
      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-surface-container-low rounded-xl">
                <stat.icon size={24} className="text-primary" />
              </div>
              <div className="flex items-center text-primary text-xs font-bold bg-primary/5 px-2 py-1 rounded-full">
                <span className="text-[10px] mr-1">▲</span>
                <span>{stat.trend}</span>
              </div>
            </div>
            <p className="text-xs font-bold text-on-surface-variant/70 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-black text-on-surface mt-1">{stat.value}</h3>
          </div>
        ))}
      </section>

      {/* Priority Issues */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-black tracking-tight text-on-surface">Priority Issues</h2>
          <button className="text-primary text-sm font-bold hover:underline">See all</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {priorityIssues.map((issue, i) => (
            <div key={i} className={`bg-surface-container-lowest p-6 rounded-2xl border-l-8 ${issue.borderColor} shadow-sm hover:translate-y-[-2px] transition-transform`}>
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 ${issue.category === 'Medical' ? 'bg-error/10 text-error' : 'bg-secondary-container/10 text-on-secondary-container'} text-[11px] font-black rounded-full uppercase tracking-widest`}>
                  {issue.category}
                </span>
                <span className="text-error font-black text-[11px] uppercase tracking-wider">{issue.urgency}</span>
              </div>
              <h4 className="text-lg font-black text-on-surface leading-tight mb-6">{issue.title}</h4>
              <div className="flex items-center justify-between text-on-surface-variant pt-4 border-t border-outline-variant/5">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-primary" />
                  <span className="text-sm font-bold">{issue.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-primary" />
                  <span className="text-sm font-bold">{issue.affected}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tasks Today */}
      <section className="space-y-4">
        <h2 className="text-xl font-black tracking-tight text-on-surface">Your Tasks Today</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task, i) => (
            <div key={i} className="group bg-surface-container-lowest p-5 rounded-2xl flex items-center gap-5 border border-outline-variant/10 hover:bg-white hover:shadow-lg transition-all active:scale-[0.98]">
              <div className="w-14 h-14 bg-surface-container-low rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                <task.icon size={28} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="text-base font-black text-on-surface truncate">{task.title}</h5>
                <p className="text-xs text-on-surface-variant font-bold mt-1">{task.meta}</p>
              </div>
              <span className={`px-3 py-1.5 ${task.status === 'In Progress' ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-on-surface-variant'} text-[10px] font-black rounded-xl uppercase tracking-widest`}>
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FAB */}
      <button className="fixed right-6 bottom-24 w-14 h-14 cta-gradient text-white rounded-2xl shadow-xl flex items-center justify-center active:scale-95 transition-all z-40">
        <Plus size={32} />
      </button>
    </motion.div>
  );
}
