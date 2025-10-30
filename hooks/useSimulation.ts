
import { useState, useCallback } from 'react';
import { MockFile, RenameOption, FileStatus, ProcessingAction, Platform, FileType, LogEntry } from '../types';
import { validateDocument } from '../services/crmService';
import { generateSummaryLog } from '../services/llmService';
import { generateCliCommand } from '../services/cliService';
import { getInitialFiles } from '../constants';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const useSimulation = (initialFiles: MockFile[], renameOption: RenameOption, processingAction: ProcessingAction, platform: Platform) => {
  const [files, setFiles] = useState<MockFile[]>(initialFiles);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isSweeping, setIsSweeping] = useState<boolean>(false);

  const addLog = useCallback((message: string, type: 'normal' | 'command' = 'normal') => {
    const timestamp = new Date().toLocaleTimeString();
    const text = type === 'command' ? message : `[${timestamp}] ${message}`;
    setLogs(prev => [...prev, { text, type }]);
  }, []);

  const updateFileStatus = useCallback((fileId: string, status: FileStatus, updates: Partial<MockFile> = {}) => {
    setFiles(prev => prev.map(f => (f.id === fileId ? { ...f, status, ...updates } : f)));
  }, []);

  const startSweep = useCallback(async () => {
    setIsSweeping(true);
    addLog('Starting folder sweep...');
    await delay(500);

    // Use a function call to get a mutable copy for this run
    const filesToProcess = files.map(f => ({ ...f }));

    for (const file of filesToProcess) {
      if (file.status !== FileStatus.Pending) continue;

      // Step 1: Scanning
      updateFileStatus(file.id, FileStatus.Scanning);
      addLog(`Scanning file: ${file.name}`);
      if (file.type === FileType.Image) {
        await delay(500);
        addLog(`Applying OCR to extract text from ${file.name}...`);
      }
      await delay(1000);

      // Step 2: Validating
      updateFileStatus(file.id, FileStatus.Validating);
      addLog(`Validating credentials for ${file.name}...`);
      const validationResult = await validateDocument(file);
      await delay(1000);

      // Step 3: Generate CLI command and simulate local model execution
      if (validationResult.success && validationResult.user) {
        const { user } = validationResult;
        const extensionIndex = file.originalName.lastIndexOf('.');
        const name = file.originalName.substring(0, extensionIndex);
        const extension = file.originalName.substring(extensionIndex);
        
        const processedName = renameOption === 'PREFIX' 
          ? `${user.hash}-${name}${extension}`
          : `${name}-${user.hash}${extension}`;

        addLog(`Generating CLI command for ${file.originalName}...`);
        const command = generateCliCommand(file.originalName, processedName, processingAction, platform);
        addLog(command, 'command');
        await delay(500);

        addLog(`Simulating local model execution (e.g., 'gemma:2b') for validation summary...`);
        const summary = await generateSummaryLog(file, validationResult);
        addLog(summary);
        await delay(500);

        const finalName = processingAction === 'RENAME' ? processedName : file.originalName;
        updateFileStatus(file.id, FileStatus.Success, { 
          name: finalName, 
          userHash: user.hash, 
          validationLog: summary,
          processedName: processedName,
          isSymlink: processingAction === 'SYMLINK',
        });
      } else {
        addLog(`Simulating local model execution (e.g., 'gemma:2b') for validation summary...`);
        const summary = await generateSummaryLog(file, validationResult);
        addLog(summary);
        updateFileStatus(file.id, FileStatus.Error, { validationLog: summary });
      }
      await delay(500);
    }
    
    addLog('Sweep complete.');
    setIsSweeping(false);
  }, [files, addLog, updateFileStatus, renameOption, processingAction, platform]);

  const reset = useCallback(() => {
    setFiles(getInitialFiles());
    setLogs([]);
    setIsSweeping(false);
  }, []);

  return { files, logs, isSweeping, startSweep, reset };
};
