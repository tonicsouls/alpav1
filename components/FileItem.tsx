
import React from 'react';
import { MockFile, FileStatus, FileType } from '../types';
import { DocumentIcon, InvoiceIcon, ContractIcon, CheckCircleIcon, XCircleIcon, ClockIcon, SpinnerIcon, LinkIcon, ImageIcon, TextFileIcon } from './icons';

interface FileItemProps {
  file: MockFile;
}

const getStatusInfo = (status: FileStatus): { icon: React.ReactNode; color: string; label: string } => {
  switch (status) {
    case FileStatus.Pending:
      return { icon: <ClockIcon className="w-4 h-4" />, color: 'text-slate-400', label: 'Pending' };
    case FileStatus.Scanning:
      return { icon: <SpinnerIcon className="w-4 h-4 animate-spin" />, color: 'text-cyan-400', label: 'Scanning...' };
    case FileStatus.Validating:
      return { icon: <SpinnerIcon className="w-4 h-4 animate-spin" />, color: 'text-indigo-400', label: 'Validating...' };
    case FileStatus.Success:
      return { icon: <CheckCircleIcon className="w-4 h-4" />, color: 'text-green-400', label: 'Processed' };
    case FileStatus.Error:
      return { icon: <XCircleIcon className="w-4 h-4" />, color: 'text-red-400', label: 'Error' };
    default:
      return { icon: null, color: 'text-slate-500', label: 'Unknown' };
  }
};

const getFileTypeIcon = (type: FileType): React.ReactNode => {
  switch (type) {
    case FileType.TaxForm:
      return <DocumentIcon className="w-12 h-12 mx-auto text-slate-400" />;
    case FileType.Invoice:
      return <InvoiceIcon className="w-12 h-12 mx-auto text-slate-400" />;
    case FileType.Contract:
      return <ContractIcon className="w-12 h-12 mx-auto text-slate-400" />;
    case FileType.Image:
      return <ImageIcon className="w-12 h-12 mx-auto text-slate-400" />;
    case FileType.Text:
      return <TextFileIcon className="w-12 h-12 mx-auto text-slate-400" />;
    default:
      return null;
  }
};

const FileItem: React.FC<FileItemProps> = ({ file }) => {
  const statusInfo = getStatusInfo(file.status);
  const tooltipText = `Original: ${file.originalName}${file.processedName ? `\nTarget: ${file.processedName}` : ''}`;

  return (
    <div className="group relative bg-slate-800 p-3 rounded-lg flex flex-col items-center justify-between space-y-2 border border-slate-700 hover:border-cyan-500 transition-all duration-300">
      <div className="flex-grow flex items-center justify-center w-full">
        {getFileTypeIcon(file.type)}
      </div>
      <div className="w-full text-center">
        <div className="flex items-center justify-center space-x-1.5 text-xs font-mono text-slate-300" title={tooltipText}>
          {file.isSymlink && <LinkIcon className="w-3 h-3 flex-shrink-0 text-cyan-400" />}
          <p className="truncate w-full">
            {file.name}
          </p>
        </div>
        <div className={`flex items-center justify-center space-x-1.5 text-xs ${statusInfo.color}`}>
          {statusInfo.icon}
          <span>{statusInfo.label}</span>
        </div>
      </div>
      {file.validationLog && (
        <div className="absolute inset-x-0 bottom-full mb-2 w-max max-w-xs mx-auto p-2 bg-slate-950 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
          <p className="font-mono">{file.validationLog}</p>
        </div>
      )}
    </div>
  );
};

export default FileItem;
