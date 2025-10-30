
import React from 'react';
import { RenameOption, ProcessingAction, Platform } from '../types';

interface ControlPanelProps {
  isSweeping: boolean;
  renameOption: RenameOption;
  onRenameOptionChange: (option: RenameOption) => void;
  processingAction: ProcessingAction;
  onProcessingActionChange: (action: ProcessingAction) => void;
  platform: Platform;
  onPlatformChange: (platform: Platform) => void;
  onStartSweep: () => void;
  onReset: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isSweeping,
  renameOption,
  onRenameOptionChange,
  processingAction,
  onProcessingActionChange,
  platform,
  onPlatformChange,
  onStartSweep,
  onReset,
}) => {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-white border-b border-slate-700 pb-2">Controls</h2>
      
      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-400">Processing Action</label>
        <div className="flex space-x-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="processing-action"
              value="RENAME"
              checked={processingAction === 'RENAME'}
              onChange={() => onProcessingActionChange('RENAME')}
              disabled={isSweeping}
              className="form-radio h-4 w-4 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-500"
            />
            <span className="text-slate-300">Rename File</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="processing-action"
              value="SYMLINK"
              checked={processingAction === 'SYMLINK'}
              onChange={() => onProcessingActionChange('SYMLINK')}
              disabled={isSweeping}
              className="form-radio h-4 w-4 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-500"
            />
            <span className="text-slate-300">Create Symlink</span>
          </label>
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-400">Naming Convention</label>
        <div className="flex space-x-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="rename-option"
              value="PREFIX"
              checked={renameOption === 'PREFIX'}
              onChange={() => onRenameOptionChange('PREFIX')}
              disabled={isSweeping}
              className="form-radio h-4 w-4 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-500"
            />
            <span className="text-slate-300">Prefix Hash</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="rename-option"
              value="SUFFIX"
              checked={renameOption === 'SUFFIX'}
              onChange={() => onRenameOptionChange('SUFFIX')}
              disabled={isSweeping}
              className="form-radio h-4 w-4 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-500"
            />
            <span className="text-slate-300">Suffix Hash</span>
          </label>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-400">Target Platform</label>
        <div className="flex space-x-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="platform"
              value="UNIX"
              checked={platform === 'UNIX'}
              onChange={() => onPlatformChange('UNIX')}
              disabled={isSweeping}
              className="form-radio h-4 w-4 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-500"
            />
            <span className="text-slate-300">macOS / Linux</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="platform"
              value="WINDOWS"
              checked={platform === 'WINDOWS'}
              onChange={() => onPlatformChange('WINDOWS')}
              disabled={isSweeping}
              className="form-radio h-4 w-4 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-500"
            />
            <span className="text-slate-300">Windows</span>
          </label>
        </div>
      </div>

      <div className="flex space-x-2 pt-2">
        <button
          onClick={onStartSweep}
          disabled={isSweeping}
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isSweeping ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : 'Start Sweep'}
        </button>
        <button
          onClick={onReset}
          disabled={isSweeping}
          className="w-full bg-slate-700 hover:bg-slate-600 text-slate-300 font-bold py-2 px-4 rounded-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
