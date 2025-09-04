import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Dashboard, Widget, DashboardTheme } from '../types';

const defaultTheme: DashboardTheme = {
  mode: 'light',
  primaryColor: '#3b82f6',
  backgroundColor: '#f8fafc',
  cardBackground: '#ffffff',
  textColor: '#1e293b',
  borderColor: '#e2e8f0',
};

const createDefaultDashboard = (name: string, description?: string): Dashboard => ({
  id: crypto.randomUUID(),
  name,
  description,
  widgets: [],
  layout: {
    grid: { cols: 12, rows: 12, cellSize: 100, gap: 16 },
    breakpoints: { lg: 1200, md: 996, sm: 768, xs: 480 },
  },
  theme: defaultTheme,
  settings: {
    autoSave: true,
    globalRefreshInterval: 300,
    enableAnimations: true,
    compactMode: false,
    showGridLines: false,
  },
  createdAt: new Date(),
  updatedAt: new Date(),
});

interface SimpleDashboardState {
  currentDashboard: Dashboard | null;
  dashboards: Dashboard[];
  widgets: Widget[];
  selectedWidget: string | null;
  sidebarOpen: boolean;
  configPanelOpen: boolean;
  previewMode: boolean;
  gridLocked: boolean;
  isDragging: boolean;
  isResizing: boolean;

  // Actions
  createDashboard: (name: string, description?: string) => void;
  loadDashboard: (id: string) => void;
  deleteDashboard: (id: string) => void;
  renameDashboard: (id: string, name: string, description?: string) => void;
  exportDashboard: (format: 'json' | 'csv') => string;
  importDashboard: (dashboardData: string) => void;
  addWidget: (widget: Omit<Widget, 'id'>) => void;
  updateWidget: (id: string, updates: Partial<Widget>) => void;
  deleteWidget: (id: string) => void;
  duplicateWidget: (id: string) => void;
  moveWidget: (id: string, position: { x: number; y: number }) => void;
  resizeWidget: (id: string, size: { width: number; height: number; minWidth?: number; minHeight?: number; maxWidth?: number; maxHeight?: number }) => void;
  selectWidget: (id: string | null) => void;
  setDragging: (isDragging: boolean) => void;
  setResizing: (isResizing: boolean) => void;
  saveToHistory: (action: string) => void;
  toggleSidebar: () => void;
  toggleConfigPanel: () => void;
  setConfigPanelOpen: (open: boolean) => void;
  togglePreviewMode: () => void;
  toggleGridLock: () => void;
  updateTheme: (theme: Partial<DashboardTheme>) => void;
}

