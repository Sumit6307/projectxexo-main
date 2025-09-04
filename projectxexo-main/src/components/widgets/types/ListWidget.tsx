'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter,
  ChevronRight,
  ExternalLink,
  Star,
  Heart,
  Bookmark
} from 'lucide-react';
import { Widget } from '../../../types';

interface ListWidgetProps {
  widget: Widget;
  data?: any;
}

const ListWidget: React.FC<ListWidgetProps> = ({ widget, data }) => {
  const { config } = widget;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Process list data
  const listData = useMemo(() => {
    if (!data) return [];
    
    const dataArray = Array.isArray(data) ? data : [data];
    
    return dataArray.map((item, index) => ({
      id: item.id || index,
      title: item.title || item.name || item.label || `Item ${index + 1}`,
      subtitle: item.subtitle || item.description || item.detail,
      value: item.value || item.amount || item.price,
      category: item.category || item.type || 'general',
      status: item.status,
      priority: item.priority,
      date: item.date || item.createdAt || item.updatedAt,
      url: item.url || item.link,
      image: item.image || item.avatar || item.thumbnail,
      tags: item.tags || [],
      metadata: item.metadata || {},
      ...item,
    }));
  }, [data]);

  // Get unique categories for filtering
  const categories = useMemo(() => {
    const cats = new Set(listData.map(item => item.category));
    return ['all', ...Array.from(cats)];
  }, [listData]);

  // Filter and search data
  const filteredData = useMemo(() => {
    let filtered = listData;

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.tags && item.tags.some((tag: string) => 
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        ))
      );
    }

    return filtered;
  }, [listData, selectedCategory, searchTerm]);

  // Format value
  const formatValue = (value: any): string => {
    if (value === null || value === undefined) return '';
    
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return String(value);

    const { format, precision = 2 } = config;
    
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: precision,
          maximumFractionDigits: precision,
        }).format(numValue);
        
      case 'percentage':
        return `${numValue.toFixed(precision)}%`;
        
      case 'number':
        return numValue.toLocaleString();
        
      default:
        return String(value);
    }
  };

  // Get status color
  const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'completed':
      case 'success':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending':
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'inactive':
      case 'failed':
      case 'error':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'draft':
      case 'paused':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  // Get priority indicator
  const getPriorityIcon = (priority?: string) => {
    switch (priority?.toLowerCase()) {
      case 'high':
      case 'urgent':
        return <Star className="h-3 w-3 text-red-500" />;
      case 'medium':
        return <Heart className="h-3 w-3 text-yellow-500" />;
      case 'low':
        return <Bookmark className="h-3 w-3 text-green-500" />;
      default:
        return null;
    }
  };

  if (!listData.length) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <p className="text-sm font-medium">No Items Available</p>
          <p className="text-xs text-gray-400 mt-1">
            Connect a data source to display list
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* List Controls */}
      {(config.filterable !== false || categories.length > 2) && (
        <div className="flex items-center space-x-2 p-2 border-b border-gray-200 dark:border-gray-700">
          {/* Search */}
          {config.filterable !== false && (
            <div className="relative flex-1">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}
          
          {/* Category Filter */}
          {categories.length > 2 && (
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : 
                   category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* List Items */}
      <div className="flex-1 overflow-auto">
        <AnimatePresence>
          {filteredData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2, delay: index * 0.02 }}
              className="border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="p-3">
                <div className="flex items-start justify-between">
                  {/* Main Content */}
                  <div className="flex items-start space-x-3 flex-1 min-w-0">
                    {/* Image/Avatar */}
                    {item.image && (
                      <div className="flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      </div>
                    )}
                    
                    {/* Text Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {item.title}
                        </h4>
                        
                        {/* Priority indicator */}
                        {getPriorityIcon(item.priority)}
                        
                        {/* Status badge */}
                        {item.status && (
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        )}
                      </div>
                      
                      {/* Subtitle */}
                      {item.subtitle && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                          {item.subtitle}
                        </p>
                      )}
                      
                      {/* Tags */}
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {item.tags.slice(0, 3).map((tag: string, tagIndex: number) => (
                            <span
                              key={tagIndex}
                              className="inline-flex items-center px-2 py-0.5 rounded-md text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                            >
                              {tag}
                            </span>
                          ))}
                          {item.tags.length > 3 && (
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              +{item.tags.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                      
                      {/* Date */}
                      {item.date && (
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          {new Date(item.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right Side Content */}
                  <div className="flex items-center space-x-2 ml-3">
                    {/* Value */}
                    {item.value !== undefined && (
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatValue(item.value)}
                        </p>
                      </div>
                    )}
                    
                    {/* External link */}
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        title="Open link"
                      >
                        <ExternalLink className="h-3 w-3 text-gray-400" />
                      </a>
                    )}
                    
                    {/* Chevron for navigation hint */}
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Footer with count */}
      {filteredData.length > 0 && (
        <div className="p-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            {filteredData.length} of {listData.length} items
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>
      )}
    </div>
  );
};

export default ListWidget;
