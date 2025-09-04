'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import Sidebar from './Sidebar';
import Header from './Header';
import DashboardGrid from '../dashboard/DashboardGrid';
import ConfigPanel from '../dashboard/ConfigPanel';
import WidgetLibrary from '../dashboard/WidgetLibrary';

const DashboardLayout: React.FC = () => {
  const { 
    sidebarOpen, 
    configPanelOpen, 
    previewMode,
    currentDashboard 
  } = useDashboardStore();

  const [showWidgetLibrary, setShowWidgetLibrary] = useState(false);

  return (
    <div className="h-screen flex bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-lg z-30"
          >
            <Sidebar onShowWidgetLibrary={() => setShowWidgetLibrary(true)} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Dashboard Content */}
        <main className="flex-1 overflow-hidden relative">
          {currentDashboard ? (
            <DashboardGrid className="h-full" />
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  No Dashboard Selected
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8">
                  Create a new dashboard or select an existing one to get started.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Configuration Panel */}
      <AnimatePresence>
        {configPanelOpen && (
          <motion.aside
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 shadow-lg z-40"
          >
            <ConfigPanel />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Widget Library Modal */}
      <AnimatePresence>
        {showWidgetLibrary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowWidgetLibrary(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full h-[80vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <WidgetLibrary onClose={() => setShowWidgetLibrary(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay for mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => useDashboardStore.getState().toggleSidebar()}
          />
        )}
      </AnimatePresence>

      {/* Preview Mode Overlay */}
      {previewMode && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2"
          >
            <span className="text-sm font-medium">Preview Mode</span>
            <button
              onClick={() => useDashboardStore.getState().togglePreviewMode()}
              className="text-xs bg-blue-700 hover:bg-blue-800 px-2 py-1 rounded transition-colors"
            >
              Exit
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
