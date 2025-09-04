'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  Plus, 
  BarChart3, 
  PieChart, 
  Table, 
  Activity, 
  List,
  Gauge,
  DollarSign,
  Search
} from 'lucide-react';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import { Widget, WidgetType } from '../../types';

interface WidgetLibraryProps {
  onClose: () => void;
}

const widgetTypes = [
  {
    type: 'card' as WidgetType,
    name: 'Card',
    description: 'Display key metrics with trend indicators',
    icon: DollarSign,
    color: 'bg-green-500',
    preview: '💳'
  },
  {
    type: 'chart' as WidgetType,
    name: 'Chart',
    description: 'Interactive charts for data visualization',
    icon: BarChart3,
    color: 'bg-blue-500',
    preview: '📊'
  },
  {
    type: 'table' as WidgetType,
    name: 'Table',
    description: 'Sortable data tables with pagination',
    icon: Table,
    color: 'bg-purple-500',
    preview: '📋'
  },
  {
    type: 'metric' as WidgetType,
    name: 'Metrics',
    description: 'Multiple metrics with progress tracking',
    icon: Activity,
    color: 'bg-orange-500',
    preview: '📈'
  },
  {
    type: 'list' as WidgetType,
    name: 'List',
    description: 'Organized data lists with search',
    icon: List,
    color: 'bg-pink-500',
    preview: '📝'
  },
  {
    type: 'gauge' as WidgetType,
    name: 'Gauge',
    description: 'Circular progress indicators',
    icon: Gauge,
    color: 'bg-indigo-500',
    preview: '⏲️'
  },
  {
    type: 'portfolio' as WidgetType,
    name: 'Portfolio',
    description: 'Custom stock portfolio with weights',
    icon: PieChart,
    color: 'bg-emerald-500',
    preview: '💼'
  }
];

const WidgetLibrary: React.FC<WidgetLibraryProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<WidgetType | null>(null);
  
  const { addWidget } = useDashboardStore();

  const filteredWidgets = widgetTypes.filter(widget =>
    widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    widget.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddWidget = (type: WidgetType) => {
    // Find next available position
    const newWidget: Omit<Widget, 'id'> = {
      type,
      title: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      position: { x: 0, y: 0 },
      size: { width: 4, height: 3 },
      config: getDefaultConfig(type),
      refreshInterval: 300 // 5 minutes
    };

    addWidget(newWidget);
    onClose();
  };

  const getDefaultConfig = (type: WidgetType) => {
    switch (type) {
      case 'card':
        return {
          format: 'currency' as const,
          iconName: 'dollar-sign',
          trend: true,
          showHeader: true,
          showBorder: true
        };
      case 'chart':
        return {
          chartType: 'line' as const,
          xAxis: 'date',
          yAxis: 'value',
          showHeader: true,
          showBorder: true
        };
      case 'table':
        return {
          sortable: true,
          filterable: true,
          pagination: true,
          showHeader: true,
          showBorder: true
        };
      case 'metric':
        return {
          format: 'number' as const,
          precision: 2,
          showHeader: true,
          showBorder: true
        };
      case 'list':
        return {
          filterable: true,
          showHeader: true,
          showBorder: true
        };
      case 'gauge':
        return {
          format: 'percentage' as const,
          showHeader: true,
          showBorder: true
        };
      case 'portfolio':
        return {
          portfolioData: [],
          viewMode: 'table' as const,
          showHeader: true,
          showBorder: true
        };
      default:
        return {
          showHeader: true,
          showBorder: true
        };
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Widget Library
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Choose a widget type to add to your dashboard
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <X className="h-6 w-6 text-gray-500 dark:text-gray-400" />
        </button>
      </div>

      {/* Search */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search widgets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Widget Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWidgets.map((widget, index) => (
            <motion.div
              key={widget.type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`group relative p-6 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                selectedType === widget.type ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'bg-white dark:bg-gray-800'
              }`}
              onClick={() => setSelectedType(widget.type)}
            >
              {/* Icon */}
              <div className={`${widget.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <widget.icon className="h-6 w-6 text-white" />
              </div>

              {/* Content */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {widget.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {widget.description}
                </p>
              </div>

              {/* Preview */}
              <div className="text-2xl mb-4">
                {widget.preview}
              </div>

              {/* Add Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddWidget(widget.type);
                }}
                className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors group-hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                <span>Add Widget</span>
              </button>

              {/* Selection Indicator */}
              {selectedType === widget.type && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
                >
                  <div className="w-3 h-3 bg-white rounded-full" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {filteredWidgets.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No widgets found</p>
            <p>Try adjusting your search terms</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {filteredWidgets.length} widget{filteredWidgets.length !== 1 ? 's' : ''} available
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default WidgetLibrary;
