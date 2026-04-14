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
    <header className="fixed top-0 left-0 right-0 z-50 glass-header h-16 flex items-center px-4 justify-between max-w-[390px] mx-auto border-b border-outline-variant/10">
      <div className="flex items-center gap-3">
        {!isHome && (
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-surface-container-low rounded-full transition-colors"
          >
            <ArrowLeft size={20} className="text-primary" />
          </button>
        )}
        {isHome ? (
          <div className="flex items-center gap-3">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYTKADgg5ABiojCdvfjCmgzJpIP61dtKhmKtbQskxqKBGrWHuLEtf-Soj4fhotV6ZJrBav-hTXhhToWzfkvC6mpXJNn1D4tgo6xkWA4yy8XBQrixVYCX9N6-yx5F0FUbfnsteyvxsY1kbkG0H4Z1eeVr71dz52vCrlwkVzODXfYVyJgB_k5n4BYeqlu-VmDrIyxIvAEaAx1md1ibvZd_m2l9AYO4i2-TzvzQkn-cA0bzK54AjuyBRy8DHpEQPTFvhnujzlX80ZEUHb" 
              alt="Profile"
              className="w-9 h-9 rounded-full object-cover border border-outline-variant/20"
            />
            <span className="font-semibold tracking-tight text-on-surface">Good morning, Ravi 👋</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Network size={18} className="text-white" />
            </div>
            <h1 className="text-lg font-bold text-primary tracking-tight">ImpactNet</h1>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Link to="/notifications" className="p-2 rounded-full hover:bg-surface-container-low transition-colors relative">
          <Bell size={20} className="text-on-surface-variant" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
        </Link>
        <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
          <MoreVertical size={20} className="text-on-surface-variant" />
        </button>
      </div>
    </header>
  );
}
