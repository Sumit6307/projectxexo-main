import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SimpleApiState {
  connections: any[];
  loading: boolean;
  
  addConnection: (connection: any) => string;
  fetchData: (connectionId: string, widgetId?: string) => Promise<any>;
}

export const useApiStore = create<SimpleApiState>()(
  persist(
    (set, get) => ({
      connections: [],
      loading: false,

      addConnection: (connection: any) => {
        const id = crypto.randomUUID();
        const newConnection = { ...connection, id };
        
        set((state) => ({
          ...state,
          connections: [...state.connections, newConnection],
        }));
        
        return id;
      },

      fetchData: async (connectionId: string, widgetId?: string) => {
        // Always return mock data for demo
        return Promise.resolve({ data: null });
      },
    }),
    {
      name: 'finboard-simple-api-store',
    }
  )
);
