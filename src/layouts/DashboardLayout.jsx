import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, List, User, LogOut, Settings, BarChart2, Users, FileText, Car } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);

  // Define sidebar links based on role
  const getSidebarLinks = () => {
    if (!user) return [];
    
    if (user.role === 'CUSTOMER') {
      return [
        { name: 'Dashboard', path: '/dashboard', icon: Home },
        { name: 'My Bookings', path: '/dashboard/bookings', icon: List },
        { name: 'Profile', path: '/dashboard/profile', icon: User },
      ];
    } else if (user.role === 'ADMIN') {
      return [
        { name: 'Dashboard', path: '/admin', icon: Home },
        { name: 'Manage Cars', path: '/admin/cars', icon: Car },
        { name: 'Bookings', path: '/admin/bookings', icon: List },
        { name: 'Customers', path: '/admin/customers', icon: Users },
        { name: 'Reports', path: '/admin/reports', icon: FileText },
      ];
    } else if (user.role === 'OWNER') {
      return [
        { name: 'Analytics', path: '/owner', icon: BarChart2 },
        { name: 'Manage Admins', path: '/owner/admins', icon: Users },
        { name: 'Settings', path: '/owner/settings', icon: Settings },
      ];
    }
    return [];
  };

  const links = getSidebarLinks();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-gray-100 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenu(false)}
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#111] border-r border-white/10 transform transition-transform duration-300 md:relative md:translate-x-0 ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center font-bold text-white">
                R
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Rent<span className="gradient-text">Drive</span></span>
            </Link>
          </div>

          <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenu(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive 
                      ? 'bg-blue-500/10 text-blue-400 font-medium' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={20} className={isActive ? 'text-blue-400' : 'text-gray-400'} />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-[#111] border-b border-white/10 flex items-center justify-between px-4 sm:px-6 z-10">
          <button 
            onClick={() => setMobileMenu(true)}
            className="p-2 -ml-2 text-gray-400 hover:text-white md:hidden"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          
          <div className="flex-1 md:flex-none" />

          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-gray-400 hover:text-white">View Website</Link>
            
            <div className="h-8 w-px bg-white/10 mx-2" />
            
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium text-white">{user?.name}</div>
                <div className="text-xs text-gray-400">{user?.role}</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold overflow-hidden border border-blue-500/30">
                {user?.avatar ? <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" /> : user?.name?.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#0a0a0a]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