export const useDashboardStore = create<SimpleDashboardState>()(
  persist(
    (set, get) => ({
      currentDashboard: null,
      dashboards: [],
      widgets: [],
      selectedWidget: null,
      sidebarOpen: true,
      configPanelOpen: false,
      previewMode: false,
      gridLocked: false,
      isDragging: false,
      isResizing: false,

      createDashboard: (name: string, description?: string) => {
        const newDashboard = createDefaultDashboard(name, description);
        set((state) => ({
          ...state,
          dashboards: [...state.dashboards, newDashboard],
          currentDashboard: newDashboard,
          widgets: [],
          selectedWidget: null,
        }));
      },

      loadDashboard: (id: string) => {
        const state = get();
        const dashboard = state.dashboards.find((d) => d.id === id);
        if (dashboard) {
          set({
            ...state,
            currentDashboard: dashboard,
            widgets: dashboard.widgets || [],
            selectedWidget: null,
          });
        }
      },

      addWidget: (widget: Omit<Widget, 'id'>) => {
        const newWidget: Widget = {
          ...widget,
          id: crypto.randomUUID(),
          lastUpdated: new Date(),
        };
        
        set((state) => {
          const updatedWidgets = [...state.widgets, newWidget];
          const updatedDashboard = state.currentDashboard ? {
            ...state.currentDashboard,
            widgets: updatedWidgets,
            updatedAt: new Date(),
          } : null;
          
          return {
            ...state,
            widgets: updatedWidgets,
            currentDashboard: updatedDashboard,
            dashboards: state.dashboards.map(d => 
              d.id === state.currentDashboard?.id ? updatedDashboard! : d
            ),
          };
        });
      },

      updateWidget: (id: string, updates: Partial<Widget>) => {
        set((state) => {
          const updatedWidgets = state.widgets.map(w => 
            w.id === id ? { ...w, ...updates, lastUpdated: new Date() } : w
          );
          const updatedDashboard = state.currentDashboard ? {
            ...state.currentDashboard,
            widgets: updatedWidgets,
            updatedAt: new Date(),
          } : null;
          
          return {
            ...state,
            widgets: updatedWidgets,
            currentDashboard: updatedDashboard,
            dashboards: state.dashboards.map(d => 
              d.id === state.currentDashboard?.id ? updatedDashboard! : d
            ),
          };
        });
      },

      deleteWidget: (id: string) => {
        set((state) => {
          const updatedWidgets = state.widgets.filter((w) => w.id !== id);
          const updatedDashboard = state.currentDashboard ? {
            ...state.currentDashboard,
            widgets: updatedWidgets,
            updatedAt: new Date(),
          } : null;
          
          return {
            ...state,
            widgets: updatedWidgets,
            selectedWidget: state.selectedWidget === id ? null : state.selectedWidget,
            currentDashboard: updatedDashboard,
            dashboards: state.dashboards.map(d => 
              d.id === state.currentDashboard?.id ? updatedDashboard! : d
            ),
          };
        });
      },

      duplicateWidget: (id: string) => {
        const state = get();
        const widget = state.widgets.find(w => w.id === id);
        if (widget) {
          const duplicated = {
            ...widget,
            id: crypto.randomUUID(),
            title: `${widget.title} (Copy)`,
            position: { x: widget.position.x + 1, y: widget.position.y + 1 },
          };
          
          set((state) => {
            const updatedWidgets = [...state.widgets, duplicated];
            const updatedDashboard = state.currentDashboard ? {
              ...state.currentDashboard,
              widgets: updatedWidgets,
              updatedAt: new Date(),
            } : null;
            
            return {
              ...state,
              widgets: updatedWidgets,
              currentDashboard: updatedDashboard,
              dashboards: state.dashboards.map(d => 
                d.id === state.currentDashboard?.id ? updatedDashboard! : d
              ),
            };
          });
        }
      },

      moveWidget: (id: string, position: { x: number; y: number }) => {
        set((state) => {
          const updatedWidgets = state.widgets.map(w => 
            w.id === id ? { ...w, position, lastUpdated: new Date() } : w
          );
          const updatedDashboard = state.currentDashboard ? {
            ...state.currentDashboard,
            widgets: updatedWidgets,
            updatedAt: new Date(),
          } : null;
          
          return {
            ...state,
            widgets: updatedWidgets,
            currentDashboard: updatedDashboard,
            dashboards: state.dashboards.map(d => 
              d.id === state.currentDashboard?.id ? updatedDashboard! : d
            ),
          };
        });
      },

      resizeWidget: (id: string, size: { width: number; height: number; minWidth?: number; minHeight?: number; maxWidth?: number; maxHeight?: number }) => {
        set((state) => {
          const updatedWidgets = state.widgets.map(w => 
            w.id === id ? { ...w, size, lastUpdated: new Date() } : w
          );
          const updatedDashboard = state.currentDashboard ? {
            ...state.currentDashboard,
            widgets: updatedWidgets,
            updatedAt: new Date(),
          } : null;
          
          return {
            ...state,
            widgets: updatedWidgets,
            currentDashboard: updatedDashboard,
            dashboards: state.dashboards.map(d => 
              d.id === state.currentDashboard?.id ? updatedDashboard! : d
            ),
          };
        });
      },

      selectWidget: (id: string | null) => {
        set((state) => ({ ...state, selectedWidget: id }));
      },

      setDragging: (isDragging: boolean) => {
        set((state) => ({ ...state, isDragging: isDragging }));
      },

      setResizing: (isResizing: boolean) => {
        set((state) => ({ ...state, isResizing: isResizing }));
      },

      saveToHistory: (action: string) => {
        // Simplified - no history for now
      },

      toggleSidebar: () => {
        set((state) => ({ ...state, sidebarOpen: !state.sidebarOpen }));
      },

      toggleConfigPanel: () => {
        set((state) => ({ ...state, configPanelOpen: !state.configPanelOpen }));
      },

      setConfigPanelOpen: (open: boolean) => {
        set((state) => ({ ...state, configPanelOpen: open }));
      },

      togglePreviewMode: () => {
        set((state) => ({ ...state, previewMode: !state.previewMode }));
      },

      toggleGridLock: () => {
        set((state) => ({ ...state, gridLocked: !state.gridLocked }));
      },

      deleteDashboard: (id: string) => {
        set((state) => {
          const updatedDashboards = state.dashboards.filter(d => d.id !== id);
          const newCurrentDashboard = state.currentDashboard?.id === id 
            ? (updatedDashboards.length > 0 ? updatedDashboards[0] : null)
            : state.currentDashboard;
          
          return {
            ...state,
            dashboards: updatedDashboards,
            currentDashboard: newCurrentDashboard,
            widgets: newCurrentDashboard?.widgets || [],
            selectedWidget: null,
          };
        });
      },

      renameDashboard: (id: string, name: string, description?: string) => {
        set((state) => {
          const updatedDashboards = state.dashboards.map(d => 
            d.id === id ? { ...d, name, description, updatedAt: new Date() } : d
          );
          const updatedCurrentDashboard = state.currentDashboard?.id === id
            ? { ...state.currentDashboard, name, description, updatedAt: new Date() }
            : state.currentDashboard;

          return {
            ...state,
            dashboards: updatedDashboards,
            currentDashboard: updatedCurrentDashboard,
          };
        });
      },

      exportDashboard: (format: 'json' | 'csv') => {
        const state = get();
        if (!state.currentDashboard) return '';
        
        if (format === 'json') {
          return JSON.stringify(state.currentDashboard, null, 2);
        }
        
        // CSV export for widgets data (simplified)
        const csvHeader = 'Widget ID,Type,Title,Position X,Position Y,Width,Height\n';
        const csvRows = state.currentDashboard.widgets.map(w => 
          `${w.id},${w.type},${w.title},${w.position.x},${w.position.y},${w.size.width},${w.size.height}`
        ).join('\n');
        
        return csvHeader + csvRows;
      },

      importDashboard: (dashboardData: string) => {
        try {
          const dashboard: Dashboard = JSON.parse(dashboardData);
          dashboard.id = crypto.randomUUID(); // Generate new ID
          dashboard.createdAt = new Date();
          dashboard.updatedAt = new Date();
          
          // Generate new IDs for all widgets
          dashboard.widgets = dashboard.widgets.map(w => ({
            ...w,
            id: crypto.randomUUID(),
            lastUpdated: new Date(),
          }));

          set((state) => ({
            ...state,
            dashboards: [...state.dashboards, dashboard],
            currentDashboard: dashboard,
            widgets: dashboard.widgets,
            selectedWidget: null,
          }));
        } catch (error) {
          console.error('Failed to import dashboard:', error);
        }
      },

      updateTheme: (theme: Partial<DashboardTheme>) => {
        set((state) => {
          if (!state.currentDashboard) return state;
          
          const updatedDashboard = {
            ...state.currentDashboard,
            theme: { ...state.currentDashboard.theme, ...theme },
            updatedAt: new Date(),
          };
          
          return {
            ...state,
            currentDashboard: updatedDashboard,
            dashboards: state.dashboards.map(d => 
              d.id === state.currentDashboard?.id ? updatedDashboard : d
            ),
          };
        });
      },
    }),
    {
      name: 'finboard-simple-store',
    }
  )
);
