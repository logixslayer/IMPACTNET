import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MoreVertical, Network, Bell } from 'lucide-react';

export default function TopBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/dashboard';
  const isAuth = location.pathname === '/auth';
  const isOnboarding = location.pathname === '/';

  if (isAuth || isOnboarding) return null;

  return (
    <header className="fixed top-0 right-0 left-0 md:left-72 z-40 bg-surface/80 backdrop-blur-2xl h-20 md:h-24 flex items-center px-6 md:px-12 justify-between border-b border-outline-variant/5 shadow-[0_1px_0_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-6">
        {!isHome && (
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 flex items-center justify-center bg-surface-container-low hover:bg-primary hover:text-white rounded-2xl transition-all duration-300 shadow-sm group"
          >
            <ArrowLeft size={22} className="group-hover:-translate-x-1 transition-transform" />
          </button>
        )}
        <div className="flex flex-col">
          {isHome ? (
            <>
              <h1 className="text-xl font-black text-on-surface tracking-tighter uppercase md:hidden">ImpactNet</h1>
              <div className="hidden md:block">
                <p className="text-[10px] font-black text-outline uppercase tracking-[0.3em] mb-1">Welcome back</p>
                <h1 className="text-2xl font-black text-on-surface tracking-tighter">Ravi Thompson 👋</h1>
              </div>
            </>
          ) : (
            <>
              <p className="hidden md:block text-[10px] font-black text-outline uppercase tracking-[0.3em] mb-1">Current Protocol</p>
              <h1 className="text-xl md:text-2xl font-black text-primary tracking-tighter uppercase">
                {location.pathname.split('/')[1].replace('-', ' ')}
              </h1>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3 md:gap-6">
        <div className="hidden lg:flex items-center gap-4 px-6 py-3 bg-emerald-50 rounded-2xl border border-emerald-100/50">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.5)]"></div>
          <span className="text-[10px] font-black text-emerald-700 uppercase tracking-[0.2em]">All Systems Operational</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Link to="/notifications" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container-low hover:bg-surface-container-high transition-all relative group">
            <Bell size={22} className="text-on-surface-variant group-hover:scale-110 transition-transform" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-error rounded-full border-2 border-white shadow-sm"></span>
          </Link>
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container-low hover:bg-surface-container-high transition-all group">
            <MoreVertical size={22} className="text-on-surface-variant group-hover:rotate-90 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
}
