'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  Settings,
  DollarSign,
  Percent,
  BarChart3
} from 'lucide-react';

export interface PortfolioStock {
  symbol: string;
  name: string;
  weight: number;
  price: number;
  change: number;
  changePercent: string;
  marketValue?: number;
}

interface PortfolioWidgetProps {
  widget: any;
  data?: PortfolioStock[];
}

const PortfolioWidget: React.FC<PortfolioWidgetProps> = ({ widget, data }) => {
  const [viewMode, setViewMode] = useState<'table' | 'chart'>('table');
  
  const mockData: PortfolioStock[] = data || [
    { 
      symbol: 'AAPL', 
      name: 'Apple Inc.', 
      weight: 40, 
      price: 175.43, 
      change: 2.15, 
      changePercent: '+1.24%',
      marketValue: 7017.2
    },
    { 
      symbol: 'GOOGL', 
      name: 'Alphabet Inc.', 
      weight: 25, 
      price: 128.45, 
      change: -1.32, 
      changePercent: '-1.02%',
      marketValue: 3211.25
    },
    { 
      symbol: 'MSFT', 
      name: 'Microsoft Corp.', 
      weight: 35, 
      price: 348.92, 
      change: 3.87, 
      changePercent: '+1.12%',
      marketValue: 12212.20
    },
  ];

  const totalValue = mockData.reduce((sum, stock) => sum + (stock.marketValue || 0), 0);
  const totalChange = mockData.reduce((sum, stock) => sum + (stock.change * (stock.weight / 100)), 0);
  const totalChangePercent = ((totalChange / totalValue) * 100).toFixed(2);

  const sortedByWeight = [...mockData].sort((a, b) => b.weight - a.weight);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <PieChart className="h-5 w-5 text-blue-600" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Portfolio</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Custom stock allocation
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('table')}
            className={`p-1 rounded ${viewMode === 'table' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
          >
            <BarChart3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('chart')}
            className={`p-1 rounded ${viewMode === 'chart' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
          >
            <PieChart className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
          <div className="flex items-center space-x-1 mb-1">
            <DollarSign className="h-3 w-3 text-gray-600" />
            <span className="text-xs text-gray-600 dark:text-gray-400">Total Value</span>
          </div>
          <p className="font-semibold text-sm text-gray-900 dark:text-white">
            ${totalValue.toLocaleString()}
          </p>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
          <div className="flex items-center space-x-1 mb-1">
            {parseFloat(totalChangePercent) >= 0 ? (
              <TrendingUp className="h-3 w-3 text-green-600" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-600" />
            )}
            <span className="text-xs text-gray-600 dark:text-gray-400">Day Change</span>
          </div>
          <p className={`font-semibold text-sm ${parseFloat(totalChangePercent) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {parseFloat(totalChangePercent) >= 0 ? '+' : ''}{totalChangePercent}%
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
          <div className="flex items-center space-x-1 mb-1">
            <Percent className="h-3 w-3 text-gray-600" />
            <span className="text-xs text-gray-600 dark:text-gray-400">Holdings</span>
          </div>
          <p className="font-semibold text-sm text-gray-900 dark:text-white">
            {mockData.length} stocks
          </p>
        </div>
      </div>

      {/* Content based on view mode */}
      <div className="flex-1 overflow-hidden">
        {viewMode === 'table' ? (
          <div className="space-y-2 overflow-y-auto h-full">
            {sortedByWeight.map((stock, index) => (
              <motion.div
                key={stock.symbol}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">
                        {stock.symbol}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[120px]">
                        {stock.name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      ${stock.price.toFixed(2)}
                    </p>
                    <p className={`text-xs ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stock.changePercent}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex-1 mr-3">
                    <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                      <span>Weight</span>
                      <span>{stock.weight}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                      <div 
                        className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${stock.weight}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Value</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      ${(stock.marketValue || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="relative">
              <svg width="200" height="200" viewBox="0 0 200 200" className="transform -rotate-90">
                {sortedByWeight.map((stock, index) => {
                  const radius = 80;
                  const circumference = 2 * Math.PI * radius;
                  const strokeDasharray = (stock.weight / 100) * circumference;
                  const strokeDashoffset = circumference - strokeDasharray;
                  const rotateOffset = sortedByWeight.slice(0, index).reduce((acc, s) => acc + s.weight, 0) * 3.6;
                  
                  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
                  const color = colors[index % colors.length];

                  return (
                    <motion.circle
                      key={stock.symbol}
                      cx="100"
                      cy="100"
                      r={radius}
                      fill="none"
                      stroke={color}
                      strokeWidth="16"
                      strokeDasharray={`${strokeDasharray} ${circumference - strokeDasharray}`}
                      strokeDashoffset="0"
                      transform={`rotate(${rotateOffset} 100 100)`}
                      initial={{ strokeDasharray: "0 628" }}
                      animate={{ strokeDasharray: `${strokeDasharray} ${circumference - strokeDasharray}` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className="drop-shadow-sm"
                    />
                  );
                })}
              </svg>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    ${(totalValue / 1000).toFixed(0)}K
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Total Value</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chart Legend (only for chart view) */}
      {viewMode === 'chart' && (
        <div className="mt-4 space-y-1">
          {sortedByWeight.slice(0, 3).map((stock, index) => {
            const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
            const color = colors[index % colors.length];
            
            return (
              <div key={stock.symbol} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {stock.symbol} ({stock.weight}%)
                </span>
              </div>
            );
          })}
          {sortedByWeight.length > 3 && (
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <span className="text-xs text-gray-600 dark:text-gray-400">
                Others ({sortedByWeight.slice(3).reduce((sum, s) => sum + s.weight, 0)}%)
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PortfolioWidget;
