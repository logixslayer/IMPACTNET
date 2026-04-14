import { NavLink } from 'react-router-dom';
import { Home, ClipboardList, Map as MapIcon, CheckSquare, Menu } from 'lucide-react';

export default function BottomNav() {
  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: ClipboardList, label: 'Survey', path: '/survey' },
    { icon: MapIcon, label: 'Map', path: '/map' },
    { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
    { icon: Menu, label: 'More', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center h-20 px-2 pb-safe bg-surface/85 backdrop-blur-2xl border-t border-outline-variant/10 max-w-[390px] mx-auto">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center transition-all duration-200 ease-in-out ${
              isActive
                ? 'text-primary border-t-4 border-primary pt-1 scale-100'
                : 'text-on-surface-variant pt-2 scale-95 hover:text-primary'
            }`
          }
        >
          <item.icon size={24} strokeWidth={2} />
          <span className="text-[11px] font-medium leading-tight mt-1">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
