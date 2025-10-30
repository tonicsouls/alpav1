import React, { useState, useCallback } from 'react';
import { getInitialFiles } from '../constants';
import { MockFile, ProcessingMode, WorkflowStep, FileStatus } from '../types';
import { validateDocument } from '../services/crmService';
import UploadPanel from './UploadPanel';
import WorkflowStatus from './WorkflowStatus';

const Dashboard: React.FC = () => {
  const [processingMode, setProcessingMode] = useState<ProcessingMode>('CLOUD');
  const [files, setFiles] = useState<MockFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentFile, setCurrentFile] = useState<MockFile | null>(null);

  const initialSteps: WorkflowStep[] = [
    { id: 'ANALYZE', name: 'Analyze Document Content', status: 'waiting' },
    { id: 'VALIDATE', name: 'Validate Customer in CRM', status: 'waiting' },
    { id: 'RENAME', name: 'Rename File', status: 'waiting' },
  ];
  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>(initialSteps);

  const resetWorkflow = useCallback(() => {
    setWorkflowSteps(initialSteps);
    setCurrentFile(null);
  }, [initialSteps]);

  const updateStepStatus = useCallback((stepId: string, status: 'waiting' | 'active' | 'complete' | 'error', message?: string) => {
    setWorkflowSteps(prev => 
      prev.map(step => 
        step.id === stepId ? { ...step, status, message } : step
      )
    );
  }, []);
  
  const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

  const handleProcess = useCallback(async () => {
    const filesToProcess = getInitialFiles();
    setFiles(filesToProcess);
    setIsProcessing(true);
    setCurrentFile(null);
    setWorkflowSteps(initialSteps);

    for (const file of filesToProcess) {
      setCurrentFile(file);
      // Reset steps for the current file to show a fresh start
      setWorkflowSteps(initialSteps);
      
      // Step 1: Analyze
      updateStepStatus('ANALYZE', 'active', `Scanning ${file.name}...`);
      await delay(1000);
      updateStepStatus('ANALYZE', 'complete', 'Analysis complete.');
      
      // Step 2: Validate
      updateStepStatus('VALIDATE', 'active', `Matching with CRM records...`);
      const validationResult = await validateDocument(file);
      await delay(1500);

      if (validationResult.success) {
        updateStepStatus('VALIDATE', 'complete', `Customer "${validationResult.user?.name}" found.`);
        
        // Step 3: Rename
        updateStepStatus('RENAME', 'active', `Generating new filename...`);
        await delay(1000);
        updateStepStatus('RENAME', 'complete', 'File ready for rename.');
        
        setFiles(prev => prev.map(f => f.id === file.id ? {...f, status: FileStatus.Success} : f));
      } else {
        updateStepStatus('VALIDATE', 'error', validationResult.reason);
        updateStepStatus('RENAME', 'waiting', 'Awaiting successful validation.');
         setFiles(prev => prev.map(f => f.id === file.id ? {...f, status: FileStatus.Error} : f));
      }
      
      // Pause to show the final status for this file
      await delay(2000);
    }
    
    setIsProcessing(false);
    // After a brief pause, reset the UI to its initial state
    await delay(1000);
    resetWorkflow();
  }, [updateStepStatus, resetWorkflow, initialSteps]);

  return (
    <>
      <header>
        <h1 className="text-4xl font-bold text-gray-800">
          <span className="text-red-600">Alpa 1</span> Document Processor
        </h1>
        <p className="text-gray-500 mt-1">
          Automated file analysis, validation, and organization powered by AI.
        </p>
      </header>

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-10 mt-8">
        <UploadPanel 
          processingMode={processingMode}
          onProcessingModeChange={setProcessingMode}
          onProcess={handleProcess}
          isProcessing={isProcessing}
        />
        <WorkflowStatus 
          steps={workflowSteps}
          currentFile={currentFile}
          isProcessing={isProcessing}
        />
      </div>
    </>
  );
};

export default Dashboard;