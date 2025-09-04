'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  X, 
  Edit3, 
  Save, 
  Trash2, 
  TrendingUp,
  PieChart,
  AlertCircle,
  Search
} from 'lucide-react';
import { useDashboardStore } from '../../stores/simple-dashboard-store';

export interface CustomStock {
  id: string;
  symbol: string;
  name: string;
  weight: number;
  price?: number;
  change?: number;
  changePercent?: string;
}

interface CustomStockManagerProps {
  onClose?: () => void;
  onStockAdded?: (stock: CustomStock) => void;
}

const CustomStockManager: React.FC<CustomStockManagerProps> = ({ onClose, onStockAdded }) => {
  const { currentDashboard, updateWidget, addWidget } = useDashboardStore();
  
  const [stocks, setStocks] = useState<CustomStock[]>([
    { id: '1', symbol: 'AAPL', name: 'Apple Inc.', weight: 40, price: 175.43, change: 2.15, changePercent: '+1.24%' },
    { id: '2', symbol: 'GOOGL', name: 'Alphabet Inc.', weight: 25, price: 128.45, change: -1.32, changePercent: '-1.02%' },
    { id: '3', symbol: 'MSFT', name: 'Microsoft Corp.', weight: 35, price: 348.92, change: 3.87, changePercent: '+1.12%' },
  ]);
  
  const [newStock, setNewStock] = useState({
    symbol: '',
    name: '',
    weight: 0
  });
  
  const [editingStock, setEditingStock] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<{ [key: string]: any }>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Popular stocks for suggestions
  const popularStocks = [
    { symbol: 'TSLA', name: 'Tesla, Inc.' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation' },
    { symbol: 'AMD', name: 'Advanced Micro Devices' },
    { symbol: 'META', name: 'Meta Platforms Inc.' },
    { symbol: 'NFLX', name: 'Netflix Inc.' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.' },
    { symbol: 'CRM', name: 'Salesforce Inc.' },
    { symbol: 'UBER', name: 'Uber Technologies' },
  ];

  const filteredSuggestions = popularStocks.filter(stock =>
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalWeight = stocks.reduce((sum, stock) => sum + stock.weight, 0);

  const handleAddStock = () => {
    if (newStock.symbol && newStock.name && newStock.weight > 0) {
      const stock: CustomStock = {
        id: crypto.randomUUID(),
        symbol: newStock.symbol.toUpperCase(),
        name: newStock.name,
        weight: newStock.weight,
        price: Math.random() * 300 + 50, // Mock price
        change: (Math.random() - 0.5) * 10,
        changePercent: ((Math.random() - 0.5) * 5).toFixed(2) + '%'
      };
      
      setStocks([...stocks, stock]);
      setNewStock({ symbol: '', name: '', weight: 0 });
      setShowAddForm(false);
      onStockAdded?.(stock);
    }
  };

  const handleRemoveStock = (id: string) => {
    setStocks(stocks.filter(stock => stock.id !== id));
  };

  const handleEditStock = (id: string) => {
    const stock = stocks.find(s => s.id === id);
    if (stock) {
      setEditingStock(id);
      setEditValues({
        symbol: stock.symbol,
        name: stock.name,
        weight: stock.weight
      });
    }
  };

  const handleSaveEdit = (id: string) => {
    setStocks(stocks.map(stock => 
      stock.id === id 
        ? { ...stock, ...editValues }
        : stock
    ));
    setEditingStock(null);
    setEditValues({});
  };

  const handleCancelEdit = () => {
    setEditingStock(null);
    setEditValues({});
  };

  const normalizeWeights = () => {
    if (totalWeight === 0) return;
    
    const factor = 100 / totalWeight;
    setStocks(stocks.map(stock => ({
      ...stock,
      weight: Math.round(stock.weight * factor * 100) / 100
    })));
  };

  const createPortfolioWidget = () => {
    if (!currentDashboard) return;
    
    const portfolioWidget = {
      type: 'portfolio' as const,
      title: 'Custom Portfolio',
      position: { x: 0, y: 0 },
      size: { width: 4, height: 4 },
      config: {
        showHeader: true,
        showBorder: true,
        backgroundColor: '#ffffff',
        textColor: '#1f2937',
        portfolioData: stocks
      },
      apiConnection: undefined,
      refreshInterval: 60,
    };

    addWidget(portfolioWidget);
    onClose?.();
  };

  const selectSuggestion = (suggestion: { symbol: string; name: string }) => {
    setNewStock({
      symbol: suggestion.symbol,
      name: suggestion.name,
      weight: 10
    });
    setSearchTerm('');
  };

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
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <PieChart className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Custom Portfolio Manager
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Add and manage your custom stock portfolio with adjustable weights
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

        <div className="flex h-[calc(90vh-180px)]">
          {/* Stock List */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Portfolio Holdings
              </h3>
              <div className="flex items-center space-x-2">
                <span className={`text-sm font-medium ${totalWeight === 100 ? 'text-green-600' : totalWeight > 100 ? 'text-red-600' : 'text-orange-600'}`}>
                  Total: {totalWeight.toFixed(1)}%
                </span>
                {totalWeight !== 100 && (
                  <button
                    onClick={normalizeWeights}
                    className="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition-colors"
                  >
                    Normalize
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <AnimatePresence>
                {stocks.map((stock) => (
                  <motion.div
                    key={stock.id}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600"
                  >
                    {editingStock === stock.id ? (
                      <div className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          value={editValues.symbol || ''}
                          onChange={(e) => setEditValues({ ...editValues, symbol: e.target.value.toUpperCase() })}
                          className="col-span-2 px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                          placeholder="SYMBOL"
                        />
                        <input
                          type="text"
                          value={editValues.name || ''}
                          onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                          className="col-span-5 px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                          placeholder="Company Name"
                        />
                        <input
                          type="number"
                          value={editValues.weight || 0}
                          onChange={(e) => setEditValues({ ...editValues, weight: parseFloat(e.target.value) || 0 })}
                          className="col-span-2 px-2 py-1 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                          min="0"
                          max="100"
                          step="0.1"
                        />
                        <div className="col-span-3 flex space-x-1">
                          <button
                            onClick={() => handleSaveEdit(stock.id)}
                            className="p-1 text-green-600 hover:bg-green-100 dark:hover:bg-green-900 rounded"
                          >
                            <Save className="h-4 w-4" />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="p-1 text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {stock.symbol}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {stock.name}
                            </span>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-gray-900 dark:text-white">
                                ${stock.price?.toFixed(2)}
                              </span>
                              <span className={`text-sm ${stock.change && stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {stock.changePercent}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center mt-2">
                            <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-4">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${Math.min((stock.weight / 100) * 100, 100)}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[3rem]">
                              {stock.weight.toFixed(1)}%
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 ml-4">
                          <button
                            onClick={() => handleEditStock(stock.id)}
                            className="p-1 text-gray-600 hover:text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleRemoveStock(stock.id)}
                            className="p-1 text-gray-600 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Add Stock Button */}
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="w-full mt-4 p-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600"
            >
              <Plus className="h-5 w-5" />
              <span>Add Stock</span>
            </button>
          </div>

          {/* Add Stock Panel */}
          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 320, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="bg-gray-50 dark:bg-gray-700 border-l border-gray-200 dark:border-gray-600 overflow-hidden"
              >
                <div className="p-6 h-full">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                    Add New Stock
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Search Stock
                      </label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:text-white"
                          placeholder="Search stocks..."
                        />
                      </div>
                      
                      {searchTerm && (
                        <div className="mt-2 max-h-32 overflow-y-auto bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg">
                          {filteredSuggestions.map((suggestion) => (
                            <button
                              key={suggestion.symbol}
                              onClick={() => selectSuggestion(suggestion)}
                              className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-500 text-sm"
                            >
                              <div className="font-medium">{suggestion.symbol}</div>
                              <div className="text-gray-500 dark:text-gray-400 text-xs">{suggestion.name}</div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Symbol
                      </label>
                      <input
                        type="text"
                        value={newStock.symbol}
                        onChange={(e) => setNewStock({ ...newStock, symbol: e.target.value.toUpperCase() })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:text-white"
                        placeholder="e.g., AAPL"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={newStock.name}
                        onChange={(e) => setNewStock({ ...newStock, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:text-white"
                        placeholder="e.g., Apple Inc."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Weight (%)
                      </label>
                      <input
                        type="number"
                        value={newStock.weight}
                        onChange={(e) => setNewStock({ ...newStock, weight: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:text-white"
                        min="0"
                        max="100"
                        step="0.1"
                        placeholder="10.0"
                      />
                    </div>

                    <button
                      onClick={handleAddStock}
                      disabled={!newStock.symbol || !newStock.name || newStock.weight <= 0}
                      className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Stock</span>
                    </button>
                  </div>

                  {totalWeight !== 100 && (
                    <div className="mt-6 p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="h-4 w-4 text-orange-600" />
                        <span className="text-sm text-orange-600 dark:text-orange-400">
                          Portfolio weights should total 100%
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {stocks.length} stocks • Total weight: {totalWeight.toFixed(1)}%
            </div>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
              <button
                onClick={createPortfolioWidget}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <TrendingUp className="h-4 w-4" />
                <span>Create Portfolio Widget</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CustomStockManager;
