import { Home, UtensilsCrossed, ClipboardList, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function BottomNav() {
  const navItems = [
    { to: '/', icon: Home, label: '首页' },
    { to: '/menu', icon: UtensilsCrossed, label: '点单' },
    { to: '/orders', icon: ClipboardList, label: '订单' },
    { to: '/profile', icon: User, label: '我的' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe pt-2 px-6 flex justify-between items-center z-50 h-16 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {navItems.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center justify-center gap-1 transition-colors duration-200",
              isActive ? "text-red-600" : "text-gray-500 hover:text-gray-900"
            )
          }
        >
          <Icon size={24} strokeWidth={2} />
          <span className="text-[10px] font-medium">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
