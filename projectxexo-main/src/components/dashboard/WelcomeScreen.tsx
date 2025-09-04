'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  DollarSign,
  Zap,
  Shield,
  Palette,
  Activity
} from 'lucide-react';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import AlphaVantageSetup from './AlphaVantageSetup';

const WelcomeScreen: React.FC = () => {
  const [showAlphaVantageSetup, setShowAlphaVantageSetup] = useState(false);
  const { createDashboard, importDashboard } = useDashboardStore();

  if (showAlphaVantageSetup) {
    return (
      <AlphaVantageSetup onComplete={() => setShowAlphaVantageSetup(false)} />
    );
  }

  const handleCreateDashboard = () => {
    createDashboard('My Finance Dashboard', 'A customizable dashboard for tracking financial data');
  };

  const handleImportDemo = () => {
    // Create a demo dashboard with sample widgets
    const demoDashboard = {
      name: 'Demo Finance Dashboard',
      description: 'A sample dashboard with example financial widgets',
      widgets: [
        {
          type: 'card',
          title: 'Portfolio Value',
          position: { x: 0, y: 0 },
          size: { width: 3, height: 2 },
          config: {
            format: 'currency',
            iconName: 'dollar-sign',
            trend: true,
          },
        },
        {
          type: 'chart',
          title: 'Stock Performance',
          position: { x: 3, y: 0 },
          size: { width: 6, height: 4 },
          config: {
            chartType: 'line',
            xAxis: 'date',
            yAxis: 'price',
          },
        },
        {
          type: 'metric',
          title: 'Key Metrics',
          position: { x: 9, y: 0 },
          size: { width: 3, height: 4 },
          config: {
            format: 'number',
          },
        },
        {
          type: 'table',
          title: 'Recent Transactions',
          position: { x: 0, y: 2 },
          size: { width: 6, height: 4 },
          config: {
            sortable: true,
            pagination: true,
          },
        },
      ],
    };

    importDashboard(JSON.stringify(demoDashboard));
  };

  const features = [
    {
      icon: BarChart3,
      title: 'Interactive Charts',
      description: 'Create beautiful, responsive charts with real-time data updates',
    },
    {
      icon: Zap,
      title: 'Real-time Data',
      description: 'Connect to any API and get live updates with configurable refresh intervals',
    },
    {
      icon: Palette,
      title: 'Fully Customizable',
      description: 'Drag, drop, and resize widgets. Customize colors, themes, and layouts',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Built with modern security practices and reliable data handling',
    },
  ];

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="h-full flex flex-col items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Logo and Title */}
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl">
                <TrendingUp className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              FinBoard
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Build powerful, customizable finance dashboards with drag-and-drop widgets,
              real-time data integration, and beautiful analytics.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <button
              onClick={() => setShowAlphaVantageSetup(true)}
              className="group bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center space-x-2">
                <Activity className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                <span>Alpha Vantage Dashboard</span>
              </div>
            </button>
            
            <button
              onClick={handleCreateDashboard}
              className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center space-x-2">
                <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
                <span>Custom Dashboard</span>
              </div>
            </button>
            
            <button
              onClick={handleImportDemo}
              className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                <span>Try Demo</span>
              </div>
            </button>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-lg mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Widget Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-100 dark:border-gray-700"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Widget Types
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { icon: DollarSign, name: 'Cards', color: 'bg-green-500' },
                { icon: BarChart3, name: 'Charts', color: 'bg-blue-500' },
                { icon: PieChart, name: 'Metrics', color: 'bg-purple-500' },
                { icon: TrendingUp, name: 'Tables', color: 'bg-orange-500' },
                { icon: BarChart3, name: 'Lists', color: 'bg-pink-500' },
                { icon: PieChart, name: 'Gauges', color: 'bg-indigo-500' },
              ].map((widget, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                >
                  <div className={`${widget.color} p-3 rounded-lg mb-2`}>
                    <widget.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {widget.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
