import React, { useRef } from 'react';
import { useConfig } from '../ConfigContext';
import { Moon, Sun, Type, Save, Image as ImageIcon, Upload, X } from 'lucide-react';

const SettingsPanel: React.FC = () => {
  const { theme, toggleTheme, appName, setAppName, logo, setLogo } = useConfig();
  const [tempName, setTempName] = React.useState(appName);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveName = () => {
    setAppName(tempName);
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetLogo = () => {
    setLogo(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="p-8 h-full flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="mb-8 border-b border-gray-200 dark:border-gray-800 pb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Settings</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Customize your panel experience</p>
      </div>

      <div className="space-y-8 max-w-2xl">
        {/* Appearance Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-300">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            {theme === 'dark' ? <Moon className="w-5 h-5 mr-2 text-blue-500" /> : <Sun className="w-5 h-5 mr-2 text-orange-500" />}
            Appearance
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Interface Theme</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Toggle between light and dark modes</p>
            </div>
            <button 
              onClick={toggleTheme}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                theme === 'dark' ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>

        {/* White Labeling Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-300">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Type className="w-5 h-5 mr-2 text-green-500" />
            Branding (White Label)
          </h3>
          
          <div className="space-y-6">
            {/* App Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Application Name</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
                  placeholder="Enter custom name"
                />
                <button 
                  onClick={handleSaveName}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center gap-2 transition-colors font-medium"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                This name will appear in the sidebar and browser title.
              </p>
            </div>

            {/* Logo Upload */}
            <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Custom Logo</label>
               <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 flex items-center justify-center overflow-hidden shrink-0">
                      {logo ? (
                          <img src={logo} alt="Preview" className="w-full h-full object-contain" />
                      ) : (
                          <ImageIcon className="w-8 h-8 text-gray-400" />
                      )}
                  </div>
                  <div className="flex-1">
                      <div className="flex gap-2 mb-2">
                          <label className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 text-sm font-medium text-gray-700 dark:text-white flex items-center gap-2 transition-colors">
                              <Upload className="w-4 h-4" />
                              Upload Image
                              <input 
                                  ref={fileInputRef}
                                  type="file" 
                                  accept="image/*" 
                                  className="hidden" 
                                  onChange={handleLogoUpload}
                              />
                          </label>
                          {logo && (
                            <button 
                                onClick={handleResetLogo}
                                className="px-4 py-2 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium hover:bg-red-100 dark:hover:bg-red-500/20 flex items-center gap-2 transition-colors"
                            >
                                <X className="w-4 h-4" />
                                Reset
                            </button>
                          )}
                      </div>
                      <p className="text-xs text-gray-500">
                          Recommended size: 64x64px. Supports PNG, JPG, SVG.
                      </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;