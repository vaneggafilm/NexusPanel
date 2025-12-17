import React, { useState } from 'react';
import { INITIAL_LOGS } from '../constants';
import { LogEntry } from '../types';
import { Search, Filter, Cpu, Info, AlertTriangle, XCircle, Bot } from 'lucide-react';
import { analyzeLogEntry } from '../services/geminiService';

const LogViewer: React.FC = () => {
  const [logs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async (log: LogEntry) => {
    setSelectedLog(log);
    setAnalysis(null);
    setIsAnalyzing(true);
    const result = await analyzeLogEntry(log.message);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'ERROR': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'WARN': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      default: return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  const getLevelStyle = (level: string) => {
      switch (level) {
        case 'ERROR': return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-400/10 border-red-200 dark:border-red-400/20';
        case 'WARN': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-400/10 border-yellow-200 dark:border-yellow-400/20';
        default: return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-400/10 border-blue-200 dark:border-blue-400/20';
      }
  };

  return (
    <div className="flex h-full bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Log List */}
      <div className={`flex-1 p-6 flex flex-col ${selectedLog ? 'w-2/3' : 'w-full'} transition-all`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">System Logs</h2>
          <div className="flex space-x-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400 dark:text-gray-500" />
              <input 
                type="text" 
                placeholder="Search logs..." 
                className="pl-9 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-1 focus:ring-blue-500 outline-none shadow-sm"
              />
            </div>
            <button className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white shadow-sm">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-y-auto h-full">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-medium sticky top-0 backdrop-blur-md">
                <tr>
                  <th className="p-4 w-32">Timestamp</th>
                  <th className="p-4 w-24">Level</th>
                  <th className="p-4 w-32">Service</th>
                  <th className="p-4">Message</th>
                  <th className="p-4 w-24">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group">
                    <td className="p-4 text-gray-500 dark:text-gray-500 text-xs font-mono whitespace-nowrap">{log.timestamp}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded text-xs border ${getLevelStyle(log.level)}`}>
                        {getLevelIcon(log.level)}
                        <span>{log.level}</span>
                      </span>
                    </td>
                    <td className="p-4 text-gray-700 dark:text-gray-300 text-sm font-medium">{log.service}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-400 text-sm truncate max-w-xs">{log.message}</td>
                    <td className="p-4">
                        <button 
                          onClick={() => handleAnalyze(log)}
                          className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                           <Bot className="w-3 h-3" />
                           <span>Analyze</span>
                        </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Analysis Panel */}
      {selectedLog && (
        <div className="w-96 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 p-6 flex flex-col shadow-2xl z-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                AI Analysis
            </h3>
            <button onClick={() => setSelectedLog(null)} className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
                <XCircle className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <span className="text-xs text-gray-500 uppercase block mb-2">Original Log</span>
                <p className="text-sm text-gray-700 dark:text-gray-300 font-mono break-words">{selectedLog.message}</p>
            </div>

            <div className="relative">
                {isAnalyzing ? (
                    <div className="flex flex-col items-center justify-center py-12 text-purple-500 dark:text-purple-400 space-y-3">
                        <div className="w-8 h-8 border-2 border-purple-500 dark:border-purple-400 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-sm animate-pulse">Consulting Gemini knowledge base...</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/10 border border-purple-200 dark:border-purple-500/20">
                            <span className="text-xs text-purple-600 dark:text-purple-400 uppercase block mb-2 font-bold">Explanation & Fix</span>
                            <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                                {analysis}
                            </p>
                        </div>
                        <button className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                            Apply Fix (Simulated)
                        </button>
                    </div>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogViewer;