
import React, { useRef, useEffect } from 'react';

interface LogEntry {
  text: string;
  type: 'normal' | 'command';
}

interface LogPanelProps {
  logs: LogEntry[];
}

const LogPanel: React.FC<LogPanelProps> = ({ logs }) => {
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col flex-grow min-h-0">
      <h2 className="text-lg font-semibold text-white border-b border-slate-700 pb-2 mb-2 flex-shrink-0">
        Process Logs
      </h2>
      <div ref={logContainerRef} className="bg-slate-900/70 p-3 rounded-md flex-grow overflow-y-auto font-mono text-xs text-slate-400 border border-slate-700 space-y-1">
        {logs.map((log, index) => {
          if (log.type === 'command') {
            return (
              <div key={index} className="whitespace-pre-wrap leading-relaxed">
                <span className="text-slate-500 select-none mr-2">$</span>
                <span className="text-cyan-300 bg-slate-800 px-2 py-0.5 rounded-sm">{log.text}</span>
              </div>
            );
          }
          
          const isSuccess = log.text.includes('SUCCESS:');
          const isFailure = log.text.includes('FAILURE:');

          return (
            <p key={index} className="whitespace-pre-wrap leading-relaxed">
              <span className={isSuccess ? 'text-green-400' : isFailure ? 'text-red-400' : ''}>
                {log.text}
              </span>
            </p>
          );
        })}
      </div>
    </div>
  );
};

export default LogPanel;
