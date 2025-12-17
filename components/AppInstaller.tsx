import React, { useState } from 'react';
import { Download, CheckCircle, Server, Globe, Shield, Database, LayoutTemplate, X, Loader2 } from 'lucide-react';

interface InstallConfig {
  domain: string;
  title: string;
  adminUser: string;
  adminEmail: string;
}

const AppInstaller: React.FC = () => {
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [installStep, setInstallStep] = useState<number>(0); // 0: Idle, 1: Installing, 2: Success
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  
  const [config, setConfig] = useState<InstallConfig>({
    domain: 'example.com',
    title: 'My Awesome Site',
    adminUser: 'admin',
    adminEmail: 'admin@example.com'
  });

  const apps = [
    {
      id: 'wordpress',
      name: 'WordPress',
      version: '6.4.2',
      description: 'The world\'s most popular CMS. Perfect for blogs, portfolios, and business sites.',
      icon: LayoutTemplate,
      color: 'text-blue-500 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-400/10',
      borderColor: 'border-blue-200 dark:border-blue-400/20'
    },
    {
      id: 'node',
      name: 'Node.js Starter',
      version: '20 LTS',
      description: 'A production-ready Node.js environment with PM2 and Nginx reverse proxy pre-configured.',
      icon: Server,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-400/10',
      borderColor: 'border-green-200 dark:border-green-400/20'
    },
    {
      id: 'docker',
      name: 'Docker Registry',
      version: 'Latest',
      description: 'Private Docker registry instance with UI for managing your container images.',
      icon: Database,
      color: 'text-cyan-600 dark:text-cyan-400',
      bgColor: 'bg-cyan-100 dark:bg-cyan-400/10',
      borderColor: 'border-cyan-200 dark:border-cyan-400/20'
    }
  ];

  const startInstall = () => {
    setInstallStep(1);
    setProgress(0);
    
    const steps = [
      { msg: 'Downloading WordPress Core...', prog: 15 },
      { msg: 'Extracting files to /var/www/html...', prog: 30 },
      { msg: 'Creating MySQL Database (wp_nexus)...', prog: 50 },
      { msg: 'Configuring Nginx Virtual Host...', prog: 75 },
      { msg: 'Generating SSL Certificates (Let\'s Encrypt)...', prog: 85 },
      { msg: 'Finalizing Installation...', prog: 95 },
      { msg: 'Done!', prog: 100 }
    ];

    let currentStep = 0;

    const interval = setInterval(() => {
      if (currentStep >= steps.length) {
        clearInterval(interval);
        setInstallStep(2);
        return;
      }
      
      setStatusMessage(steps[currentStep].msg);
      setProgress(steps[currentStep].prog);
      currentStep++;
    }, 800);
  };

  const reset = () => {
    setInstallStep(0);
    setSelectedApp(null);
    setProgress(0);
  };

  return (
    <div className="p-8 h-full flex flex-col overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">App Installer</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">One-click deployment for popular applications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app) => (
          <div key={app.id} className="bg-white dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-all flex flex-col h-full shadow-sm dark:shadow-none">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${app.bgColor} ${app.color}`}>
                <app.icon className="w-8 h-8" />
              </div>
              <span className="text-xs font-mono bg-gray-100 dark:bg-gray-900 text-gray-500 dark:text-gray-400 px-2 py-1 rounded">
                v{app.version}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{app.name}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 flex-1">
              {app.description}
            </p>
            <button 
              onClick={() => setSelectedApp(app.id)}
              className="w-full py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white text-gray-700 dark:text-gray-200 rounded-lg transition-colors font-medium flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Install</span>
            </button>
          </div>
        ))}
      </div>

      {/* Installation Modal */}
      {selectedApp === 'wordpress' && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-500/10 rounded-lg">
                  <LayoutTemplate className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Install WordPress</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Configure your new deployment</p>
                </div>
              </div>
              {!installStep && (
                <button onClick={reset} className="text-gray-400 hover:text-gray-900 dark:hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {installStep === 0 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Domain</label>
                      <input 
                        type="text" 
                        value={config.domain}
                        onChange={(e) => setConfig({...config, domain: e.target.value})}
                        className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm focus:border-blue-500 outline-none transition-colors" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Site Title</label>
                      <input 
                        type="text" 
                        value={config.title}
                        onChange={(e) => setConfig({...config, title: e.target.value})}
                        className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm focus:border-blue-500 outline-none transition-colors" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Admin Username</label>
                    <input 
                      type="text" 
                      value={config.adminUser}
                      onChange={(e) => setConfig({...config, adminUser: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm focus:border-blue-500 outline-none transition-colors" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Admin Email</label>
                    <input 
                      type="email" 
                      value={config.adminEmail}
                      onChange={(e) => setConfig({...config, adminEmail: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm focus:border-blue-500 outline-none transition-colors" 
                    />
                  </div>

                  <div className="p-3 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-lg flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-blue-500 dark:text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700 dark:text-blue-200">
                      NexusPanel will automatically configure an SSL certificate, set up a secure MySQL database, and harden the file permissions for this installation.
                    </p>
                  </div>
                </div>
              )}

              {installStep === 1 && (
                <div className="py-8 flex flex-col items-center text-center">
                  <div className="relative w-20 h-20 mb-6">
                     <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle className="text-gray-300 dark:text-gray-700 stroke-current" strokeWidth="8" cx="50" cy="50" r="40" fill="transparent"></circle>
                        <circle className="text-blue-500 progress-ring__circle stroke-current transition-all duration-300" strokeWidth="8" strokeLinecap="round" cx="50" cy="50" r="40" fill="transparent" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * progress) / 100}></circle>
                     </svg>
                     <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-sm font-bold text-gray-900 dark:text-white">
                        {progress}%
                     </div>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Installing WordPress...</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 animate-pulse">{statusMessage}</p>
                </div>
              )}

              {installStep === 2 && (
                <div className="py-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Installation Complete!</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 max-w-xs">
                    WordPress has been successfully installed on <strong>{config.domain}</strong>.
                  </p>
                  
                  <div className="bg-gray-100 dark:bg-gray-950 rounded-lg p-4 w-full text-left border border-gray-200 dark:border-gray-800 mb-6">
                    <div className="flex justify-between text-xs mb-2">
                        <span className="text-gray-500">Login URL:</span>
                        <span className="text-blue-600 dark:text-blue-400">{config.domain}/wp-admin</span>
                    </div>
                    <div className="flex justify-between text-xs mb-2">
                        <span className="text-gray-500">Username:</span>
                        <span className="text-gray-800 dark:text-gray-300">{config.adminUser}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Password:</span>
                        <span className="text-gray-800 dark:text-gray-300 font-mono">********</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/30">
              {installStep === 0 && (
                <button 
                  onClick={startInstall}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/20"
                >
                  <Download className="w-4 h-4" />
                  <span>Install WordPress</span>
                </button>
              )}
              {installStep === 2 && (
                <button 
                  onClick={reset}
                  className="w-full py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg font-semibold transition-colors"
                >
                  Return to Store
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppInstaller;