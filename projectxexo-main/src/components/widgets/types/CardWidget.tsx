'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Activity, 
  BarChart3,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';
import { Widget } from '../../../types';

interface CardWidgetProps {
  widget: Widget;
  data?: any;
}

const iconMap = {
  'dollar-sign': DollarSign,
  'users': Users,
  'activity': Activity,
  'bar-chart': BarChart3,
  'trending-up': TrendingUp,
  'trending-down': TrendingDown,
};

const CardWidget: React.FC<CardWidgetProps> = ({ widget, data }) => {
  const { config } = widget;
  
  // Extract data using field mapping
  const { value, label, trend, trendValue, trendDirection } = useMemo(() => {
    if (!data) {
      return {
        value: 'No data',
        label: widget.title,
        trend: null,
        trendValue: null,
        trendDirection: null,
      };
    }

    // Handle both single object and array data
    const dataItem = Array.isArray(data) ? data[0] : data;
    
    if (!dataItem) {
      return {
        value: 'No data',
        label: widget.title,
        trend: null,
        trendValue: null,
        trendDirection: null,
      };
    }

    const extractedValue = config.valueField ? dataItem[config.valueField] : dataItem.value;
    const extractedLabel = config.labelField ? dataItem[config.labelField] : widget.title;
    
    // Trend calculation (if enabled)
    let trendInfo = null;
    let trendVal = null;
    let trendDir = null;
    
    if (config.trend && dataItem.previousValue !== undefined) {
      const current = parseFloat(extractedValue) || 0;
      const previous = parseFloat(dataItem.previousValue) || 0;
      
      if (previous !== 0) {
        trendVal = ((current - previous) / previous * 100).toFixed(1);
        trendDir = current > previous ? 'up' : current < previous ? 'down' : 'neutral';
        trendInfo = {
          value: Math.abs(parseFloat(trendVal)),
          direction: trendDir,
        };
      }
    }

    return {
      value: extractedValue,
      label: extractedLabel,
      trend: trendInfo,
      trendValue: trendVal,
      trendDirection: trendDir,
    };
  }, [data, config, widget.title]);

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
        formatted = new Intl.NumberFormat('en-US', {
          minimumFractionDigits: precision,
          maximumFractionDigits: precision,
        }).format(numValue);
        break;
        
      default:
        formatted = numValue.toFixed(precision);
    }
    
    return `${prefix}${formatted}${suffix}`;
  };

  // Get icon component
  const IconComponent = config.iconName ? iconMap[config.iconName as keyof typeof iconMap] : null;
  
  // Get trend icon
  const TrendIcon = trend?.direction === 'up' ? ArrowUp : 
                   trend?.direction === 'down' ? ArrowDown : Minus;
  
  // Get trend color
  const getTrendColor = (direction: string | null) => {
    switch (direction) {
      case 'up': return 'text-green-500';
      case 'down': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const formattedValue = formatValue(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col justify-between p-4"
      style={{
        backgroundColor: config.backgroundColor || 'transparent',
        color: config.textColor || 'inherit',
      }}
    >
      {/* Header with icon and label */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2 min-w-0 flex-1">
          {IconComponent && (
            <div className="flex-shrink-0">
              <IconComponent className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            </div>
          )}
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 truncate">
            {label}
          </p>
        </div>
        
        {/* Trend indicator */}
        {trend && (
          <div className={`flex items-center space-x-1 ${getTrendColor(trend.direction)}`}>
            <TrendIcon className="h-4 w-4" />
            <span className="text-xs font-medium">
              {trend.value}%
            </span>
          </div>
        )}
      </div>

      {/* Main value */}
      <div className="flex-1 flex items-center">
        <motion.div
          key={formattedValue}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="w-full"
        >
          <p className="text-2xl font-bold text-gray-900 dark:text-white break-words">
            {formattedValue}
          </p>
        </motion.div>
      </div>

      {/* Footer with additional info */}
      {trend && trendValue && (
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
          <span>
            {parseFloat(trendValue) > 0 ? '+' : ''}{trendValue}% from last period
          </span>
        </div>
      )}
      
      {/* Custom footer content from data */}
      {data && data.subtitle && (
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          {data.subtitle}
        </div>
      )}
    </motion.div>
  );
};

export default CardWidget;
