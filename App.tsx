
import React, { useState } from 'react';
import { View } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Workflows from './components/Workflows';
import LogsView from './components/LogsView';
import SettingsView from './components/SettingsView';

const App: React.FC = () => {
  const [view, setView] = useState<View>('DASHBOARD');

  const renderView = () => {
    switch (view) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'WORKFLOWS':
        return <Workflows />;
      case 'LOGS':
        return <LogsView />;
      case 'SETTINGS':
        return <SettingsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans antialiased">
      <Sidebar currentView={view} setView={setView} />
      <main className="flex-1 flex flex-col p-6 md:p-10 overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
