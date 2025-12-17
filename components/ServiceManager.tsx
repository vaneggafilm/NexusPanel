import React from 'react';
import { INITIAL_SERVICES } from '../constants';
import { Play, Square, RotateCw, Settings } from 'lucide-react';

const ServiceManager: React.FC = () => {
    return (
        <div className="p-8 h-full bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Service Management</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Control systemd services</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {INITIAL_SERVICES.map((service, idx) => (
                    <div key={idx} className="bg-white dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-all group shadow-sm dark:shadow-none">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-lg text-gray-900 dark:text-white capitalize">{service.name}</h3>
                                <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs mt-1 ${
                                    service.status === 'running' ? 'bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-500/20' : 
                                    service.status === 'failed' ? 'bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-500/20' : 
                                    'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                                }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                        service.status === 'running' ? 'bg-green-500 animate-pulse' : 
                                        service.status === 'failed' ? 'bg-red-500' : 
                                        'bg-gray-400'
                                    }`}></span>
                                    {service.status}
                                </div>
                            </div>
                            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white p-1">
                                <Settings className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="bg-gray-50 dark:bg-gray-900/50 p-2 rounded border border-gray-100 dark:border-gray-800">
                                <span className="block text-xs text-gray-500">CPU</span>
                                <span className="text-sm font-mono text-gray-700 dark:text-gray-300">{service.cpu}%</span>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-900/50 p-2 rounded border border-gray-100 dark:border-gray-800">
                                <span className="block text-xs text-gray-500">Memory</span>
                                <span className="text-sm font-mono text-gray-700 dark:text-gray-300">{service.memory} MB</span>
                            </div>
                        </div>

                        <div className="flex space-x-2 border-t border-gray-100 dark:border-gray-700 pt-4">
                             <button className="flex-1 flex items-center justify-center p-2 bg-gray-100 dark:bg-gray-700/50 hover:bg-green-100 dark:hover:bg-green-600/20 text-gray-500 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 rounded transition-colors" title="Start">
                                <Play className="w-4 h-4" />
                             </button>
                             <button className="flex-1 flex items-center justify-center p-2 bg-gray-100 dark:bg-gray-700/50 hover:bg-blue-100 dark:hover:bg-blue-600/20 text-gray-500 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 rounded transition-colors" title="Restart">
                                <RotateCw className="w-4 h-4" />
                             </button>
                             <button className="flex-1 flex items-center justify-center p-2 bg-gray-100 dark:bg-gray-700/50 hover:bg-red-100 dark:hover:bg-red-600/20 text-gray-500 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 rounded transition-colors" title="Stop">
                                <Square className="w-4 h-4" />
                             </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ServiceManager;