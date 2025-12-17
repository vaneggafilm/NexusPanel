import React from 'react';
import { ServerStats, View } from '../types';
import { 
  FolderOpen, Database, Globe, Mail, Shield, 
  Activity, Terminal, HardDrive, Cpu, Search, 
  LayoutTemplate, Server, FileText, Settings,
  Zap, Layers, Lock, Image, Archive, RefreshCw
} from 'lucide-react';

interface DashboardProps {
  stats: ServerStats;
  history: { time: string; cpu: number; memory: number }[];
  onNavigate: (view: View, toolName?: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, onNavigate }) => {
  const categories = [
    {
      title: 'Files',
      icon: FolderOpen,
      tools: [
        { name: 'File Manager', icon: FolderOpen, action: () => onNavigate(View.FILES), active: true, color: 'text-amber-500 dark:text-amber-400' },
        { name: 'Images', icon: Image, action: () => onNavigate(View.GENERIC_TOOL, 'Images Manager'), active: true, color: 'text-cyan-500 dark:text-cyan-400' },
        { name: 'Directory Privacy', icon: Lock, action: () => onNavigate(View.GENERIC_TOOL, 'Directory Privacy'), active: true, color: 'text-emerald-500 dark:text-emerald-400' },
        { name: 'Disk Usage', icon: HardDrive, action: () => onNavigate(View.GENERIC_TOOL, 'Disk Usage'), active: true, color: 'text-violet-500 dark:text-violet-400' },
        { name: 'Backup Wizard', icon: Archive, action: () => onNavigate(View.GENERIC_TOOL, 'Backup Wizard'), active: true, color: 'text-blue-500 dark:text-blue-400' },
      ]
    },
    {
      title: 'Databases',
      icon: Database,
      tools: [
        { name: 'phpMyAdmin', icon: Database, action: () => onNavigate(View.GENERIC_TOOL, 'phpMyAdmin'), active: true, color: 'text-orange-500 dark:text-orange-400' },
        { name: 'MySQL Databases', icon: Server, action: () => onNavigate(View.GENERIC_TOOL, 'MySQL Databases'), active: true, color: 'text-blue-600 dark:text-blue-400' },
        { name: 'Remote MySQL', icon: Globe, action: () => onNavigate(View.GENERIC_TOOL, 'Remote MySQL'), active: true, color: 'text-sky-500 dark:text-sky-400' },
      ]
    },
    {
      title: 'Software',
      icon: Layers,
      tools: [
        { name: 'WordPress Manager', icon: LayoutTemplate, action: () => onNavigate(View.APPS), active: true, color: 'text-blue-600 dark:text-blue-400' },
        { name: 'Node.js Setup', icon: Zap, action: () => onNavigate(View.APPS), active: true, color: 'text-green-600 dark:text-green-400' },
        { name: 'PHP Selector', icon: Settings, action: () => onNavigate(View.GENERIC_TOOL, 'MultiPHP Selector'), active: true, color: 'text-indigo-500 dark:text-indigo-400' },
        { name: 'Python App', icon: Layers, action: () => onNavigate(View.GENERIC_TOOL, 'Setup Python App'), active: true, color: 'text-yellow-500 dark:text-yellow-400' },
      ]
    },
    {
      title: 'Domains',
      icon: Globe,
      tools: [
        { name: 'Domains', icon: Globe, action: () => onNavigate(View.GENERIC_TOOL, 'Domains'), active: true, color: 'text-red-500 dark:text-red-400' },
        { name: 'Addon Domains', icon: layersIcon, action: () => onNavigate(View.GENERIC_TOOL, 'Addon Domains'), active: true, color: 'text-rose-500 dark:text-rose-400' },
        { name: 'Subdomains', icon: Globe, action: () => onNavigate(View.GENERIC_TOOL, 'Subdomains'), active: true, color: 'text-pink-500 dark:text-pink-400' },
        { name: 'Redirects', icon: Activity, action: () => onNavigate(View.GENERIC_TOOL, 'Redirects'), active: true, color: 'text-fuchsia-500 dark:text-fuchsia-400' },
      ]
    },
    {
      title: 'Metrics',
      icon: Activity,
      tools: [
        { name: 'Visitors', icon: Globe, action: () => onNavigate(View.GENERIC_TOOL, 'Visitors'), active: true, color: 'text-teal-500 dark:text-teal-400' },
        { name: 'Errors', icon: FileText, action: () => onNavigate(View.LOGS), active: true, color: 'text-red-600 dark:text-red-400' },
        { name: 'Bandwidth', icon: Activity, action: () => onNavigate(View.GENERIC_TOOL, 'Bandwidth Usage'), active: true, color: 'text-cyan-600 dark:text-cyan-400' },
      ]
    },
    {
      title: 'Advanced',
      icon: Settings,
      tools: [
        { name: 'Terminal', icon: Terminal, action: () => onNavigate(View.TERMINAL), active: true, color: 'text-gray-800 dark:text-gray-200' },
        { name: 'Cron Jobs', icon: Activity, action: () => onNavigate(View.GENERIC_TOOL, 'Cron Jobs'), active: true, color: 'text-lime-600 dark:text-lime-400' },
        { name: 'Process Manager', icon: Cpu, action: () => onNavigate(View.SERVICES), active: true, color: 'text-green-500 dark:text-green-400' },
        { name: 'SSL/TLS Status', icon: Shield, action: () => onNavigate(View.SSL_MANAGER), active: true, color: 'text-emerald-600 dark:text-emerald-400' },
      ]
    }
  ];

  return (
    <div className="h-full overflow-y-auto bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="flex flex-col xl:flex-row min-h-full">
        
        {/* Main Content Area (Tools Grid) */}
        <div className="flex-1 p-6 space-y-8">
          {/* Top Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 dark:text-gray-500" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:text-sm shadow-sm transition-colors"
              placeholder="Find tools (e.g. Email, Databases, File Manager)..."
            />
          </div>

          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800/20 border border-gray-200 dark:border-gray-700/50 rounded-xl overflow-hidden hover:border-gray-300 dark:hover:border-gray-600/50 transition-colors shadow-sm dark:shadow-none">
              <div className="bg-gray-50 dark:bg-gray-800/60 px-4 py-2 border-b border-gray-100 dark:border-gray-700/50 flex items-center space-x-2">
                <cat.icon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">{cat.title}</h3>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-6 gap-x-4">
                  {cat.tools.map((tool, tIdx) => (
                    <button 
                      key={tIdx} 
                      onClick={tool.action}
                      className="group flex flex-col items-center text-center space-y-2 p-2 rounded-lg transition-all hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer active:scale-95"
                    >
                      <div className={`p-3 rounded-lg bg-white dark:bg-gray-800 ${tool.color} border border-gray-100 dark:border-gray-700/50 shadow-sm dark:shadow-none group-hover:bg-white dark:group-hover:bg-gray-700 group-hover:scale-105 transition-all duration-200`}>
                        <tool.icon className="w-6 h-6" strokeWidth={1.5} />
                      </div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white leading-tight">{tool.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Info Panel (Right Side in Desktop, Top in Mobile) */}
        <div className="w-full xl:w-80 bg-white dark:bg-gray-800/30 border-l border-gray-200 dark:border-gray-800 p-6 space-y-6 xl:min-h-screen transition-colors duration-300">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
              <Activity className="w-5 h-5 mr-2 text-blue-500 dark:text-blue-400" />
              General Information
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 group px-2 -mx-2 rounded transition-colors">
                <span className="text-gray-500 dark:text-gray-400">Current User</span>
                <span className="font-mono text-gray-900 dark:text-white">root</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 group px-2 -mx-2 rounded transition-colors">
                <span className="text-gray-500 dark:text-gray-400">Primary Domain</span>
                <span className="font-mono text-gray-900 dark:text-white">nexus.local</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 group px-2 -mx-2 rounded transition-colors">
                <span className="text-gray-500 dark:text-gray-400">Server IP</span>
                <span className="font-mono text-gray-900 dark:text-white">45.33.22.11</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 group px-2 -mx-2 rounded transition-colors">
                <span className="text-gray-500 dark:text-gray-400">Home Directory</span>
                <span className="font-mono text-gray-900 dark:text-white">/root</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 group px-2 -mx-2 rounded transition-colors">
                <span className="text-gray-500 dark:text-gray-400">Last Login IP</span>
                <span className="font-mono text-gray-900 dark:text-white">192.168.1.42</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 group px-2 -mx-2 rounded transition-colors">
                <span className="text-gray-500 dark:text-gray-400">Server Architecture</span>
                <span className="flex items-center text-orange-600 dark:text-orange-400 font-bold bg-orange-50 dark:bg-orange-400/10 px-2 py-0.5 rounded text-xs border border-orange-200 dark:border-orange-400/20">
                   <Cpu className="w-3 h-3 mr-1" />
                   ARM64
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
              <HardDrive className="w-5 h-5 mr-2 text-green-500 dark:text-green-400" />
              Statistics
            </h3>
            
            <div className="space-y-4">
               <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 dark:text-gray-400">Disk Usage</span>
                    <span className="text-gray-900 dark:text-white">{stats.disk}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full transition-all duration-500 ease-out" style={{ width: `${stats.disk}%` }}></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400 dark:text-gray-500 mt-1">
                    <span>120 GB Used</span>
                    <span>1 TB Total</span>
                  </div>
               </div>

               <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 dark:text-gray-400">Bandwidth</span>
                    <span className="text-gray-900 dark:text-white">12%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full transition-all duration-500 ease-out" style={{ width: '12%' }}></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400 dark:text-gray-500 mt-1">
                    <span>120 GB</span>
                    <span>∞ TB</span>
                  </div>
               </div>

               <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 dark:text-gray-400">Memory</span>
                    <span className="text-gray-900 dark:text-white">{stats.memory}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-400 h-2 rounded-full transition-all duration-500 ease-out" style={{ width: `${stats.memory}%` }}></div>
                  </div>
               </div>
               
               <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 dark:text-gray-400">CPU Load</span>
                    <span className="text-gray-900 dark:text-white">{stats.cpu}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-yellow-500 to-yellow-400 h-2 rounded-full transition-all duration-500 ease-out" style={{ width: `${stats.cpu}%` }}></div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper for icon not in lucide imports used in map
const layersIcon = Layers;

export default Dashboard;