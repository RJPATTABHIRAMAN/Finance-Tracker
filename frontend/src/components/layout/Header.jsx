import { useAuth } from '../../context/AuthContext';
import { Bell, Search } from 'lucide-react';

const Header = () => {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <header className="h-16 bg-dark-950/50 backdrop-blur-xl border-b border-dark-800 flex items-center justify-between px-6">
      <div>
        <h2 className="text-lg font-semibold text-white">
          {getGreeting()}, <span className="text-gradient from-indigo-400 to-violet-400">{user?.fullName?.split(' ')[0] || 'User'}</span>
        </h2>
        <p className="text-dark-500 text-xs">Here's what's happening with your finances</p>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2.5 rounded-xl bg-dark-800/60 border border-dark-700 text-dark-400 hover:text-dark-200 hover:bg-dark-700 transition-all duration-200">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-500/20">
            {getInitials(user?.fullName)}
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-medium text-white">{user?.fullName}</div>
            <div className="text-xs text-dark-500">{user?.email}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
