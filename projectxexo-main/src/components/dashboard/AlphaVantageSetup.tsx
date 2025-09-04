'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  BarChart3, 
  DollarSign, 
  Activity,
  Plus,
  Check
} from 'lucide-react';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import { useApiStore } from '../../stores/simple-api-store';
import { alphaVantageConnections, alphaVantageWidgets, popularStocks } from '../../lib/alpha-vantage';

interface AlphaVantageSetupProps {
  onComplete?: () => void;
}

const AlphaVantageSetup: React.FC<AlphaVantageSetupProps> = ({ onComplete }) => {
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [isCreating, setIsCreating] = useState(false);
  const [step, setStep] = useState<'select' | 'creating' | 'complete'>('select');
  
  const { createDashboard, addWidget } = useDashboardStore();
  const { addConnection } = useApiStore();

  const handleCreateDashboard = async () => {
    setIsCreating(true);
    setStep('creating');

    try {
      // Create new dashboard
      createDashboard(
        `${selectedStock} Finance Dashboard`,
        `Real-time financial dashboard for ${selectedStock} with Alpha Vantage data`
      );

      // Wait a moment for dashboard to be created
      await new Promise(resolve => setTimeout(resolve, 100));

      // Add Alpha Vantage API connections
      const connectionIds: string[] = [];
      
      for (const connection of alphaVantageConnections) {
        // Customize URL for selected stock
        const customizedConnection = {
          ...connection,
          name: `${connection.name} (${selectedStock})`,
          url: connection.url.replace('AAPL', selectedStock),
        };
        
        const id = addConnection(customizedConnection);
        connectionIds.push(id);
      }

      // Add widgets with API connections
      const widgetsToAdd = alphaVantageWidgets.map((widget, index) => ({
        ...widget,
        id: crypto.randomUUID(),
        title: widget.title.replace('AAPL', selectedStock),
        apiConnection: connectionIds[index] ? connectionIds[index] : undefined,
        refreshInterval: 60, // 1 minute refresh
      }));

      // Add widgets to dashboard
      for (const widget of widgetsToAdd) {
        addWidget(widget);
      }

      // Wait a moment for dramatic effect
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setStep('complete');
      
      // Complete setup after another moment
      setTimeout(() => {
        onComplete?.();
      }, 1500);

    } catch (error) {
      console.error('Failed to create Alpha Vantage dashboard:', error);
      setIsCreating(false);
      setStep('select');
    }
  };

  if (step === 'creating') {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-blue-100 dark:bg-blue-900 p-6 rounded-full mb-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <Activity className="h-12 w-12 text-blue-600 dark:text-blue-400" />
          </motion.div>
        </motion.div>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Creating Your Dashboard
        </h2>
        
        <div className="max-w-md text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-2 text-gray-600 dark:text-gray-400"
          >
            <p>🔌 Connecting to Alpha Vantage API...</p>
            <p>📊 Setting up widgets...</p>
            <p>⚡ Configuring real-time data...</p>
          </motion.div>
        </div>
      </div>
    );
  }

  if (step === 'complete') {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="bg-green-100 dark:bg-green-900 p-6 rounded-full mb-6"
        >
          <Check className="h-12 w-12 text-green-600 dark:text-green-400" />
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Dashboard Created Successfully!
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-600 dark:text-gray-400 text-center max-w-md"
        >
          Your {selectedStock} finance dashboard is ready with real-time data from Alpha Vantage.
        </motion.p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-green-500 to-blue-600 p-4 rounded-2xl">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Alpha Vantage Integration
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Create a professional finance dashboard with real-time stock data
          </p>
        </div>

        {/* Stock Selection */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Choose a Stock to Track
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {popularStocks.map((stock) => (
              <button
                key={stock.symbol}
                onClick={() => setSelectedStock(stock.symbol)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedStock === stock.symbol
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="font-semibold text-sm">{stock.symbol}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {stock.name}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Features Preview */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Dashboard Will Include
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: DollarSign, name: 'Real-time Price', color: 'bg-green-500' },
              { icon: BarChart3, name: 'Price Charts', color: 'bg-blue-500' },
              { icon: TrendingUp, name: 'Market Movers', color: 'bg-purple-500' },
              { icon: Activity, name: 'Technical Indicators', color: 'bg-orange-500' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div className={`${feature.color} p-3 rounded-lg mb-2`}>
                  <feature.icon className="h-5 w-5 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {feature.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* API Key Info */}
        <div className="mb-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center justify-center mb-2">
            <Check className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
            <span className="text-green-800 dark:text-green-200 font-medium">
              Alpha Vantage API Key Configured
            </span>
          </div>
          <p className="text-green-700 dark:text-green-300 text-sm">
            Your dashboard will use real-time data from Alpha Vantage with 5 requests per minute.
          </p>
        </div>

        {/* Create Button */}
        <button
          onClick={handleCreateDashboard}
          disabled={isCreating}
          className="group bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          <div className="flex items-center space-x-2">
            <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
            <span>Create {selectedStock} Dashboard</span>
          </div>
        </button>
      </motion.div>
    </div>
  );
};

export default AlphaVantageSetup;
