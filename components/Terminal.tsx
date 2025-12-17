import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Sparkles, Send } from 'lucide-react';
import { generateTerminalCommand } from '../services/geminiService';

const Terminal: React.FC = () => {
  const [history, setHistory] = useState<string[]>([
    "Welcome to NexusPanel Shell v2.1.0",
    "Type 'help' for available commands or start with '?' to ask AI.",
    "",
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = async (cmd: string) => {
    const cleanCmd = cmd.trim();
    if (!cleanCmd) return;

    setHistory(prev => [...prev, `root@nexus:~$ ${cleanCmd}`]);
    setInput('');

    // AI Command Generation Mode
    if (cleanCmd.startsWith('?')) {
      const prompt = cleanCmd.slice(1).trim();
      setIsLoading(true);
      const generatedCmd = await generateTerminalCommand(prompt);
      setIsLoading(false);
      setHistory(prev => [
        ...prev, 
        `\x1b[36m> AI Suggestion:\x1b[0m ${generatedCmd}`,
        `\x1b[90m(Press Enter to execute if copied)\x1b[0m`
      ]);
      return;
    }

    // Mock Commands
    switch (cleanCmd) {
      case 'clear':
        setHistory([]);
        break;
      case 'ls':
        setHistory(prev => [...prev, "var  etc  home  config.json  server.log  .env"]);
        break;
      case 'pwd':
        setHistory(prev => [...prev, "/root"]);
        break;
      case 'whoami':
        setHistory(prev => [...prev, "root"]);
        break;
      case 'help':
        setHistory(prev => [...prev, 
          "Available commands: ls, pwd, whoami, clear, help",
          "AI Mode: Start command with '?' (e.g., '? update packages')"
        ]);
        break;
      default:
        setHistory(prev => [...prev, `bash: ${cleanCmd}: command not found`]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  };

  return (
    <div className="flex flex-col h-full p-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="flex items-center justify-between mb-4">
        <div>
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <TerminalIcon className="w-6 h-6 text-green-500 dark:text-green-400" />
            Web Terminal
           </h2>
           <p className="text-gray-500 dark:text-gray-400 text-sm">Secure shell access with AI assistance</p>
        </div>
      </div>

      <div className="flex-1 bg-black rounded-xl border border-gray-300 dark:border-gray-800 shadow-2xl overflow-hidden flex flex-col font-mono text-sm">
        {/* Terminal Header */}
        <div className="bg-gray-900 border-b border-gray-800 p-2 flex items-center justify-between px-4">
           <div className="flex space-x-2">
             <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
             <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
             <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
           </div>
           <div className="text-gray-500 text-xs">root@nexus-server: ~</div>
        </div>

        {/* Terminal Output */}
        <div className="flex-1 p-4 overflow-y-auto space-y-1 text-gray-300">
          {history.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap break-all">
                {/* Simple ANSI color parsing simulation */}
                {line.startsWith('root@nexus') ? (
                    <span className="text-green-400">{line}</span>
                ) : line.includes('AI Suggestion') ? (
                    <span className="text-cyan-400">{line.replace('\x1b[36m', '').replace('\x1b[0m', '')}</span>
                ) : (
                    <span>{line}</span>
                )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center space-x-2 text-cyan-500 animate-pulse">
              <Sparkles className="w-4 h-4" />
              <span>AI is generating command...</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-gray-900 border-t border-gray-800 flex items-center">
          <span className="text-green-500 mr-2 font-bold">root@nexus:~$</span>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-600"
            placeholder="Type 'help' or '? how to list files'"
            autoFocus
          />
          <button onClick={() => handleCommand(input)} className="text-gray-500 hover:text-white">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="mt-4 flex gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              SSH Connected (Port 22)
          </div>
          <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Latency: 24ms
          </div>
      </div>
    </div>
  );
};

export default Terminal;