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
      <section className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/10 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <div className="p-2 bg-surface-container-low rounded-xl">
                <stat.icon size={20} className="text-primary" />
              </div>
              <div className="flex items-center text-primary text-xs font-semibold">
                <span className="text-[10px] mr-0.5">▲</span>
                <span>{stat.trend}</span>
              </div>
            </div>
            <p className="text-[11px] font-medium text-on-surface-variant/70 uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-2xl font-bold text-on-surface mt-1">{stat.value}</h3>
          </div>
        ))}
      </section>

      {/* Priority Issues */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold tracking-tight text-on-surface">Priority Issues</h2>
          <button className="text-primary text-sm font-semibold">See all</button>
        </div>
        <div className="flex overflow-x-auto gap-4 no-scrollbar -mx-4 px-4">
          {priorityIssues.map((issue, i) => (
            <div key={i} className={`min-w-[280px] bg-surface-container-lowest p-5 rounded-2xl border-l-4 ${issue.borderColor} shadow-sm`}>
              <div className="flex justify-between items-start mb-3">
                <span className={`px-2 py-1 ${issue.category === 'Medical' ? 'bg-error/10 text-error' : 'bg-secondary-container/10 text-on-secondary-container'} text-[10px] font-bold rounded-full uppercase tracking-widest`}>
                  {issue.category}
                </span>
                <span className="text-error font-bold text-[10px] uppercase">{issue.urgency}</span>
              </div>
              <h4 className="text-base font-bold text-on-surface leading-tight">{issue.title}</h4>
              <div className="mt-4 flex items-center justify-between text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <MapPin size={14} />
                  <span className="text-xs font-medium">{issue.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users size={14} />
                  <span className="text-xs font-bold">{issue.affected}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tasks Today */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold tracking-tight text-on-surface">Your Tasks Today</h2>
        <div className="space-y-3">
          {tasks.map((task, i) => (
            <div key={i} className="group bg-surface-container-lowest p-4 rounded-2xl flex items-center gap-4 border border-outline-variant/10 hover:bg-white transition-all active:scale-[0.98] shadow-sm">
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center shrink-0">
                <task.icon size={24} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="text-sm font-bold text-on-surface truncate">{task.title}</h5>
                <p className="text-[11px] text-on-surface-variant font-medium">{task.meta}</p>
              </div>
              <span className={`px-2.5 py-1 ${task.status === 'In Progress' ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-on-surface-variant'} text-[10px] font-bold rounded-lg uppercase`}>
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
