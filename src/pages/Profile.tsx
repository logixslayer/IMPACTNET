import { motion } from 'motion/react';
import { CheckCircle, User, Lock, Bell, Moon, Sun, Monitor, Info, ShieldCheck, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 md:px-8 space-y-8 pt-4 pb-12 max-w-5xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Profile Card Column */}
        <section className="md:col-span-4 space-y-6">
          <div className="bg-surface-container-lowest rounded-[32px] p-8 shadow-xl flex flex-col items-center border border-outline-variant/10 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-24 bg-primary/5 -z-10"></div>
            <div className="relative mb-6">
              <img 
                alt="Profile" 
                className="w-32 h-32 rounded-full object-cover ring-4 ring-white shadow-2xl transition-transform group-hover:scale-105 duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3Vi20UWxm7WchV30poKR5f-tt0npTwpWYz-aMY4xCvEUBkm4Jw8QC_4GA3MVyczzkhKMskjdSUhuP4rbGCiq8xxWyef-1JgtWuXQEOpwl4DfkB2ogDMlMMznibpFdwdRhEVPPghzlKOsnUXbaJd6hetUAy9mNLwuPyHXNoCnA6ZmrDK5qirdhrN9dPXcuc_5xV9v8-q-JsWR9FVV_6nkQ-AS3-YWg8OrG_jpSIJqYqydAFuhxIK6PgDNUflckiELda-mFdLoRDZd_"
              />
              <div className="absolute bottom-1 right-1 bg-primary p-2 rounded-full border-4 border-white shadow-lg">
                <CheckCircle size={16} className="text-white fill-current" />
              </div>
            </div>
            <h2 className="text-2xl font-black tracking-tight text-on-surface">Alex Thompson</h2>
            <div className="mt-2 px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-black tracking-widest uppercase">
              Field Coordinator
            </div>
            <div className="w-full grid grid-cols-2 gap-3 mt-8">
              <div className="bg-surface-container-low p-3 rounded-2xl text-center">
                <p className="text-[10px] font-black text-outline uppercase tracking-widest">Impact</p>
                <p className="text-lg font-black text-on-surface">2.4k</p>
              </div>
              <div className="bg-surface-container-low p-3 rounded-2xl text-center">
                <p className="text-[10px] font-black text-outline uppercase tracking-widest">Tasks</p>
                <p className="text-lg font-black text-on-surface">142</p>
              </div>
            </div>
            <button className="mt-8 w-full cta-gradient text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-primary/20 hover:brightness-110">
              Edit Profile
            </button>
          </div>

          <div className="bg-surface-container-lowest rounded-[32px] p-6 border border-outline-variant/10 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-widest text-outline mb-4 px-2">System Status</h3>
            <div className="flex items-center gap-3 bg-emerald-50 p-4 rounded-2xl">
              <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-black text-emerald-700 uppercase tracking-widest">Network Online</span>
            </div>
          </div>
        </section>

        {/* Settings Column */}
        <div className="md:col-span-8 space-y-8">
          {/* Account Settings */}
          <div className="space-y-4">
            <h3 className="px-2 text-xs font-black uppercase tracking-[0.2em] text-outline">Account Settings</h3>
            <div className="bg-surface-container-lowest rounded-[32px] overflow-hidden border border-outline-variant/10 shadow-sm divide-y divide-outline-variant/5">
              {[
                { icon: User, label: 'Personal Information', desc: 'Update your name, email and bio' },
                { icon: Lock, label: 'Security & Password', desc: 'Manage your authentication methods' },
                { icon: ShieldCheck, label: 'Privacy Control', desc: 'Control your data visibility' }
              ].map((item, i) => (
                <button key={i} className="w-full flex items-center justify-between px-8 py-6 hover:bg-surface-container-low transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      <item.icon size={22} />
                    </div>
                    <div className="text-left">
                      <span className="block text-base font-black text-on-surface tracking-tight">{item.label}</span>
                      <span className="text-xs font-bold text-on-surface-variant">{item.desc}</span>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-outline-variant group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Preferences */}
          <div className="space-y-4">
            <h3 className="px-2 text-xs font-black uppercase tracking-[0.2em] text-outline">Preferences</h3>
            <div className="bg-surface-container-lowest rounded-[32px] p-8 border border-outline-variant/10 shadow-sm space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center">
                    <Bell size={22} className="text-primary" />
                  </div>
                  <div className="text-left">
                    <span className="block text-base font-black text-on-surface tracking-tight">Push Notifications</span>
                    <span className="text-xs font-bold text-on-surface-variant">Receive real-time field alerts</span>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-14 h-7 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="pt-6 border-t border-outline-variant/10">
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center">
                    <Moon size={22} className="text-primary" />
                  </div>
                  <div className="text-left">
                    <span className="block text-base font-black text-on-surface tracking-tight">Interface Theme</span>
                    <span className="text-xs font-bold text-on-surface-variant">Customize your visual experience</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 bg-surface-container-low p-1.5 rounded-[20px]">
                  <button className="flex flex-col items-center gap-2 py-4 px-2 rounded-2xl bg-white shadow-lg border border-primary/10">
                    <Sun size={20} className="text-primary" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">Light</span>
                  </button>
                  <button className="flex flex-col items-center gap-2 py-4 px-2 rounded-2xl hover:bg-surface-container-high transition-colors">
                    <Moon size={20} className="text-outline" />
                    <span className="text-[10px] font-black text-outline uppercase tracking-widest">Dark</span>
                  </button>
                  <button className="flex flex-col items-center gap-2 py-4 px-2 rounded-2xl hover:bg-surface-container-high transition-colors">
                    <Monitor size={20} className="text-outline" />
                    <span className="text-[10px] font-black text-outline uppercase tracking-widest">System</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sign Out */}
          <div className="pt-4">
            <button 
              onClick={() => navigate('/')}
              className="w-full py-5 rounded-[24px] border-4 border-error/10 text-error font-black text-sm uppercase tracking-[0.2em] transition-all hover:bg-error hover:text-white hover:shadow-xl hover:shadow-error/20 active:scale-[0.98]"
            >
              Sign Out of Network
            </button>
            <p className="mt-6 text-center text-[10px] text-outline-variant font-black uppercase tracking-[0.3em]">Version 2.4.1 (Build 102) • ImpactNet Core</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
