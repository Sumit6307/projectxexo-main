'use client';

import React, { useCallback, useMemo } from 'react';
import { Responsive, WidthProvider, Layout as GridLayout } from 'react-grid-layout';
import { useDashboardStore } from '../../stores/simple-dashboard-store';
import { Widget } from '../../types';
import WidgetRenderer from '../widgets/WidgetRenderer';
import WidgetWrapper from '../widgets/WidgetWrapper';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

interface DashboardGridProps {
  className?: string;
}

const DashboardGrid: React.FC<DashboardGridProps> = ({ className = '' }) => {
  const {
    widgets,
    currentDashboard,
    selectedWidget,
    isDragging,
    isResizing,
    gridLocked,
    previewMode,
    moveWidget,
    resizeWidget,
    selectWidget,
    setDragging,
    setResizing,
    saveToHistory,
  } = useDashboardStore();

  // Convert widgets to grid layout format
  const layouts = useMemo(() => {
    const layout: GridLayout[] = widgets.map((widget) => ({
      i: widget.id,
      x: widget.position.x,
      y: widget.position.y,
      w: widget.size.width,
      h: widget.size.height,
      minW: widget.size.minWidth || 1,
      minH: widget.size.minHeight || 1,
      maxW: widget.size.maxWidth || undefined,
      maxH: widget.size.maxHeight || undefined,
      static: gridLocked || previewMode,
    }));

    return {
      lg: layout,
      md: layout,
      sm: layout,
      xs: layout,
      xxs: layout,
    };
  }, [widgets, gridLocked, previewMode]);

  // Grid breakpoints and column definitions
  const breakpoints = useMemo(() => {
    if (currentDashboard?.layout?.breakpoints) {
      return currentDashboard.layout.breakpoints;
    }
    return { lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 };
  }, [currentDashboard]);

  const cols = useMemo(() => {
    const gridCols = currentDashboard?.layout?.grid?.cols || 12;
    return {
      lg: gridCols,
      md: gridCols,
      sm: Math.min(gridCols, 8),
      xs: Math.min(gridCols, 4),
      xxs: Math.min(gridCols, 2),
    };
  }, [currentDashboard]);

  // Event handlers
  const handleLayoutChange = useCallback(
    (layout: GridLayout[], layouts: any) => {
      if (gridLocked || previewMode) return;

      // Update widget positions and sizes
      layout.forEach((item) => {
        const widget = widgets.find((w) => w.id === item.i);
        if (widget) {
          const newPosition = { x: item.x, y: item.y };
          const newSize = { 
            width: item.w, 
            height: item.h,
            minWidth: widget.size.minWidth,
            minHeight: widget.size.minHeight,
            maxWidth: widget.size.maxWidth,
            maxHeight: widget.size.maxHeight,
          };

          // Only update if position or size actually changed
          if (
            widget.position.x !== newPosition.x ||
            widget.position.y !== newPosition.y ||
            widget.size.width !== newSize.width ||
            widget.size.height !== newSize.height
          ) {
            moveWidget(item.i, newPosition);
            resizeWidget(item.i, newSize);
          }
        }
      });
    },
    [widgets, gridLocked, previewMode, moveWidget, resizeWidget]
  );

  const handleDragStart = useCallback(
    (layout: GridLayout[], oldItem: GridLayout, newItem: GridLayout, placeholder: GridLayout, event: MouseEvent, element: HTMLElement) => {
      setDragging(true);
      selectWidget(newItem.i);
    },
    [setDragging, selectWidget]
  );

  const handleDragStop = useCallback(
    (layout: GridLayout[], oldItem: GridLayout, newItem: GridLayout, placeholder: GridLayout, event: MouseEvent, element: HTMLElement) => {
      setDragging(false);
      saveToHistory('Move widget');
    },
    [setDragging, saveToHistory]
  );

  const handleResizeStart = useCallback(
    (layout: GridLayout[], oldItem: GridLayout, newItem: GridLayout, placeholder: GridLayout, event: MouseEvent, element: HTMLElement) => {
      setResizing(true);
      selectWidget(newItem.i);
    },
    [setResizing, selectWidget]
  );

  const handleResizeStop = useCallback(
    (layout: GridLayout[], oldItem: GridLayout, newItem: GridLayout, placeholder: GridLayout, event: MouseEvent, element: HTMLElement) => {
      setResizing(false);
      saveToHistory('Resize widget');
    },
    [setResizing, saveToHistory]
  );

  const handleWidgetClick = useCallback(
    (widget: Widget, event: React.MouseEvent) => {
      if (previewMode) return;
      
      event.stopPropagation();
      selectWidget(selectedWidget === widget.id ? null : widget.id);
    },
    [previewMode, selectedWidget, selectWidget]
  );

  // Grid configuration
  const gridProps = useMemo(() => {
    const cellSize = currentDashboard?.layout?.grid?.cellSize || 100;
    const gap = currentDashboard?.layout?.grid?.gap || 16;
    
    return {
      className: `dashboard-grid ${className}`,
      layouts,
      breakpoints,
      cols,
      rowHeight: cellSize,
      margin: [gap, gap] as [number, number],
      containerPadding: [gap, gap] as [number, number],
      isDraggable: !gridLocked && !previewMode,
      isResizable: !gridLocked && !previewMode,
      useCSSTransforms: true,
      autoSize: true,
      preventCollision: false,
      compactType: 'vertical' as const,
      onLayoutChange: handleLayoutChange,
      onDragStart: handleDragStart,
      onDragStop: handleDragStop,
      onResizeStart: handleResizeStart,
      onResizeStop: handleResizeStop,
    };
  }, [
    currentDashboard,
    className,
    layouts,
    breakpoints,
    cols,
    gridLocked,
    previewMode,
    handleLayoutChange,
    handleDragStart,
    handleDragStop,
    handleResizeStart,
    handleResizeStop,
  ]);

  // Custom styles for grid
  const gridStyles = useMemo(() => {
    if (!currentDashboard?.theme) return {};
    
    return {
      '--grid-background': currentDashboard.theme.backgroundColor,
      '--widget-background': currentDashboard.theme.cardBackground,
      '--border-color': currentDashboard.theme.borderColor,
      '--text-color': currentDashboard.theme.textColor,
      '--primary-color': currentDashboard.theme.primaryColor,
    } as React.CSSProperties;
  }, [currentDashboard?.theme]);

  if (!currentDashboard) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
          <h3 className="text-lg font-medium mb-2">No Dashboard Selected</h3>
          <p>Create or select a dashboard to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`dashboard-container h-full overflow-auto ${currentDashboard?.theme?.mode === 'dark' ? 'dark' : ''}`}
      style={gridStyles}
    >
      <ResponsiveGridLayout {...gridProps}>
        {widgets.map((widget) => (
          <div 
            key={widget.id}
            className={`widget-container ${
              selectedWidget === widget.id ? 'widget-selected' : ''
            } ${isDragging ? 'widget-dragging' : ''} ${
              isResizing ? 'widget-resizing' : ''
            }`}
            onClick={(e) => handleWidgetClick(widget, e)}
          >
            <WidgetWrapper
              widget={widget}
              isSelected={selectedWidget === widget.id}
              isDragging={isDragging}
              isResizing={isResizing}
              previewMode={previewMode}
            >
              <WidgetRenderer widget={widget} />
            </WidgetWrapper>
          </div>
        ))}
      </ResponsiveGridLayout>

      <style jsx>{`
        .dashboard-container {
          background-color: var(--grid-background, #f8fafc);
        }
        
        .widget-container {
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .widget-container:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .widget-selected {
          box-shadow: 0 0 0 2px var(--primary-color, #3b82f6);
        }
        
        .widget-dragging {
          z-index: 100;
          opacity: 0.8;
        }
        
        .widget-resizing {
          z-index: 100;
        }
        
        .react-grid-layout {
          position: relative;
        }
        
        .react-grid-item {
          transition: all 200ms ease;
          transition-property: left, top;
        }
        
        .react-grid-item.cssTransforms {
          transition-property: transform;
        }
        
        .react-grid-item > .react-resizable-handle {
          position: absolute;
          width: 20px;
          height: 20px;
          bottom: 0;
          right: 0;
          background: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNiIgaGVpZ2h0PSI2IiB2aWV3Qm94PSIwIDAgNiA2IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZG90cyBmaWxsPSIjOTk5IiBvcGFjaXR5PSIwLjgiIGQ9Ik02IDZIL1Y0aDJWNmgzem0tM0gtVjBIMnYySDZWNmgtM3oiLz4KPHN2Zz4K') no-repeat;
          background-origin: content-box;
          box-sizing: border-box;
          cursor: se-resize;
        }
        
        .react-grid-item > .react-resizable-handle::after {
          content: '';
          position: absolute;
          right: 3px;
          bottom: 3px;
          width: 5px;
          height: 5px;
          border-right: 2px solid rgba(0, 0, 0, 0.4);
          border-bottom: 2px solid rgba(0, 0, 0, 0.4);
        }
        
        .react-grid-placeholder {
          background: var(--primary-color, #3b82f6);
          opacity: 0.2;
          transition-duration: 100ms;
          z-index: 2;
          border-radius: 8px;
        }
        
        /* Dark mode styles */
        .dark .widget-container:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        
        .dark .react-grid-item > .react-resizable-handle::after {
          border-right-color: rgba(255, 255, 255, 0.4);
          border-bottom-color: rgba(255, 255, 255, 0.4);
        }
      `}</style>
    </div>
  );
};

export default DashboardGrid;
