'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  X, 
  Edit3, 
  Save, 
  Trash2, 
  PieChart,
  AlertTriangle,
  Palette,
  Grid,
  Type
} from 'lucide-react';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import CustomStockManager from './CustomStockManager';

interface DashboardSettingsProps {
  onClose?: () => void;
}

const DashboardSettings: React.FC<DashboardSettingsProps> = ({ onClose }) => {
  const { 
    currentDashboard, 
    deleteDashboard, 
    renameDashboard,
    updateTheme 
  } = useDashboardStore();
  
  const [activeTab, setActiveTab] = useState<'general' | 'portfolio' | 'theme'>('general');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState({
    name: currentDashboard?.name || '',
    description: currentDashboard?.description || ''
  });
  const [showStockManager, setShowStockManager] = useState(false);

  if (!currentDashboard) {
    return null;
  }

  const handleSave = () => {
    if (editValues.name.trim()) {
      renameDashboard(currentDashboard.id, editValues.name, editValues.description);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditValues({
      name: currentDashboard.name,
      description: currentDashboard.description || ''
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteDashboard(currentDashboard.id);
    onClose?.();
  };

  const handleThemeChange = (updates: any) => {
    updateTheme(updates);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'portfolio', label: 'Portfolio', icon: PieChart },
    { id: 'theme', label: 'Theme', icon: Palette },
  ];

  if (showStockManager) {
    return (
      <CustomStockManager 
        onClose={() => setShowStockManager(false)} 
        onStockAdded={() => {}} 
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
    >
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Settings className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Dashboard Settings
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage your dashboard configuration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              {/* Dashboard Name and Description */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Dashboard Information
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Dashboard Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editValues.name}
                        onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="Enter dashboard name"
                      />
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-900 dark:text-white font-medium">
                          {currentDashboard.name}
                        </span>
                        <button
                          onClick={() => setIsEditing(true)}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition-colors"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    {isEditing ? (
                      <textarea
                        value={editValues.description}
                        onChange={(e) => setEditValues({ ...editValues, description: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="Enter dashboard description"
                      />
                    ) : (
                      <span className="text-gray-600 dark:text-gray-400">
                        {currentDashboard.description || 'No description'}
                      </span>
                    )}
                  </div>

                  {isEditing && (
                    <div className="flex space-x-2">
                      <button
                        onClick={handleSave}
                        disabled={!editValues.name.trim()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                      >
                        <Save className="h-4 w-4" />
                        <span>Save</span>
                      </button>
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Dashboard Stats */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Dashboard Statistics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {currentDashboard.widgets.length}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Total Widgets
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {new Date(currentDashboard.createdAt).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Created
                    </div>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div>
                <h3 className="text-lg font-medium text-red-600 mb-4">
                  Danger Zone
                </h3>
                <div className="border border-red-200 dark:border-red-800 rounded-lg p-4 bg-red-50 dark:bg-red-900/20">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-red-900 dark:text-red-300">
                        Delete Dashboard
                      </h4>
                      <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                        Permanently delete this dashboard and all its widgets. This action cannot be undone.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="ml-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Portfolio Tab */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Portfolio Management
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Manage your custom stock portfolio with adjustable weights and create portfolio widgets.
                </p>
                
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">
                        Custom Stock Portfolio
                      </h4>
                      <p className="text-blue-700 dark:text-blue-400 text-sm">
                        Add your own stocks, set custom weights, and track your personalized portfolio performance.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowStockManager(true)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                    >
                      <PieChart className="h-4 w-4" />
                      <span>Manage Portfolio</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <h5 className="font-medium text-gray-900 dark:text-white mb-2">Features</h5>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Add/remove custom stocks</li>
                      <li>• Adjustable portfolio weights</li>
                      <li>• Real-time price tracking</li>
                      <li>• Portfolio performance metrics</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <h5 className="font-medium text-gray-900 dark:text-white mb-2">Stock Search</h5>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <li>• Search popular stocks</li>
                      <li>• Auto-complete suggestions</li>
                      <li>• Company name lookup</li>
                      <li>• Symbol validation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Theme Tab */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Theme Settings
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Color Mode
                    </label>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleThemeChange({ mode: 'light' })}
                        className={`px-4 py-2 rounded-lg border transition-colors ${
                          currentDashboard.theme.mode === 'light'
                            ? 'bg-blue-100 border-blue-500 text-blue-700'
                            : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        Light
                      </button>
                      <button
                        onClick={() => handleThemeChange({ mode: 'dark' })}
                        className={`px-4 py-2 rounded-lg border transition-colors ${
                          currentDashboard.theme.mode === 'dark'
                            ? 'bg-blue-100 border-blue-500 text-blue-700'
                            : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        Dark
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Primary Color
                    </label>
                    <div className="flex space-x-2">
                      {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'].map((color) => (
                        <button
                          key={color}
                          onClick={() => handleThemeChange({ primaryColor: color })}
                          className={`w-8 h-8 rounded-lg border-2 ${
                            currentDashboard.theme.primaryColor === color
                              ? 'border-gray-400 scale-110'
                              : 'border-gray-300'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {showDeleteConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Delete Dashboard
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Are you sure you want to delete "{currentDashboard.name}"? This action cannot be undone.
                </p>
                <div className="flex space-x-3">
                  <button
                    onClick={handleDelete}
                    className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default DashboardSettings;
