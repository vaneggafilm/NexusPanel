import React from 'react';
import { Settings, Save, RefreshCw, AlertCircle, Database, Globe, Lock, Mail } from 'lucide-react';

interface GenericToolProps {
  toolName: string;
}

const GenericTool: React.FC<GenericToolProps> = ({ toolName }) => {
  // Determine icon based on tool name (simple heuristic)
  const getIcon = () => {
    if (toolName.toLowerCase().includes('database') || toolName.includes('SQL')) return Database;
    if (toolName.toLowerCase().includes('domain') || toolName.includes('Redirect')) return Globe;
    if (toolName.toLowerCase().includes('security') || toolName.includes('Privacy')) return Lock;
    if (toolName.toLowerCase().includes('email')) return Mail;
    return Settings;
  };

  const Icon = getIcon();

  return (
    <div className="p-8 h-full flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="mb-8 border-b border-gray-200 dark:border-gray-800 pb-6 flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-3">
             <div className="p-2 bg-blue-100 dark:bg-blue-600/20 rounded-lg text-blue-600 dark:text-blue-400">
               <Icon className="w-6 h-6" />
             </div>
             {toolName}
           </h2>
           <p className="text-gray-500 dark:text-gray-400 text-sm ml-12">Configuration and management for {toolName}</p>
        </div>
        <div className="flex gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm transition-colors shadow-sm">
                <RefreshCw className="w-4 h-4" />
                Refresh
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-600/20">
                <Save className="w-4 h-4" />
                Save Changes
             </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Mock Interface Content */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b border-gray-100 dark:border-gray-800 pb-2">General Settings</h3>
            
            <div className="space-y-6 max-w-3xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1.5">Configuration Name</label>
                        <input type="text" className="w-full bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" defaultValue="Default Config" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1.5">Status</label>
                        <select className="w-full bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:border-blue-500 outline-none">
                            <option>Active</option>
                            <option>Maintenance Mode</option>
                            <option>Disabled</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1.5">Description</label>
                    <textarea className="w-full bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white focus:border-blue-500 outline-none h-24" placeholder="Enter details here..."></textarea>
                </div>

                <div className="flex items-center gap-3 p-4 bg-yellow-50 dark:bg-yellow-500/5 border border-yellow-200 dark:border-yellow-500/10 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-500 shrink-0" />
                    <p className="text-sm text-yellow-700 dark:text-yellow-200/80">
                        Changes made here will be applied immediately to the server configuration. Please ensure you have a backup.
                    </p>
                </div>
            </div>
        </div>

        {/* Data Table Simulation */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-800/30">
                <h3 className="font-semibold text-gray-900 dark:text-white">Active Records</h3>
                <span className="text-xs bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded">3 items</span>
            </div>
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-100 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400">
                    <tr>
                        <th className="px-6 py-3 font-medium">ID</th>
                        <th className="px-6 py-3 font-medium">Name</th>
                        <th className="px-6 py-3 font-medium">Created</th>
                        <th className="px-6 py-3 font-medium text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/20">
                        <td className="px-6 py-3.5 text-gray-500 dark:text-gray-500 font-mono">#1024</td>
                        <td className="px-6 py-3.5 text-gray-700 dark:text-gray-300">Primary_Instance</td>
                        <td className="px-6 py-3.5 text-gray-500 dark:text-gray-500">Oct 24, 2023</td>
                        <td className="px-6 py-3.5 text-right text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 cursor-pointer">Edit</td>
                    </tr>
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/20">
                        <td className="px-6 py-3.5 text-gray-500 dark:text-gray-500 font-mono">#1025</td>
                        <td className="px-6 py-3.5 text-gray-700 dark:text-gray-300">Backup_Daily</td>
                        <td className="px-6 py-3.5 text-gray-500 dark:text-gray-500">Oct 25, 2023</td>
                        <td className="px-6 py-3.5 text-right text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 cursor-pointer">Edit</td>
                    </tr>
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/20">
                        <td className="px-6 py-3.5 text-gray-500 dark:text-gray-500 font-mono">#1026</td>
                        <td className="px-6 py-3.5 text-gray-700 dark:text-gray-300">Test_Config_A</td>
                        <td className="px-6 py-3.5 text-gray-500 dark:text-gray-500">Oct 26, 2023</td>
                        <td className="px-6 py-3.5 text-right text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 cursor-pointer">Edit</td>
                    </tr>
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default GenericTool;