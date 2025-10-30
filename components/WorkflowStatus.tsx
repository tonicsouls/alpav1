
import React from 'react';
import { WorkflowStep, MockFile } from '../types';
import { DocumentIcon, EyeIcon, PencilIcon, SpinnerIcon, CheckCircleIcon, XCircleIcon } from './icons';

interface WorkflowStatusProps {
  steps: WorkflowStep[];
  currentFile: MockFile | null;
  isProcessing: boolean;
}

const getIconForStep = (stepId: string) => {
    switch (stepId) {
        case 'ANALYZE': return <DocumentIcon className="w-6 h-6" />;
        case 'VALIDATE': return <EyeIcon className="w-6 h-6" />;
        case 'RENAME': return <PencilIcon className="w-6 h-6" />;
        default: return null;
    }
}

const getStatusIndicator = (status: WorkflowStep['status']) => {
    switch(status) {
        case 'active': return <SpinnerIcon className="w-5 h-5 text-blue-500 animate-spin" />;
        case 'complete': return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
        case 'error': return <XCircleIcon className="w-5 h-5 text-red-500" />;
        case 'waiting': return <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />;
    }
}


const WorkflowStatus: React.FC<WorkflowStatusProps> = ({ steps, currentFile, isProcessing }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col">
      <h2 className="text-lg font-semibold text-gray-700 border-b border-gray-200 pb-3 mb-6">
        2. Workflow Status
      </h2>

      {!isProcessing && !currentFile && (
         <div className="flex flex-grow items-center justify-center h-full text-center text-gray-500">
            <p>Waiting to start...</p>
        </div>
      )}

      {isProcessing && currentFile && (
        <div className="flex flex-col">
            <div className="mb-6">
                <p className="text-sm text-gray-500">Processing File:</p>
                <p className="font-semibold text-gray-800 truncate" title={currentFile.name}>
                    {currentFile.name}
                </p>
            </div>
            <div className="space-y-4">
                {steps.map((step, index) => (
                    <div key={step.id} className="flex items-start space-x-4">
                        <div className="flex flex-col items-center">
                            <div className={`flex items-center justify-center w-12 h-12 rounded-full ${step.status !== 'waiting' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                               {getIconForStep(step.id)}
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`w-0.5 h-6 mt-2 ${step.status === 'complete' ? 'bg-red-500' : 'bg-gray-200'}`}></div>
                            )}
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-800">{step.name}</h3>
                            <div className="flex items-center space-x-2 text-sm mt-1">
                                {getStatusIndicator(step.status)}
                                <span className={`${
                                    step.status === 'error' ? 'text-red-500' : 'text-gray-500'
                                }`}>
                                    {step.message || (step.status.charAt(0).toUpperCase() + step.status.slice(1))}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default WorkflowStatus;