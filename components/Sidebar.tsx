import React from 'react';
import { View } from '../types';
import { DashboardIcon, WorkflowIcon, LogsIcon, SettingsIcon } from './icons';

interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    isActive?: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => {
    const baseClasses = "flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer";
    const activeClasses = "bg-red-600 text-white";
    const inactiveClasses = "text-gray-500 hover:bg-gray-200 hover:text-gray-800";
    
    return (
        <li>
            <div onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
                {icon}
                <span>{label}</span>
            </div>
        </li>
    );
}

interface SidebarProps {
    currentView: View;
    setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  return (
    <aside className="w-64 bg-white flex-shrink-0 p-4 border-r border-gray-200 flex flex-col justify-between">
      <div>
        <div className="px-4 mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Alpa <span className="text-red-600">1</span></h2>
        </div>
        <nav>
          <ul>
            <NavItem 
                icon={<DashboardIcon className="w-6 h-6" />} 
                label="Dashboard" 
                isActive={currentView === 'DASHBOARD'}
                onClick={() => setView('DASHBOARD')}
            />
            <NavItem 
                icon={<WorkflowIcon className="w-6 h-6" />} 
                label="Workflows" 
                isActive={currentView === 'WORKFLOWS'}
                onClick={() => setView('WORKFLOWS')}
            />
            <NavItem 
                icon={<LogsIcon className="w-6 h-6" />} 
                label="Logs" 
                isActive={currentView === 'LOGS'}
                onClick={() => setView('LOGS')}
            />
            <NavItem 
                icon={<SettingsIcon className="w-6 h-6" />} 
                label="Settings" 
                isActive={currentView === 'SETTINGS'}
                onClick={() => setView('SETTINGS')}
            />
          </ul>
        </nav>
      </div>
      <div className="text-xs text-gray-400 text-center">
        <p>&copy; 2024 Alpa 1</p>
      </div>
    </aside>
  );
};

export default Sidebar;