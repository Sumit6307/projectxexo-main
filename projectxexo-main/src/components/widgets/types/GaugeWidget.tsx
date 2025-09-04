'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Widget } from '../../../types';

interface GaugeWidgetProps {
  widget: Widget;
  data?: any;
}

const GaugeWidget: React.FC<GaugeWidgetProps> = ({ widget, data }) => {
  const { config } = widget;

  // Extract gauge data
  const gaugeData = useMemo(() => {
    if (!data) {
      return {
        value: 0,
        min: 0,
        max: 100,
        label: widget.title,
        unit: '',
        target: undefined,
        thresholds: [],
      };
    }

    const dataItem = Array.isArray(data) ? data[0] : data;
    
    return {
      value: parseFloat(dataItem.value || dataItem[config.valueField || 'value'] || 0),
      min: parseFloat(dataItem.min || 0),
      max: parseFloat(dataItem.max || 100),
      label: dataItem.label || (config.labelField ? dataItem[config.labelField] : widget.title),
      unit: dataItem.unit || config.suffix || '',
      target: dataItem.target ? parseFloat(dataItem.target) : undefined,
      thresholds: dataItem.thresholds || [
        { value: 30, color: '#ef4444', label: 'Low' },
        { value: 70, color: '#f59e0b', label: 'Medium' },
        { value: 100, color: '#10b981', label: 'High' },
      ],
    };
  }, [data, config, widget.title]);

  // Calculate gauge metrics
  const { value, min, max, label, unit, target, thresholds } = gaugeData;
  const range = max - min;
  const normalizedValue = Math.min(Math.max((value - min) / range, 0), 1);
  const angle = normalizedValue * 180; // Semi-circle gauge (180 degrees)
  const percentage = Math.round(normalizedValue * 100);

  // Get color based on value and thresholds
  const getValueColor = () => {
    const sortedThresholds = [...thresholds].sort((a, b) => a.value - b.value);
    
    for (let i = sortedThresholds.length - 1; i >= 0; i--) {
      if (percentage >= (sortedThresholds[i].value || 0)) {
        return sortedThresholds[i].color;
      }
    }
    
    return '#6b7280'; // Default gray
  };

  const valueColor = getValueColor();

  // Format value
  const formatValue = (val: number): string => {
    const { format, precision = 1 } = config;
    
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: precision,
          maximumFractionDigits: precision,
        }).format(val);
        
      case 'percentage':
        return `${val.toFixed(precision)}%`;
        
      case 'number':
        return val.toFixed(precision);
        
      default:
        return val.toFixed(precision);
    }
  };

  // SVG gauge dimensions
  const size = 200;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius; // Half circle

  // Calculate stroke dash offset for the value arc
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference * (1 - normalizedValue);

  return (
    <div className="h-full flex flex-col items-center justify-center p-4">
      {/* Gauge SVG */}
      <div className="relative">
        <svg width={size} height={size * 0.6} className="transform -rotate-180">
          {/* Background arc */}
          <path
            d={`M ${strokeWidth / 2} ${size * 0.6 - strokeWidth / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size * 0.6 - strokeWidth / 2}`}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          
          {/* Threshold arcs */}
          {thresholds.map((threshold: any, index: number) => {
            const thresholdAngle = (threshold.value / 100) * 180;
            const thresholdOffset = circumference * (1 - threshold.value / 100);
            
            return (
              <motion.path
                key={index}
                d={`M ${strokeWidth / 2} ${size * 0.6 - strokeWidth / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size * 0.6 - strokeWidth / 2}`}
                fill="none"
                stroke={threshold.color}
                strokeWidth={strokeWidth * 0.3}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={thresholdOffset}
                opacity={0.3}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: thresholdOffset }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              />
            );
          })}
          
          {/* Value arc */}
          <motion.path
            d={`M ${strokeWidth / 2} ${size * 0.6 - strokeWidth / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size * 0.6 - strokeWidth / 2}`}
            fill="none"
            stroke={valueColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
          
          {/* Target indicator */}
          {target !== undefined && (
            <motion.circle
              cx={size / 2 + (radius - strokeWidth / 2) * Math.cos((target / max * 180 - 90) * Math.PI / 180)}
              cy={size * 0.6 - strokeWidth / 2 - (radius - strokeWidth / 2) * Math.sin((target / max * 180 - 90) * Math.PI / 180)}
              r={4}
              fill="#3b82f6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.8 }}
            />
          )}
        </svg>

        {/* Center value display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center mt-4">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center"
          >
            <p className="text-3xl font-bold" style={{ color: valueColor }}>
              {formatValue(value)}
            </p>
            {unit && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {unit}
              </p>
            )}
          </motion.div>
        </div>

        {/* Needle pointer */}
        <motion.div
          className="absolute top-0 left-1/2 origin-bottom"
          style={{
            height: `${radius}px`,
            width: '2px',
            backgroundColor: '#374151',
            transform: 'translateX(-50%)',
            transformOrigin: 'bottom center',
          }}
          initial={{ rotate: -90 }}
          animate={{ rotate: angle - 90 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>

      {/* Label and percentage */}
      <div className="text-center mt-4">
        <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
          {label}
        </h3>
        <p className="text-lg font-semibold" style={{ color: valueColor }}>
          {percentage}%
        </p>
      </div>

      {/* Min/Max labels */}
      <div className="flex justify-between w-full max-w-[200px] mt-2">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {formatValue(min)}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {formatValue(max)}
        </span>
      </div>

      {/* Target indicator */}
      {target !== undefined && (
        <div className="text-center mt-2">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Target: <span className="font-medium text-blue-600 dark:text-blue-400">
              {formatValue(target)}
            </span>
          </p>
        </div>
      )}

      {/* Status thresholds legend */}
      {thresholds.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 mt-3">
          {thresholds.map((threshold: any, index: number) => (
            <div key={index} className="flex items-center space-x-1">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: threshold.color }}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {threshold.label || `${threshold.value}%`}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GaugeWidget;
