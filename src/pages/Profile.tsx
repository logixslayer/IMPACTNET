import { motion } from 'motion/react';
import { CheckCircle, User, Lock, Bell, Moon, Sun, Monitor, Info, ShieldCheck, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 space-y-6 pt-4 pb-12"
    >
      {/* Profile Card */}
      <section className="bg-surface-container-lowest rounded-[16px] p-6 shadow-sm flex flex-col items-center border border-outline-variant/10">
        <div className="relative mb-4">
          <img 
            alt="Profile" 
            className="w-20 h-20 rounded-full object-cover ring-2 ring-primary/10"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3Vi20UWxm7WchV30poKR5f-tt0npTwpWYz-aMY4xCvEUBkm4Jw8QC_4GA3MVyczzkhKMskjdSUhuP4rbGCiq8xxWyef-1JgtWuXQEOpwl4DfkB2ogDMlMMznibpFdwdRhEVPPghzlKOsnUXbaJd6hetUAy9mNLwuPyHXNoCnA6ZmrDK5qirdhrN9dPXcuc_5xV9v8-q-JsWR9FVV_6nkQ-AS3-YWg8OrG_jpSIJqYqydAFuhxIK6PgDNUflckiELda-mFdLoRDZd_"
          />
          <div className="absolute bottom-0 right-0 bg-primary-container p-1 rounded-full border-2 border-surface-container-lowest">
            <CheckCircle size={12} className="text-white fill-current" />
          </div>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-on-surface">Alex Thompson</h2>
        <div className="mt-1 px-3 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-semibold tracking-wide uppercase">
          Field Coordinator
        </div>
        <button className="mt-5 w-full cta-gradient text-white py-3 rounded-[14px] font-semibold text-sm transition-transform active:scale-95 shadow-lg shadow-primary/20">
          Edit Profile
        </button>
      </section>

      {/* Account Settings */}
      <div className="space-y-2">
        <h3 className="px-4 text-[11px] font-bold uppercase tracking-widest text-outline">Account</h3>
        <div className="bg-surface-container-lowest rounded-[16px] overflow-hidden divide-y divide-surface-container border border-outline-variant/10 shadow-sm">
          <button className="w-full flex items-center justify-between px-4 py-4 hover:bg-surface-container-low transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <User size={18} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-on-surface">Edit Profile</span>
            </div>
            <ChevronRight size={18} className="text-outline-variant group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button className="w-full flex items-center justify-between px-4 py-4 hover:bg-surface-container-low transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Lock size={18} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-on-surface">Change Password</span>
            </div>
            <ChevronRight size={18} className="text-outline-variant group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Preferences */}
      <div className="space-y-2">
        <h3 className="px-4 text-[11px] font-bold uppercase tracking-widest text-outline">Preferences</h3>
        <div className="bg-surface-container-lowest rounded-[16px] overflow-hidden border border-outline-variant/10 shadow-sm">
          <div className="w-full flex items-center justify-between px-4 py-4 border-b border-surface-container">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bell size={18} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-on-surface">Notifications</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
          <div className="px-4 py-4 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Moon size={18} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-on-surface">Theme</span>
            </div>
            <div className="grid grid-cols-3 gap-2 bg-surface-container-low p-1 rounded-xl">
              <button className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-lg bg-surface-container-lowest shadow-sm border border-primary/10">
                <Sun size={18} className="text-primary" />
                <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Light</span>
              </button>
              <button className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-lg hover:bg-surface-container-high transition-colors">
                <Moon size={18} className="text-outline" />
                <span className="text-[10px] font-medium text-outline uppercase tracking-tighter">Dark</span>
              </button>
              <button className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-lg hover:bg-surface-container-high transition-colors">
                <Monitor size={18} className="text-outline" />
                <span className="text-[10px] font-medium text-outline uppercase tracking-tighter">System</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="space-y-2">
        <h3 className="px-4 text-[11px] font-bold uppercase tracking-widest text-outline">About</h3>
        <div className="bg-surface-container-lowest rounded-[16px] overflow-hidden divide-y divide-surface-container border border-outline-variant/10 shadow-sm">
          <button className="w-full flex items-center justify-between px-4 py-4 hover:bg-surface-container-low transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Info size={18} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-on-surface">App Information</span>
            </div>
            <ChevronRight size={18} className="text-outline-variant group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button className="w-full flex items-center justify-between px-4 py-4 hover:bg-surface-container-low transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <ShieldCheck size={18} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-on-surface">Privacy Policy</span>
            </div>
            <ChevronRight size={18} className="text-outline-variant group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Sign Out */}
      <div className="pt-4 pb-8">
        <button 
          onClick={() => navigate('/')}
          className="w-full py-4 rounded-[16px] border-2 border-error/20 text-error font-bold text-sm tracking-wide transition-all active:bg-error active:text-white"
        >
          Sign Out
        </button>
        <p className="mt-4 text-center text-[10px] text-outline-variant font-medium uppercase">Version 2.4.1 (Build 102)</p>
      </div>
    </motion.div>
  );
}
