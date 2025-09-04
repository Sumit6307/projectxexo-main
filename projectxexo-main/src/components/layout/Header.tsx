'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Menu, 
  Settings, 
  Moon, 
  Sun, 
  Play, 
  Pause, 
  RotateCcw, 
  Redo,
  Lock,
  Unlock,
  Eye,
  EyeOff
} from 'lucide-react';
import { useDashboardStore } from '../../stores/simple-dashboard-store';

const Header: React.FC = () => {
  const { 
    currentDashboard,
    sidebarOpen,
    toggleSidebar,
    toggleConfigPanel,
    togglePreviewMode,
    toggleGridLock,
    gridLocked,
    previewMode,
    updateTheme
  } = useDashboardStore();

  const isDarkMode = currentDashboard?.theme?.mode === 'dark';

  const toggleTheme = () => {
    if (currentDashboard) {
      updateTheme({ 
        mode: isDarkMode ? 'light' : 'dark' 
      });
    }
  };

  return (
    <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {/* Menu Toggle */}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title={sidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
        >
          <Menu className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        </button>

        {/* Dashboard Title */}
        {currentDashboard && (
          <div className="flex items-center space-x-2">
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white truncate max-w-xs">
              {currentDashboard.name}
            </h1>
            {currentDashboard.description && (
              <span className="text-sm text-gray-500 dark:text-gray-400 hidden md:inline">
                • {currentDashboard.description}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Center Section - Dashboard Controls */}
      {currentDashboard && (
        <div className="flex items-center space-x-2">


          {/* Layout Controls */}
          <div className="flex items-center space-x-1">
            <button
              onClick={toggleGridLock}
              className={`p-2 rounded-lg transition-colors ${
                gridLocked 
                  ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
              title={gridLocked ? 'Unlock Grid' : 'Lock Grid'}
            >
              {gridLocked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
            </button>

            <button
              onClick={togglePreviewMode}
              className={`p-2 rounded-lg transition-colors ${
                previewMode 
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
              title={previewMode ? 'Exit Preview' : 'Preview Mode'}
            >
              {previewMode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
      )}

      {/* Right Section */}
      <div className="flex items-center space-x-2">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          ) : (
            <Moon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          )}
        </button>

        {/* Settings */}
        <button
          onClick={toggleConfigPanel}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title="Settings"
        >
          <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        </button>

        {/* Dashboard Stats */}
        {currentDashboard && (
          <div className="hidden md:flex items-center space-x-4 ml-4 pl-4 border-l border-gray-300 dark:border-gray-600">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {currentDashboard.widgets.length} widgets
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Last updated: {new Date(currentDashboard.updatedAt).toLocaleDateString()}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
