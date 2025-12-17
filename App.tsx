import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Terminal from './components/Terminal';
import FileManager from './components/FileManager';
import LogViewer from './components/LogViewer';
import ServiceManager from './components/ServiceManager';
import AppInstaller from './components/AppInstaller';
import GenericTool from './components/GenericTool';
import SettingsPanel from './components/SettingsPanel';
import UserManager from './components/UserManager';
import LoginPage from './components/LoginPage';
import SSLManager from './components/SSLManager';
import { View, ServerStats } from './types';
import { ConfigProvider } from './ConfigContext';
import { AuthProvider, useAuth } from './AuthContext';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [currentToolName, setCurrentToolName] = useState<string>('');
  
  // Mock Real-time Data
  const [stats, setStats] = useState<ServerStats>({
    cpu: 12,
    memory: 45,
    disk: 68,
    networkUp: 1.2,
    networkDown: 4.5,
    uptime: '15d 4h 22m'
  });
  
  const [history, setHistory] = useState<{time: string, cpu: number, memory: number}[]>([]);

  useEffect(() => {
    // Simulate live data updates
    const interval = setInterval(() => {
      setStats(prev => {
        const newCpu = Math.min(100, Math.max(0, prev.cpu + (Math.random() * 10 - 5)));
        const newMem = Math.min(100, Math.max(0, prev.memory + (Math.random() * 4 - 2)));
        
        // Update history for chart
        const now = new Date();
        const timeStr = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
        
        setHistory(prevHist => {
          const newHist = [...prevHist, { time: timeStr, cpu: Math.floor(newCpu), memory: Math.floor(newMem) }];
          if (newHist.length > 20) newHist.shift(); // Keep last 20 points
          return newHist;
        });

        return {
          ...prev,
          cpu: Math.floor(newCpu),
          memory: Math.floor(newMem),
          networkUp: Number((Math.random() * 5).toFixed(1)),
          networkDown: Number((Math.random() * 20).toFixed(1)),
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleNavigate = (view: View, toolName?: string) => {
    setCurrentView(view);
    if (toolName) {
      setCurrentToolName(toolName);
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard stats={stats} history={history} onNavigate={handleNavigate} />;
      case View.TERMINAL:
        return <Terminal />;
      case View.FILES:
        return <FileManager />;
      case View.LOGS:
        return <LogViewer />;
      case View.SERVICES:
        return <ServiceManager />;
      case View.APPS:
        return <AppInstaller />;
      case View.GENERIC_TOOL:
        return <GenericTool toolName={currentToolName} />;
      case View.SETTINGS:
        return <SettingsPanel />;
      case View.USERS:
        return <UserManager />;
      case View.SSL_MANAGER:
        return <SSLManager />;
      default:
        return <Dashboard stats={stats} history={history} onNavigate={handleNavigate} />;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="flex h-screen bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300 selection:bg-orange-500/30">
      <Sidebar currentView={currentView} onChangeView={(view) => handleNavigate(view)} />
      
      <main className="flex-1 bg-gray-50 dark:bg-gray-900 relative overflow-hidden transition-colors duration-300">
        {/* Background ambient effects - Only visible in dark mode */}
        <div className="hidden dark:block absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ConfigProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ConfigProvider>
  );
};

export default App;