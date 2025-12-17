import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ConfigContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  appName: string;
  setAppName: (name: string) => void;
  logo: string | null;
  setLogo: (logo: string | null) => void;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [appName, setAppName] = useState('NexusPanel');
  const [logo, setLogo] = useState<string | null>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ConfigContext.Provider value={{ theme, toggleTheme, appName, setAppName, logo, setLogo }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (context === undefined) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};