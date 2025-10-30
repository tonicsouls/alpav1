
import React from 'react';
import { SettingsIcon } from './icons';

const SettingsView: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full flex flex-col items-center justify-center text-center">
      <SettingsIcon className="w-16 h-16 text-gray-300 mb-4" />
      <h1 className="text-2xl font-bold text-gray-700">
        Application Settings
      </h1>
      <p className="text-gray-500 mt-2 max-w-md">
        This section is not yet implemented. Configuration options for processing modes, API keys, and notification preferences will be available here in a future release.
      </p>
    </div>
  );
};

export default SettingsView;
