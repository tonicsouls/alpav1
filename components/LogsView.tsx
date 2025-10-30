
import React from 'react';
import { LogsIcon } from './icons';

const LogsView: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full flex flex-col items-center justify-center text-center">
      <LogsIcon className="w-16 h-16 text-gray-300 mb-4" />
      <h1 className="text-2xl font-bold text-gray-700">
        System Logs
      </h1>
      <p className="text-gray-500 mt-2 max-w-md">
        This area is under construction. Future updates will include a comprehensive, filterable log of all system activities and processing events.
      </p>
    </div>
  );
};

export default LogsView;
