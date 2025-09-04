'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  Palette, 
  Settings, 
  Database, 
  Layout,
  Save,
  Trash2
} from 'lucide-react';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import { useApiStore } from '../../stores/simple-api-store';

const ConfigPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'theme' | 'api' | 'widget'>('general');
  
  const { 
    currentDashboard,
    selectedWidget,
    widgets,
    toggleConfigPanel,
    updateTheme,
    updateWidget,
    deleteWidget
  } = useDashboardStore();
  
  const { connections } = useApiStore();

  const selectedWidgetData = selectedWidget ? widgets.find(w => w.id === selectedWidget) : null;

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'theme', label: 'Theme', icon: Palette },
    { id: 'api', label: 'APIs', icon: Database },
    ...(selectedWidgetData ? [{ id: 'widget', label: 'Widget', icon: Layout }] : [])
  ] as const;

  const handleThemeChange = (key: string, value: any) => {
    updateTheme({ [key]: value });
  };

  const handleWidgetUpdate = (updates: any) => {
    if (selectedWidget) {
      updateWidget(selectedWidget, updates);
    }
  };

  const renderGeneralTab = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Dashboard Name
        </label>
        <input
          type="text"
          value={currentDashboard?.name || ''}
          onChange={(e) => {
            if (currentDashboard) {
              // Dashboard name editing would need to be handled through renameDashboard
              // For now, we'll just not update directly
            }
          }}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Description
        </label>
        <textarea
          value={currentDashboard?.description || ''}
          onChange={(e) => {
            // Dashboard description editing handled through dashboard settings
          }}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Grid Settings
        </label>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Columns</span>
            <input
              type="number"
              min="6"
              max="24"
              value={currentDashboard?.layout.grid.cols || 12}
              onChange={(e) => {
                // Grid layout editing removed - use dashboard settings
              }}
              className="w-16 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Cell Size</span>
            <input
              type="number"
              min="50"
              max="200"
              value={currentDashboard?.layout.grid.cellSize || 100}
              onChange={(e) => {
                // Grid cell size editing removed - use dashboard settings
              }}
              className="w-16 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderThemeTab = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Theme Mode
        </label>
        <select
          value={currentDashboard?.theme.mode || 'light'}
          onChange={(e) => handleThemeChange('mode', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="auto">Auto</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Primary Color
        </label>
        <input
          type="color"
          value={currentDashboard?.theme.primaryColor || '#3b82f6'}
          onChange={(e) => handleThemeChange('primaryColor', e.target.value)}
          className="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-md cursor-pointer"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Background Color
        </label>
        <input
          type="color"
          value={currentDashboard?.theme.backgroundColor || '#f8fafc'}
          onChange={(e) => handleThemeChange('backgroundColor', e.target.value)}
          className="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-md cursor-pointer"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Card Background
        </label>
        <input
          type="color"
          value={currentDashboard?.theme.cardBackground || '#ffffff'}
          onChange={(e) => handleThemeChange('cardBackground', e.target.value)}
          className="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-md cursor-pointer"
        />
      </div>
    </div>
  );

  const renderApiTab = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          API Connections
        </h3>
        <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          Add API
        </button>
      </div>

      {connections.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <Database className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No API connections configured</p>
          <p className="text-sm mt-1">Add your first API to start pulling in data</p>
        </div>
      ) : (
        <div className="space-y-3">
          {connections.map((connection) => (
            <div
              key={connection.id}
              className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {connection.name}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {connection.url}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">Active</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderWidgetTab = () => {
    if (!selectedWidgetData) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Widget Settings
          </h3>
          <button
            onClick={() => selectedWidget && deleteWidget(selectedWidget)}
            className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-md transition-colors"
            title="Delete Widget"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Widget Title
          </label>
          <input
            type="text"
            value={selectedWidgetData.title}
            onChange={(e) => handleWidgetUpdate({ title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Widget Type
          </label>
          <select
            value={selectedWidgetData.type}
            onChange={(e) => handleWidgetUpdate({ type: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="card">Card</option>
            <option value="chart">Chart</option>
            <option value="table">Table</option>
            <option value="metric">Metric</option>
            <option value="list">List</option>
            <option value="gauge">Gauge</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Refresh Interval (seconds)
          </label>
          <input
            type="number"
            min="30"
            value={selectedWidgetData.refreshInterval || 300}
            onChange={(e) => handleWidgetUpdate({ refreshInterval: parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Widget-specific configurations could go here */}
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralTab();
      case 'theme':
        return renderThemeTab();
      case 'api':
        return renderApiTab();
      case 'widget':
        return renderWidgetTab();
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ x: 400 }}
      animate={{ x: 0 }}
      exit={{ x: 400 }}
      className="h-full flex flex-col bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Configuration
        </h2>
        <button
          onClick={toggleConfigPanel}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as 'general' | 'theme' | 'api' | 'widget')}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {renderTabContent()}
      </div>
    </motion.div>
  );
};

export default ConfigPanel;
