
import React, { useState } from 'react';
import { RenameOption, ProcessingAction, Platform } from '../types';
import { useSimulation } from '../hooks/useSimulation';
import ControlPanel from './ControlPanel';
import FileBrowser from './FileBrowser';
import LogPanel from './LogPanel';
import { getInitialFiles } from '../constants';

const Workflows: React.FC = () => {
  const [renameOption, setRenameOption] = useState<RenameOption>('PREFIX');
  const [processingAction, setProcessingAction] = useState<ProcessingAction>('RENAME');
  const [platform, setPlatform] = useState<Platform>('UNIX');
  
  const { files, logs, isSweeping, startSweep, reset } = useSimulation(
    getInitialFiles(),
    renameOption,
    processingAction,
    platform
  );

  return (
    <div className="w-full h-full flex flex-col bg-slate-900 rounded-lg shadow-2xl overflow-hidden border border-slate-700">
       <header className="p-4 border-b border-slate-700">
          <h1 className="text-xl font-bold text-white">
            Workflow Simulation
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Manual control over the document processing pipeline.
          </p>
        </header>
      <div className="flex flex-grow overflow-hidden">
        <aside className="w-1/3 flex flex-col flex-shrink-0 bg-slate-800/50 p-4 border-r border-slate-700 overflow-y-auto">
          <ControlPanel
            isSweeping={isSweeping}
            renameOption={renameOption}
            onRenameOptionChange={setRenameOption}
            processingAction={processingAction}
            onProcessingActionChange={setProcessingAction}
            platform={platform}
            onPlatformChange={setPlatform}
            onStartSweep={startSweep}
            onReset={reset}
          />
          <div className="mt-4 flex-grow">
            <LogPanel logs={logs} />
          </div>
        </aside>
        <div className="flex-1 flex flex-col bg-slate-900 overflow-y-auto">
          <FileBrowser files={files} />
        </div>
      </div>
    </div>
  );
};

export default Workflows;
