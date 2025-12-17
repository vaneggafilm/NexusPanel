import React from 'react';
import { View } from '../types';
import { useConfig } from '../ConfigContext';
import { useAuth } from '../AuthContext';
import { LayoutDashboard, Terminal, FolderOpen, FileText, Server, Cpu, Package, Grid, Settings, Users, LogOut } from 'lucide-react';

interface SidebarProps {
  currentView: View;
  onChangeView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const { appName, logo } = useConfig();
  const { logout, currentUser } = useAuth();

  const navItems = [
    { id: View.DASHBOARD, label: 'Tools', icon: Grid },
    { id: View.APPS, label: 'Software', icon: Package },
    { id: View.FILES, label: 'Files', icon: FolderOpen },
    { id: View.LOGS, label: 'Logs', icon: FileText },
    { id: View.TERMINAL, label: 'Terminal', icon: Terminal },
    { id: View.SERVICES, label: 'Services', icon: Server },
  ];

  if (currentUser?.role === 'admin') {
      navItems.push({ id: View.USERS, label: 'Users & Packages', icon: Users });
  }

  navItems.push({ id: View.SETTINGS, label: 'Settings', icon: Settings });

  return (
    <div className="w-64 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex flex-col h-full shadow-xl z-20 transition-colors duration-300">
      <div className="p-6 flex items-center space-x-3 border-b border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950 transition-colors duration-300">
        {logo ? (
            <div className="w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center">
                <img src={logo} alt="Logo" className="w-full h-full object-contain" />
            </div>
        ) : (
            <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Cpu className="w-5 h-5 text-white" />
            </div>
        )}
        <div>
           <span className="block text-lg font-bold text-gray-900 dark:text-white tracking-tight">
            {appName}
           </span>
           <span className="block text-[10px] text-gray-500 font-mono">v3.4.0-ARM64</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <p className="px-4 py-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Navigation</p>
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-900/20'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100 dark:border-gray-900 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
        <button 
          onClick={logout}
          className="w-full flex items-center justify-center space-x-2 p-2 mb-3 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-lg transition-colors text-sm font-medium"
        >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
        </button>

        <div className="bg-white dark:bg-black/40 rounded-lg p-3 border border-gray-200 dark:border-gray-800 transition-colors duration-300">
          <div className="flex items-center space-x-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300">System Online</span>
          </div>
          <div className="text-[10px] text-gray-500 space-y-1 font-mono">
             <div className="flex justify-between">
                <span>Load:</span>
                <span className="text-gray-700 dark:text-gray-300">0.45 0.52 0.60</span>
             </div>
             <div className="flex justify-between">
                <span>Uptime:</span>
                <span className="text-gray-700 dark:text-gray-300">15d 4h 22m</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;