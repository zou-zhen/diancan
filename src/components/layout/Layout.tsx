import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans text-gray-900 antialiased">
      <div className="mx-auto max-w-md min-h-screen bg-gray-50 relative shadow-2xl overflow-hidden">
        <Outlet />
        <BottomNav />
      </div>
    </div>
  );
}
