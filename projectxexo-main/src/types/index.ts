// Core widget and dashboard types
export interface Widget {
  id: string;
  type: WidgetType;
  title: string;
  position: WidgetPosition;
  size: WidgetSize;
  config: WidgetConfig;
  apiConnection?: string | ApiConnection;
  refreshInterval?: number; // in seconds
  lastUpdated?: Date;
  error?: string;
}

export interface WidgetPosition {
  x: number;
  y: number;
}

export interface WidgetSize {
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
}

export type WidgetType = 'card' | 'chart' | 'table' | 'metric' | 'list' | 'gauge' | 'portfolio';

export interface WidgetConfig {
  // Common config for all widgets
  showHeader?: boolean;
  showBorder?: boolean;
  backgroundColor?: string;
  textColor?: string;
  
  // Chart-specific config
  chartType?: 'line' | 'bar' | 'pie' | 'area' | 'scatter';
  xAxis?: string;
  yAxis?: string;
  colorScheme?: string[];
  
  // Table-specific config
  columns?: TableColumn[];
  sortable?: boolean;
  filterable?: boolean;
  pagination?: boolean;
  
  // Card-specific config
  valueField?: string;
  labelField?: string;
  iconName?: string;
  trend?: boolean;
  
  // Metric-specific config
  format?: 'currency' | 'percentage' | 'number' | 'date';
  precision?: number;
  prefix?: string;
  suffix?: string;

  // Portfolio-specific config
  portfolioData?: any[];
  viewMode?: 'table' | 'chart';
}

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  format?: 'currency' | 'percentage' | 'number' | 'date' | 'text';
  width?: number;
}

// API and data types
export interface ApiConnection {
  id: string;
  name: string;
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  params?: Record<string, any>;
  body?: any;
  fieldMapping: FieldMapping;
  auth?: AuthConfig;
  rateLimit?: RateLimit;
}

export interface FieldMapping {
  dataPath: string; // JSONPath to the data array/object
  fields: Record<string, string>; // Widget field -> API response field mapping
}

export interface AuthConfig {
  type: 'none' | 'bearer' | 'apikey' | 'basic';
  token?: string;
  apiKey?: string;
  username?: string;
  password?: string;
  headerName?: string; // for API key auth
}

export interface RateLimit {
  requests: number;
  period: number; // in seconds
  lastReset: number;
  remaining: number;
}

// Dashboard and layout types
export interface Dashboard {
  id: string;
  name: string;
  description?: string;
  widgets: Widget[];
  layout: DashboardLayout;
  theme: DashboardTheme;
  settings: DashboardSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardLayout {
  grid: {
    cols: number;
    rows: number;
    cellSize: number;
    gap: number;
  };
  breakpoints: Record<string, number>;
}

export interface DashboardTheme {
  mode: 'light' | 'dark' | 'auto';
  primaryColor: string;
  backgroundColor: string;
  cardBackground: string;
  textColor: string;
  borderColor: string;
}

export interface DashboardSettings {
  autoSave: boolean;
  globalRefreshInterval?: number;
  enableAnimations: boolean;
  compactMode: boolean;
  showGridLines: boolean;
}

// Data processing types
export interface DataPoint {
  [key: string]: any;
}

export interface ApiResponse {
  data: any;
  timestamp: Date;
  status: number;
  error?: string;
}

export interface CacheEntry {
  data: any;
  timestamp: Date;
  ttl: number; // time to live in seconds
}

// UI and interaction types
export interface WidgetDragItem {
  id: string;
  type: WidgetType;
  position: WidgetPosition;
  size: WidgetSize;
}

export interface HistoryState {
  widgets: Widget[];
  timestamp: Date;
  action: string;
}

// Configuration panel types
export interface ConfigPanel {
  isOpen: boolean;
  widgetId?: string;
  section: 'general' | 'data' | 'style' | 'api';
}

// Error types
export interface WidgetError {
  widgetId: string;
  message: string;
  type: 'api' | 'config' | 'render' | 'data';
  timestamp: Date;
}

// Template and export types
export interface DashboardTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  dashboard: Omit<Dashboard, 'id' | 'createdAt' | 'updatedAt'>;
  preview?: string;
}

export interface ExportOptions {
  format: 'json' | 'csv' | 'pdf' | 'png';
  includeData: boolean;
  includeConfig: boolean;
  dateRange?: {
    start: Date;
    end: Date;
  };
}
