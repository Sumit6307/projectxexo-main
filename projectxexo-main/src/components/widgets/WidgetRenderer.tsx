'use client';

import React, { useMemo } from 'react';
import { Widget } from '../../types';
import CardWidget from './types/CardWidget';
import ChartWidget from './types/ChartWidget';
import TableWidget from './types/TableWidget';
import MetricWidget from './types/MetricWidget';
import ListWidget from './types/ListWidget';
import GaugeWidget from './types/GaugeWidget';
import PortfolioWidget from './types/PortfolioWidget';

interface WidgetRendererProps {
  widget: Widget;
  data?: any;
}

const WidgetRenderer: React.FC<WidgetRendererProps> = ({ widget, data }) => {
  // Memoize the widget component to prevent unnecessary re-renders
  const WidgetComponent = useMemo(() => {
    switch (widget.type) {
      case 'card':
        return CardWidget;
      case 'chart':
        return ChartWidget;
      case 'table':
        return TableWidget;
      case 'metric':
        return MetricWidget;
      case 'list':
        return ListWidget;
      case 'gauge':
        return GaugeWidget;
      case 'portfolio':
        return PortfolioWidget;
      default:
        return null;
    }
  }, [widget.type]);

  if (!WidgetComponent) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
          <p className="text-sm font-medium">Unknown Widget Type</p>
          <p className="text-xs text-gray-400 mt-1">
            Widget type '{widget.type}' is not supported
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <WidgetComponent widget={widget} data={data} />
    </div>
  );
};

export default WidgetRenderer;
