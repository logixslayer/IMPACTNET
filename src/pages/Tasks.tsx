import { motion } from 'motion/react';
import { Droplets, Package, Users, MapPin, TrendingUp, Gauge, Plus } from 'lucide-react';

export default function Tasks() {
  const activeTasks = [
    { 
      category: 'Emergency Relief', 
      title: 'Water Supply Inspection', 
      location: 'Sector 4-B North', 
      urgency: 'Urgent', 
      volunteer: 'Sarah Chen', 
      role: 'Lead Tech', 
      due: '14:00 PM', 
      color: 'error',
      icon: Droplets
    },
    { 
      category: 'Logistics', 
      title: 'Distribution Audit', 
      location: 'Main Warehouse', 
      urgency: 'Pending', 
      volunteer: 'Marcus Thorne', 
      role: 'Logistics Mgr', 
      due: 'Oct 14', 
      color: 'secondary',
      icon: Package
    },
    { 
      category: 'Community', 
      title: 'Civic Engagement Meet', 
      location: 'Downtown Hub', 
      urgency: 'Routine', 
      volunteer: 'Elena G.', 
      role: 'Comm Lead', 
      due: 'On Track', 
      color: 'primary',
      icon: Users
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 space-y-6 pt-4"
    >
      {/* Dashboard Header / Status Filters */}
      <header className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 pb-2 min-w-max">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-full">
            <span className="text-[13px] font-semibold text-on-surface-variant">Assigned</span>
            <span className="px-2 py-0.5 bg-outline-variant/30 text-on-surface text-[11px] font-bold rounded-full">4</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full shadow-lg">
            <span className="text-[13px] font-semibold">In Progress</span>
            <span className="px-2 py-0.5 bg-primary-container text-white text-[11px] font-bold rounded-full">3</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-full">
            <span className="text-[13px] font-semibold text-on-surface-variant">Completed</span>
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-full">12</span>
          </button>
        </div>
      </header>

      {/* Kanban Column: In Progress */}
      <section className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[15px] font-bold text-on-surface tracking-tight uppercase">In Progress</h2>
          <span className="text-[12px] text-on-surface-variant font-medium">3 TASKS ACTIVE</span>
        </div>

        {activeTasks.map((task, i) => (
          <div key={i} className={`bg-surface-container-lowest border-l-4 border-${task.color} rounded-xl p-4 shadow-sm relative overflow-hidden group`}>
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg bg-${task.color}/10 flex items-center justify-center`}>
                  <task.icon size={18} className={`text-${task.color}`} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-outline uppercase tracking-tighter">{task.category}</p>
                  <h3 className="text-[16px] font-bold text-on-surface leading-tight">{task.title}</h3>
                </div>
              </div>
              <span className={`bg-${task.color}/10 text-${task.color} text-[10px] font-bold px-2 py-1 rounded-full uppercase`}>
                {task.urgency}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-4 text-on-surface-variant">
              <MapPin size={14} />
              <span className="text-[13px] font-medium">{task.location}</span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-[10px] font-bold text-primary">
                  {task.volunteer.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-[12px] font-bold text-on-surface">{task.volunteer}</p>
                  <p className="text-[10px] text-on-surface-variant">{task.role}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-outline uppercase">Due</p>
                <p className={`text-[12px] font-semibold ${task.urgency === 'Urgent' ? 'text-error' : 'text-on-surface'}`}>{task.due}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Analytics Mini Grid */}
      <section className="mt-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-low p-4 rounded-2xl">
            <TrendingUp size={24} className="text-primary mb-2" />
            <p className="text-on-surface-variant text-[12px] font-medium">Weekly Progress</p>
            <p className="text-2xl font-bold text-on-surface">84%</p>
          </div>
          <div className="bg-primary p-4 rounded-2xl text-white">
            <Plus size={24} className="text-primary-container mb-2" />
            <p className="text-white/70 text-[12px] font-medium">Team Velocity</p>
            <p className="text-2xl font-bold">+12.5</p>
          </div>
        </div>
      </section>

      {/* FAB */}
      <button className="fixed right-6 bottom-24 w-14 h-14 cta-gradient text-white rounded-2xl shadow-xl flex items-center justify-center active:scale-95 transition-transform">
        <Plus size={28} />
      </button>
    </motion.div>
  );
}
