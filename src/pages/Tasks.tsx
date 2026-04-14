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
      className="px-4 space-y-8 pt-4 pb-24 md:pb-12"
    >
      {/* Dashboard Header / Status Filters */}
      <header className="overflow-x-auto no-scrollbar">
        <div className="flex gap-4 pb-2 min-w-max md:min-w-0 md:justify-start">
          <button className="flex items-center gap-3 px-6 py-3 bg-surface-container-high rounded-2xl hover:bg-surface-container-highest transition-colors">
            <span className="text-sm font-black text-on-surface-variant uppercase tracking-widest">Assigned</span>
            <span className="px-2.5 py-1 bg-outline-variant/30 text-on-surface text-xs font-black rounded-lg">4</span>
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-primary text-white rounded-2xl shadow-xl shadow-primary/20">
            <span className="text-sm font-black uppercase tracking-widest">In Progress</span>
            <span className="px-2.5 py-1 bg-primary-container text-white text-xs font-black rounded-lg">3</span>
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-surface-container-high rounded-2xl hover:bg-surface-container-highest transition-colors">
            <span className="text-sm font-black text-on-surface-variant uppercase tracking-widest">Completed</span>
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-black rounded-lg">12</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Kanban Column: In Progress */}
        <section className="space-y-6">
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-6 bg-primary rounded-full"></div>
              <h2 className="text-lg font-black text-on-surface tracking-tight uppercase">In Progress</h2>
            </div>
            <span className="text-[11px] text-on-surface-variant font-black tracking-widest bg-surface-container-low px-3 py-1 rounded-full">3 ACTIVE</span>
          </div>

          <div className="space-y-4">
            {activeTasks.map((task, i) => (
              <div key={i} className={`bg-surface-container-lowest border-l-8 border-${task.color} rounded-[24px] p-6 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all relative overflow-hidden group border border-outline-variant/5`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-${task.color}/10 flex items-center justify-center`}>
                      <task.icon size={22} className={`text-${task.color}`} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-outline uppercase tracking-widest">{task.category}</p>
                      <h3 className="text-lg font-black text-on-surface leading-tight mt-0.5">{task.title}</h3>
                    </div>
                  </div>
                  <span className={`bg-${task.color}/10 text-${task.color} text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest`}>
                    {task.urgency}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-6 text-on-surface-variant bg-surface-container-low/50 p-3 rounded-xl">
                  <MapPin size={16} className="text-primary" />
                  <span className="text-sm font-bold">{task.location}</span>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-outline-variant/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xs font-black text-primary border-2 border-white shadow-sm">
                      {task.volunteer.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-black text-on-surface">{task.volunteer}</p>
                      <p className="text-[11px] text-on-surface-variant font-bold uppercase tracking-tighter">{task.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-outline uppercase tracking-widest">Due</p>
                    <p className={`text-sm font-black ${task.urgency === 'Urgent' ? 'text-error' : 'text-on-surface'}`}>{task.due}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Desktop Only: Upcoming Column */}
        <section className="hidden md:block space-y-6">
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-6 bg-secondary rounded-full"></div>
              <h2 className="text-lg font-black text-on-surface tracking-tight uppercase">Upcoming</h2>
            </div>
            <span className="text-[11px] text-on-surface-variant font-black tracking-widest bg-surface-container-low px-3 py-1 rounded-full">2 QUEUED</span>
          </div>
          <div className="bg-surface-container-low/30 border-2 border-dashed border-outline-variant/20 rounded-[32px] h-[400px] flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 bg-surface-container-low rounded-full flex items-center justify-center mb-4">
              <Plus size={32} className="text-outline" />
            </div>
            <p className="text-on-surface-variant font-bold text-sm">Drag tasks here to prioritize for the next shift</p>
          </div>
        </section>

        {/* Desktop Only: Analytics & Team */}
        <section className="hidden lg:block space-y-8">
          <div className="bg-surface-container-lowest p-8 rounded-[32px] shadow-sm border border-outline-variant/5">
            <h3 className="text-lg font-black text-on-surface mb-6 tracking-tight uppercase">Performance</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest">Weekly Progress</span>
                  <span className="text-xs font-black text-primary">84%</span>
                </div>
                <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[84%] rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-4 rounded-2xl">
                  <TrendingUp size={24} className="text-primary mb-2" />
                  <p className="text-2xl font-black text-on-surface">12.5</p>
                  <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Velocity</p>
                </div>
                <div className="bg-primary p-4 rounded-2xl text-white shadow-lg shadow-primary/20">
                  <Gauge size={24} className="text-white/80 mb-2" />
                  <p className="text-2xl font-black">98%</p>
                  <p className="text-[10px] font-black text-white/70 uppercase tracking-widest">Efficiency</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-[32px] shadow-sm border border-outline-variant/5">
            <h3 className="text-lg font-black text-on-surface mb-6 tracking-tight uppercase">Team Activity</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-container-low"></div>
                  <div className="flex-1 h-2 bg-surface-container-low rounded-full"></div>
                  <div className="w-8 h-2 bg-surface-container-low rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* FAB */}
      <button className="fixed right-8 bottom-24 md:bottom-8 w-16 h-16 cta-gradient text-white rounded-2xl shadow-2xl flex items-center justify-center active:scale-95 transition-all z-40 hover:brightness-110 hover:scale-105">
        <Plus size={32} />
      </button>
    </motion.div>
  );
}
