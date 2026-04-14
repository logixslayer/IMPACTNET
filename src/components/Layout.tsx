import { Outlet, NavLink } from 'react-router-dom';
import BottomNav from './BottomNav';
import TopBar from './TopBar';
import { Home, ClipboardList, Map as MapIcon, CheckSquare, Menu, Bell, Network } from 'lucide-react';

export default function Layout() {
  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: ClipboardList, label: 'Survey', path: '/survey' },
    { icon: MapIcon, label: 'Map', path: '/map' },
    { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Menu, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="flex min-h-screen bg-surface relative overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-surface-container-lowest border-r border-outline-variant/10 fixed h-screen z-50 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="p-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-xl shadow-primary/20">
            <Network size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-on-surface tracking-tighter uppercase leading-none">ImpactNet</h1>
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-1">Core System</p>
          </div>
        </div>
        
        <nav className="flex-1 px-6 py-8 space-y-3">
          <p className="px-4 mb-4 text-[10px] font-black text-outline uppercase tracking-[0.3em]">Navigation</p>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                  isActive
                    ? 'bg-primary text-white font-black shadow-xl shadow-primary/20 scale-[1.02]'
                    : 'text-on-surface-variant hover:bg-surface-container-low font-bold hover:translate-x-1'
                }`
              }
            >
              <item.icon size={22} className="shrink-0" />
              <span className="text-sm uppercase tracking-widest">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-8 border-t border-outline-variant/5">
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-[24px] border border-outline-variant/5 hover:bg-surface-container-high transition-colors cursor-pointer group">
            <div className="relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYTKADgg5ABiojCdvfjCmgzJpIP61dtKhmKtbQskxqKBGrWHuLEtf-Soj4fhotV6ZJrBav-hTXhhToWzfkvC6mpXJNn1D4tgo6xkWA4yy8XBQrixVYCX9N6-yx5F0FUbfnsteyvxsY1kbkG0H4Z1eeVr71dz52vCrlwkVzODXfYVyJgB_k5n4BYeqlu-VmDrIyxIvAEaAx1md1ibvZd_m2l9AYO4i2-TzvzQkn-cA0bzK54AjuyBRy8DHpEQPTFvhnujzlX80ZEUHb" 
                alt="Profile"
                className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-md transition-transform group-hover:scale-110"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black text-on-surface truncate tracking-tight">Ravi Thompson</p>
              <p className="text-[10px] text-primary font-black uppercase tracking-widest">Field Lead</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-72">
        <TopBar />
        <main className="flex-1 overflow-y-auto pb-24 md:pb-12 pt-16 md:pt-24">
          <div className="max-w-6xl mx-auto w-full px-4 md:px-8">
            <Outlet />
          </div>
        </main>
        <div className="md:hidden">
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
