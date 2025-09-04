'use client';

import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Widget } from '../../../types';

interface ChartWidgetProps {
  widget: Widget;
  data?: any;
}

const ChartWidget: React.FC<ChartWidgetProps> = ({ widget, data }) => {
  const { config } = widget;

  // Process and validate data
  const chartData = useMemo(() => {
    if (!data) return [];
    
    // Ensure data is an array
    const dataArray = Array.isArray(data) ? data : [data];
    
    // Filter out null/undefined values and ensure numeric values for charts
    return dataArray.filter(Boolean).map((item, index) => {
      const processed: any = { index };
      
      // Process each field in the item
      Object.entries(item).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          // Try to convert to number if it looks like a number
          const numValue = parseFloat(String(value));
          processed[key] = !isNaN(numValue) ? numValue : value;
        }
      });
      
      return processed;
    });
  }, [data]);

  // Default color scheme
  const defaultColors = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
    '#06b6d4', '#f97316', '#84cc16', '#ec4899', '#6366f1'
  ];

  const colors = config.colorScheme || defaultColors;

  // Chart configuration
  const chartConfig = useMemo(() => {
    return {
      xAxis: config.xAxis || 'index',
      yAxis: config.yAxis || Object.keys(chartData[0] || {})[1] || 'value',
      chartType: config.chartType || 'line',
    };
  }, [config, chartData]);

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {`${chartConfig.xAxis}: ${label}`}
          </p>
          {payload.map((entry: any, index: number) => (
            <p
              key={index}
              className="text-sm"
              style={{ color: entry.color }}
            >
              {`${entry.dataKey}: ${typeof entry.value === 'number' 
                ? entry.value.toLocaleString() 
                : entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Format axis values
  const formatAxisValue = (value: any) => {
    if (typeof value === 'number') {
      if (value >= 1000000) {
        return `${(value / 1000000).toFixed(1)}M`;
      }
      if (value >= 1000) {
        return `${(value / 1000).toFixed(1)}K`;
      }
      return value.toLocaleString();
    }
    return value;
  };

  // Render appropriate chart based on type
  const renderChart = () => {
    if (!chartData.length) {
      return (
        <div className="h-full flex items-center justify-center text-gray-500">
          <div className="text-center">
            <p className="text-sm font-medium">No Data Available</p>
            <p className="text-xs text-gray-400 mt-1">
              Connect a data source to display chart
            </p>
          </div>
        </div>
      );
    }

    const commonProps = {
      data: chartData,
      margin: { top: 5, right: 30, left: 20, bottom: 5 },
    };

    switch (chartConfig.chartType) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey={chartConfig.xAxis}
                tick={{ fontSize: 12 }}
                tickFormatter={formatAxisValue}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickFormatter={formatAxisValue}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey={chartConfig.yAxis}
                stroke={colors[0]}
                strokeWidth={2}
                dot={{ fill: colors[0], strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey={chartConfig.xAxis}
                tick={{ fontSize: 12 }}
                tickFormatter={formatAxisValue}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickFormatter={formatAxisValue}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey={chartConfig.yAxis}
                stroke={colors[0]}
                fill={colors[0]}
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey={chartConfig.xAxis}
                tick={{ fontSize: 12 }}
                tickFormatter={formatAxisValue}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickFormatter={formatAxisValue}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar
                dataKey={chartConfig.yAxis}
                fill={colors[0]}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey={chartConfig.yAxis}
                nameKey={chartConfig.xAxis}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                type="number"
                dataKey={chartConfig.xAxis}
                name={chartConfig.xAxis}
                tick={{ fontSize: 12 }}
                tickFormatter={formatAxisValue}
              />
              <YAxis 
                type="number"
                dataKey={chartConfig.yAxis}
                name={chartConfig.yAxis}
                tick={{ fontSize: 12 }}
                tickFormatter={formatAxisValue}
              />
              <Tooltip content={<CustomTooltip />} />
              <Scatter
                name="Data Points"
                data={chartData}
                fill={colors[0]}
              />
            </ScatterChart>
          </ResponsiveContainer>
        );

      default:
        return (
          <div className="h-full flex items-center justify-center text-gray-500">
            <div className="text-center">
              <p className="text-sm font-medium">Unsupported Chart Type</p>
              <p className="text-xs text-gray-400 mt-1">
                Chart type '{chartConfig.chartType}' is not supported
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-full w-full p-2">
      {renderChart()}
    </div>
  );
};

export default ChartWidget;
