
import React from 'react';
import { ProcessingMode } from '../types';
import { UploadCloudIcon } from './icons';

interface UploadPanelProps {
  processingMode: ProcessingMode;
  onProcessingModeChange: (mode: ProcessingMode) => void;
  onProcess: () => void;
  isProcessing: boolean;
}

const UploadPanel: React.FC<UploadPanelProps> = ({ processingMode, onProcessingModeChange, onProcess, isProcessing }) => {
  const ModeButton: React.FC<{ mode: ProcessingMode, label: string }> = ({ mode, label }) => {
    const isActive = processingMode === mode;
    return (
      <button
        onClick={() => onProcessingModeChange(mode)}
        disabled={isProcessing}
        className={`px-6 py-2 rounded-md font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ${
          isActive ? 'bg-red-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-50'
        }`}
      >
        {label}
      </button>
    );
  };
    
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col">
      <h2 className="text-lg font-semibold text-gray-700 border-b border-gray-200 pb-3">
        1. Configure & Upload
      </h2>
      
      <div className="my-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">Processing Mode</label>
        <div className="inline-flex p-1 bg-gray-100 rounded-lg border border-gray-200">
          <ModeButton mode="CLOUD" label="Cloud AI" />
          <ModeButton mode="LOCAL" label="Local Model" />
        </div>
      </div>
      
      <div 
        onClick={!isProcessing ? onProcess : undefined}
        className={`flex-grow flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 text-center transition-colors ${!isProcessing ? 'cursor-pointer hover:border-red-400 hover:bg-red-50' : 'bg-gray-100 cursor-not-allowed'}`}
      >
        <UploadCloudIcon className="w-12 h-12 text-gray-400 mb-2" />
        <p className="text-gray-600 font-semibold">
          {isProcessing ? 'Processing documents...' : 'Click to upload or drag and drop'}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          TXT, MD, CSV, or other text files
        </p>
        {!isProcessing && (
            <button className="mt-4 bg-red-600 text-white text-sm font-semibold py-2 px-5 rounded-md hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                Browse Files
            </button>
        )}
      </div>
    </div>
  );
};

export default UploadPanel;
