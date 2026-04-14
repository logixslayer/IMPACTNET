import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import TopBar from './TopBar';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-surface max-w-[390px] mx-auto relative overflow-x-hidden shadow-2xl">
      <TopBar />
      <main className="flex-1 overflow-y-auto pb-24">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
