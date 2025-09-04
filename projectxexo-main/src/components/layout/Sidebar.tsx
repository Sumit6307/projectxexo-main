'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Settings, 
  Database, 
  LayoutDashboard,
  FolderOpen,
  Save,
  Upload,
  Trash2,
  Edit3
} from 'lucide-react';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import { useApiStore } from '../../stores/simple-api-store';
import DashboardSettings from '../dashboard/DashboardSettings';

interface SidebarProps {
  onShowWidgetLibrary: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onShowWidgetLibrary }) => {
  const { 
    dashboards, 
    currentDashboard, 
    loadDashboard, 
    createDashboard, 
    deleteDashboard,
    renameDashboard
  } = useDashboardStore();
  
  const { connections } = useApiStore();
  const [showDashboardSettings, setShowDashboardSettings] = useState(false);

  const handleCreateDashboard = () => {
    createDashboard('New Dashboard', 'A customizable finance dashboard');
  };



  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          FinBoard
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Finance Dashboard
        </p>
      </div>

      {/* Dashboard Actions */}
      <div className="p-4 space-y-2">
        <button
          onClick={handleCreateDashboard}
          className="w-full flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Dashboard</span>
        </button>

        <button
          onClick={onShowWidgetLibrary}
          className="w-full flex items-center space-x-2 px-3 py-2 text-sm font-medium text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Add Widget</span>
        </button>
      </div>

      {/* Dashboards List */}
      <div className="flex-1 overflow-hidden">
        <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white flex items-center">
            <LayoutDashboard className="h-4 w-4 mr-2" />
            Dashboards
          </h3>
        </div>
        
        <div className="overflow-y-auto h-full">
          {dashboards.length === 0 ? (
            <div className="p-4 text-center text-gray-500 dark:text-gray-400">
              <FolderOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No dashboards yet</p>
            </div>
          ) : (
            <div className="space-y-1 p-2">
              {dashboards.map((dashboard) => (
                <motion.div
                  key={dashboard.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`group relative p-3 rounded-lg cursor-pointer transition-colors ${
                    currentDashboard?.id === dashboard.id
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'
                  }`}
                  onClick={() => loadDashboard(dashboard.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium truncate">
                        {dashboard.name}
                      </h4>
                      <p className="text-xs opacity-75 truncate mt-1">
                        {dashboard.widgets.length} widgets
                      </p>
                    </div>
                    
                    {currentDashboard?.id === dashboard.id && (
                      <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowDashboardSettings(true);
                          }}
                          className="p-1 hover:bg-blue-200 dark:hover:bg-blue-800 rounded text-blue-600 dark:text-blue-400"
                          title="Dashboard Settings"
                        >
                          <Settings className="h-3 w-3" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteDashboard(dashboard.id);
                          }}
                          className="p-1 hover:bg-red-200 dark:hover:bg-red-800 rounded text-red-600 dark:text-red-400"
                          title="Delete"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* API Connections */}
      <div className="border-t border-gray-200 dark:border-gray-700">
        <div className="px-4 py-2">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white flex items-center">
            <Database className="h-4 w-4 mr-2" />
            API Connections
          </h3>
        </div>
        
        <div className="px-2 pb-4 max-h-32 overflow-y-auto">
          {connections.length === 0 ? (
            <div className="p-2 text-center text-gray-500 dark:text-gray-400">
              <p className="text-xs">No connections</p>
            </div>
          ) : (
            <div className="space-y-1">
              {connections.slice(0, 3).map((connection) => (
                <div
                  key={connection.id}
                  className="px-2 py-1 text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 rounded"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="truncate">{connection.name}</span>
                  </div>
                </div>
              ))}
              {connections.length > 3 && (
                <div className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                  +{connections.length - 3} more
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Dashboard Settings Modal */}
      <AnimatePresence>
        {showDashboardSettings && (
          <DashboardSettings 
            onClose={() => setShowDashboardSettings(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Sidebar;
