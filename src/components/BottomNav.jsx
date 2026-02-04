import { Home, Book, BarChart2, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
export const BottomNav = () => (
  <nav className="fixed bottom-0 left-0 right-0 bg-[#0a1a0f]/80 backdrop-blur-lg border-t border-white/5 px-6 py-3 flex justify-between items-center z-50">
    {[ { icon: Home, label: 'Home', path: '/' }, { icon: Book, label: 'Diario', path: '/diario' }, { icon: BarChart2, label: 'Trend', path: '/stats' }, { icon: User, label: 'Profilo', path: '/profile' } ].map((item) => (
      <NavLink key={item.path} to={item.path} className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-gray-500'}`}>
        <item.icon size={24} /><span className="text-[10px] font-medium">{item.label}</span>
      </NavLink>
    ))}
  </nav>
);
