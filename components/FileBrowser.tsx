
import React from 'react';
import { MockFile } from '../types';
import FileItem from './FileItem';

interface FileBrowserProps {
  files: MockFile[];
}

const FileBrowser: React.FC<FileBrowserProps> = ({ files }) => {
  return (
    <>
      <div className="p-4 border-b border-slate-700/50">
        <h2 className="text-lg font-semibold text-white">Monitored Folder: <span className="text-cyan-400 font-mono text-base">/docs/incoming</span></h2>
      </div>
      <div className="flex-grow p-4 overflow-y-auto">
        {files.length === 0 ? (
           <div className="flex items-center justify-center h-full">
                <p className="text-slate-500">Folder is empty.</p>
            </div>
        ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {files.map(file => (
                    <FileItem key={file.id} file={file} />
                ))}
            </div>
        )}
      </div>
    </>
  );
};

export default FileBrowser;
