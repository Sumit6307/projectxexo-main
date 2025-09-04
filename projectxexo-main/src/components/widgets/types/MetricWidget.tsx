'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Widget } from '../../../types';

interface MetricWidgetProps {
  widget: Widget;
  data?: any;
}

const MetricWidget: React.FC<MetricWidgetProps> = ({ widget, data }) => {
  const { config } = widget;

  // Extract and process metrics data
  const metrics = useMemo(() => {
    if (!data) return [];

    // Handle both single object and array data
    const dataArray = Array.isArray(data) ? data : [data];
    
    return dataArray.map((item, index) => {
      const value = config.valueField ? item[config.valueField] : item.value;
      const label = config.labelField ? item[config.labelField] : item.label || `Metric ${index + 1}`;
      
      return {
        value,
        label,
        change: item.change,
        changePercent: item.changePercent,
        target: item.target,
        status: item.status,
      };
    });
  }, [data, config]);

  // Format value based on configuration
  const formatValue = (val: any): string => {
    if (val === null || val === undefined) return 'N/A';
    
    const numValue = parseFloat(val);
    if (isNaN(numValue)) return String(val);

    const { format, precision = 2, prefix = '', suffix = '' } = config;
    
    let formatted = '';
    
    switch (format) {
      case 'currency':
        formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: precision,
          maximumFractionDigits: precision,
        }).format(numValue);
        break;
        
      case 'percentage':
        formatted = `${numValue.toFixed(precision)}%`;
        break;
        
      case 'number':
        if (numValue >= 1000000000) {
          formatted = `${(numValue / 1000000000).toFixed(1)}B`;
        } else if (numValue >= 1000000) {
          formatted = `${(numValue / 1000000).toFixed(1)}M`;
        } else if (numValue >= 1000) {
          formatted = `${(numValue / 1000).toFixed(1)}K`;
        } else {
          formatted = numValue.toFixed(precision);
        }
        break;
        
      case 'date':
        try {
          const date = new Date(numValue);
          formatted = date.toLocaleDateString();
        } catch {
          formatted = String(val);
        }
        break;
        
      default:
        formatted = numValue.toFixed(precision);
    }
    
    return `${prefix}${formatted}${suffix}`;
  };

  // Get status color
  const getStatusColor = (status?: string, change?: number) => {
    if (status) {
      switch (status.toLowerCase()) {
        case 'good':
        case 'success':
        case 'positive':
          return 'text-green-600 dark:text-green-400';
        case 'warning':
        case 'caution':
          return 'text-yellow-600 dark:text-yellow-400';
        case 'bad':
        case 'error':
        case 'negative':
          return 'text-red-600 dark:text-red-400';
        default:
          return 'text-gray-600 dark:text-gray-400';
      }
    }
    
    if (change !== undefined) {
      return change > 0 ? 'text-green-600 dark:text-green-400' : 
             change < 0 ? 'text-red-600 dark:text-red-400' : 
             'text-gray-600 dark:text-gray-400';
    }
    
    return 'text-gray-600 dark:text-gray-400';
  };

  if (!metrics.length) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <p className="text-sm font-medium">No Metrics Available</p>
          <p className="text-xs text-gray-400 mt-1">
            Connect a data source to display metrics
          </p>
        </div>
      </div>
    );
  }

  // Single metric layout
  if (metrics.length === 1) {
    const metric = metrics[0];
    const formattedValue = formatValue(metric.value);
    const statusColor = getStatusColor(metric.status, metric.change);

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="h-full flex flex-col justify-center items-center p-4 text-center"
        style={{
          backgroundColor: config.backgroundColor || 'transparent',
          color: config.textColor || 'inherit',
        }}
      >
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
          {metric.label}
        </h3>
        
        <motion.div
          key={formattedValue}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="mb-2"
        >
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formattedValue}
          </p>
        </motion.div>

        {/* Change indicator */}
        {(metric.change !== undefined || metric.changePercent !== undefined) && (
          <div className={`text-sm font-medium ${statusColor}`}>
            {metric.changePercent !== undefined ? (
              <span>
                {metric.changePercent > 0 ? '+' : ''}{metric.changePercent.toFixed(1)}%
              </span>
            ) : metric.change !== undefined ? (
              <span>
                {metric.change > 0 ? '+' : ''}{formatValue(metric.change)}
              </span>
            ) : null}
          </div>
        )}

        {/* Target progress */}
        {metric.target !== undefined && metric.value !== undefined && (
          <div className="w-full mt-3">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
              <span>Progress</span>
              <span>{Math.round((parseFloat(metric.value) / parseFloat(metric.target)) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ 
                  width: `${Math.min(100, (parseFloat(metric.value) / parseFloat(metric.target)) * 100)}%` 
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="bg-blue-600 h-2 rounded-full"
              />
            </div>
          </div>
        )}
      </motion.div>
    );
  }

  // Multiple metrics grid layout
  return (
    <div className="h-full p-2">
      <div className={`grid gap-2 h-full ${
        metrics.length === 2 ? 'grid-cols-2' :
        metrics.length === 3 ? 'grid-cols-3' :
        metrics.length === 4 ? 'grid-cols-2 grid-rows-2' :
        'grid-cols-2'
      }`}>
        {metrics.slice(0, 6).map((metric, index) => {
          const formattedValue = formatValue(metric.value);
          const statusColor = getStatusColor(metric.status, metric.change);

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex flex-col justify-center items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg"
              style={{
                backgroundColor: config.backgroundColor || undefined,
                color: config.textColor || undefined,
              }}
            >
              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 text-center">
                {metric.label}
              </h4>
              
              <motion.p
                key={formattedValue}
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-lg font-bold text-gray-900 dark:text-white mb-1"
              >
                {formattedValue}
              </motion.p>

              {/* Change indicator for grid items */}
              {(metric.change !== undefined || metric.changePercent !== undefined) && (
                <div className={`text-xs font-medium ${statusColor}`}>
                  {metric.changePercent !== undefined ? (
                    <span>
                      {metric.changePercent > 0 ? '+' : ''}{metric.changePercent.toFixed(1)}%
                    </span>
                  ) : metric.change !== undefined ? (
                    <span>
                      {metric.change > 0 ? '+' : ''}{formatValue(metric.change)}
                    </span>
                  ) : null}
                </div>
              )}

              {/* Mini progress bar for targets */}
              {metric.target !== undefined && metric.value !== undefined && (
                <div className="w-full mt-1">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ 
                        width: `${Math.min(100, (parseFloat(metric.value) / parseFloat(metric.target)) * 100)}%` 
                      }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="bg-blue-600 h-1 rounded-full"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default MetricWidget;
