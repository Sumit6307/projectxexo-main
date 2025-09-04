'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MoreVertical, 
  Settings, 
  Copy, 
  Trash2, 
  RefreshCw, 
  Maximize2,
  Minimize2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { Widget } from '../../types';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import { useApiStore } from '../../stores/simple-api-store';

interface WidgetWrapperProps {
  widget: Widget;
  children: React.ReactNode;
  isSelected: boolean;
  isDragging: boolean;
  isResizing: boolean;
  previewMode: boolean;
}

const WidgetWrapper: React.FC<WidgetWrapperProps> = ({
  widget,
  children,
  isSelected,
  isDragging,
  isResizing,
  previewMode,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [widgetData, setWidgetData] = useState<any>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const {
    updateWidget,
    deleteWidget,
    duplicateWidget,
    setConfigPanelOpen,
    selectWidget,
  } = useDashboardStore();
  
  const { fetchData } = useApiStore();

  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting'>('disconnected');

  // Fetch widget data (using mock data for demo)
  const fetchWidgetData = async () => {
    try {
      setIsLoading(true);
      setHasError(false);
      setConnectionStatus('connecting');
      
      // Always use mock data for demo until API rate limit resets
      const data = getMockData(widget.type, widget.title);
      setWidgetData(data);
      setConnectionStatus('connected');
    } catch (error) {
      setHasError(true);
      setErrorMessage(error instanceof Error ? error.message : 'Failed to fetch data');
      setConnectionStatus('disconnected');
    } finally {
      setIsLoading(false);
    }
  };

  // Always use mock data for demo
  const getMockData = (type: string, title: string) => {
    const symbol = title.includes('NVDA') ? 'NVDA' : title.includes('TSLA') ? 'TSLA' : 'AAPL';
    
    switch (type) {
      case 'card':
        return { symbol, price: 175.43, change: 2.15, changePercent: '+1.24%', previousValue: 173.28 };
      case 'chart':
        return Array.from({ length: 30 }, (_, i) => ({
          date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          close: 170 + Math.sin(i * 0.3) * 10 + Math.random() * 5,
          volume: Math.floor(Math.random() * 50000000) + 20000000
        }));
      case 'table':
        return [
          { ticker: 'NVDA', price: 432.89, changePercentage: '+3.75%' },
          { ticker: 'TSLA', price: 248.56, changePercentage: '+3.72%' },
          { ticker: 'AMD', price: 142.78, changePercentage: '+3.05%' },
          { ticker: 'AAPL', price: 175.43, changePercentage: '+1.24%' },
          { ticker: 'MSFT', price: 348.92, changePercentage: '+1.12%' }
        ];
      case 'metric':
        return [
          { label: 'Market Cap', value: '2.75T', change: '+2.1%' },
          { label: 'P/E Ratio', value: '28.5', change: '-0.5%' },
          { label: 'EPS', value: '6.15', change: '+8.7%' },
          { label: 'Revenue', value: '394B', change: '+15.2%' }
        ];
      case 'gauge':
        return { value: 65, min: 0, max: 100, target: 70, label: 'RSI' };
      default:
        return null;
    }
  };

  // Handle widget actions
  const handleRefresh = async () => {
    await fetchWidgetData();
  };

  // Load mock data on mount
  useEffect(() => {
    fetchWidgetData();
  }, [widget.type, widget.title]);

  const handleEdit = () => {
    selectWidget(widget.id);
    setConfigPanelOpen(true);
    setShowMenu(false);
  };

  const handleDuplicate = () => {
    duplicateWidget(widget.id);
    setShowMenu(false);
  };

  const handleDelete = () => {
    deleteWidget(widget.id);
    setShowMenu(false);
  };

  const handleToggleExpand = () => {
    setIsExpanded(!isExpanded);
    setShowMenu(false);
  };

  // Format last updated time
  const formatLastUpdated = (date?: Date | string | number) => {
    if (!date) return 'Never';
    
    // Convert to Date object if it's not already
    const dateObj = date instanceof Date ? date : new Date(date);
    
    // Check if it's a valid date
    if (isNaN(dateObj.getTime())) return 'Invalid date';
    
    const now = new Date();
    const diff = now.getTime() - dateObj.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    
    if (seconds < 60) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    
    return dateObj.toLocaleDateString();
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`
        widget-wrapper relative h-full w-full rounded-lg border bg-white shadow-sm
        ${isSelected ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}
        ${isDragging ? 'shadow-lg z-50' : ''}
        ${isResizing ? 'shadow-lg' : ''}
        ${hasError ? 'border-red-300' : 'border-gray-200'}
        ${previewMode ? 'pointer-events-none' : ''}
        dark:bg-gray-800 dark:border-gray-700
      `}
      style={{
        backgroundColor: widget.config.backgroundColor || undefined,
        borderColor: hasError ? '#fca5a5' : widget.config.showBorder === false ? 'transparent' : undefined,
      }}
    >
      {/* Widget Header */}
      {widget.config.showHeader !== false && (
        <div className="widget-header flex items-center justify-between p-3 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2 min-w-0 flex-1">
            <h3 
              className="font-medium text-sm truncate"
              style={{ color: widget.config.textColor || undefined }}
            >
              {widget.title}
            </h3>
            
            {/* Status indicators */}
            <div className="flex items-center space-x-1">
              {isLoading && (
                <Loader2 className="h-3 w-3 text-blue-500 animate-spin" />
              )}
              
              {hasError && (
                <div title={errorMessage ? `Error: ${errorMessage}` : "Error"}>
                  <AlertCircle 
                    className="h-3 w-3 text-red-500" 
                    aria-label={errorMessage || undefined}
                  />
                </div>
              )}
              
              {!isLoading && !hasError && widgetData && (
                <div 
                  className="h-2 w-2 rounded-full bg-green-500" 
                  title="Data loaded"
                />
              )}
            </div>
          </div>

          {/* Widget controls */}
          {!previewMode && (
            <div className="flex items-center space-x-1">
              {/* Refresh button */}
              {widget.apiConnection && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRefresh();
                  }}
                  disabled={isLoading}
                  className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  title="Refresh data"
                >
                  <RefreshCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
                </button>
              )}

              {/* Expand/collapse button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleExpand();
                }}
                className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title={isExpanded ? 'Minimize' : 'Expand'}
              >
                {isExpanded ? (
                  <Minimize2 className="h-3 w-3" />
                ) : (
                  <Maximize2 className="h-3 w-3" />
                )}
              </button>

              {/* Menu button */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMenu(!showMenu);
                  }}
                  className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  title="Widget options"
                >
                  <MoreVertical className="h-3 w-3" />
                </button>

                {/* Dropdown menu */}
                <AnimatePresence>
                  {showMenu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      transition={{ duration: 0.1 }}
                      className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-50 min-w-[140px]"
                      onBlur={() => setShowMenu(false)}
                    >
                      <div className="py-1">
                        <button
                          onClick={handleEdit}
                          className="flex items-center w-full px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Configure
                        </button>
                        
                        <button
                          onClick={handleDuplicate}
                          className="flex items-center w-full px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Duplicate
                        </button>
                        
                        <hr className="my-1 border-gray-200 dark:border-gray-700" />
                        
                        <button
                          onClick={handleDelete}
                          className="flex items-center w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Widget Content */}
      <div 
        className={`
          widget-content flex-1 p-3
          ${widget.config.showHeader === false ? 'h-full' : 'h-[calc(100%-48px)]'}
          ${isExpanded ? 'fixed inset-4 z-50 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl' : ''}
        `}
        style={{
          color: widget.config.textColor || undefined,
        }}
      >
        {/* Error state */}
        {hasError && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-red-500">
              <AlertCircle className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm font-medium">Error loading widget</p>
              <p className="text-xs text-gray-500 mt-1">{errorMessage}</p>
              {widget.apiConnection && (
                <button
                  onClick={handleRefresh}
                  className="mt-2 px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                >
                  Retry
                </button>
              )}
            </div>
          </div>
        )}

        {/* Loading state */}
        {isLoading && !hasError && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Loader2 className="h-8 w-8 text-blue-500 animate-spin mx-auto mb-2" />
              <p className="text-sm text-gray-500">Loading data...</p>
            </div>
          </div>
        )}

        {/* Widget content */}
        {!hasError && !isLoading && React.cloneElement(children as React.ReactElement, { data: widgetData })}

        {/* Expanded overlay close button */}
        {isExpanded && (
          <button
            onClick={handleToggleExpand}
            className="absolute top-2 right-2 p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            title="Close expanded view"
          >
            <Minimize2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Widget footer with metadata */}
      {!previewMode && widget.lastUpdated && (
        <div className="widget-footer px-3 py-1 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-b-lg">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Last updated: {formatLastUpdated(widget.lastUpdated)}
          </p>
        </div>
      )}

      {/* Selection indicator */}
      {isSelected && !previewMode && (
        <div className="absolute inset-0 pointer-events-none border-2 border-blue-500 rounded-lg" />
      )}

      {/* Drag handle indicator */}
      {isSelected && !previewMode && !isExpanded && (
        <div className="absolute top-2 left-2 w-4 h-4 pointer-events-none">
          <div className="grid grid-cols-2 gap-1 h-full w-full">
            <div className="bg-gray-400 rounded-sm opacity-60"></div>
            <div className="bg-gray-400 rounded-sm opacity-60"></div>
            <div className="bg-gray-400 rounded-sm opacity-60"></div>
            <div className="bg-gray-400 rounded-sm opacity-60"></div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default WidgetWrapper;
