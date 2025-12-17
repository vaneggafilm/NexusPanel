import React from 'react';
import { MOCK_FILES } from '../constants';
import { File, Folder, MoreVertical, Download, Trash2, Edit } from 'lucide-react';

const FileManager: React.FC = () => {
  return (
    <div className="p-8 h-full flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">File Manager</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">/var/www/html</p>
        </div>
        <div className="flex space-x-3">
            <button className="px-4 py-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-white rounded-lg text-sm border border-gray-200 dark:border-gray-700 transition-colors shadow-sm">
                New Folder
            </button>
            <label className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors cursor-pointer shadow-md shadow-blue-500/20">
                Upload File
                <input type="file" className="hidden" />
            </label>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col shadow-sm">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-sm font-medium text-gray-500 dark:text-gray-400">
          <div className="col-span-6 pl-2">Name</div>
          <div className="col-span-2">Size</div>
          <div className="col-span-2">Permissions</div>
          <div className="col-span-2 text-right pr-4">Actions</div>
        </div>

        {/* File List */}
        <div className="overflow-y-auto flex-1">
          {MOCK_FILES.map((file, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors items-center group">
              <div className="col-span-6 flex items-center space-x-3 pl-2">
                {file.type === 'folder' ? (
                  <Folder className="w-5 h-5 text-yellow-500 fill-yellow-500/20" />
                ) : (
                  <File className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                )}
                <span className="text-gray-700 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-white transition-colors cursor-pointer font-medium">
                    {file.name}
                </span>
              </div>
              <div className="col-span-2 text-sm text-gray-500 dark:text-gray-400 font-mono">{file.size}</div>
              <div className="col-span-2 text-sm text-gray-500 dark:text-gray-500 font-mono">{file.permissions}</div>
              <div className="col-span-2 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity pr-2">
                <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-gray-400 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white">
                    <Edit className="w-4 h-4" />
                </button>
                <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-gray-400 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white">
                    <Download className="w-4 h-4" />
                </button>
                <button className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-gray-400 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                    <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FileManager;