import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  sidebarCollapsed: boolean;
  selectedView: 'dashboard' | 'analytics' | 'datacenter' | 'settings';
  selectedDatacenterId: string | null;
  theme: 'light' | 'dark';
  notifications: boolean;
  refreshInterval: number; // seconds
  showAlerts: boolean;
  alertsCount: number;
  loading: {
    dashboard: boolean;
    datacenters: boolean;
    analytics: boolean;
  };
  error: string | null;
}

const initialState: UIState = {
  sidebarCollapsed: false,
  selectedView: 'dashboard',
  selectedDatacenterId: null,
  theme: 'light',
  notifications: true,
  refreshInterval: 30,
  showAlerts: false,
  alertsCount: 0,
  loading: {
    dashboard: false,
    datacenters: false,
    analytics: false,
  },
  error: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
    
    setSelectedView: (state, action: PayloadAction<UIState['selectedView']>) => {
      state.selectedView = action.payload;
    },
    
    setSelectedDatacenterId: (state, action: PayloadAction<string | null>) => {
      state.selectedDatacenterId = action.payload;
    },
    
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    
    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
    },
    
    setNotifications: (state, action: PayloadAction<boolean>) => {
      state.notifications = action.payload;
    },
    
    setRefreshInterval: (state, action: PayloadAction<number>) => {
      state.refreshInterval = action.payload;
    },
    
    showAlerts: (state) => {
      state.showAlerts = true;
    },
    
    hideAlerts: (state) => {
      state.showAlerts = false;
    },
    
    setAlertsCount: (state, action: PayloadAction<number>) => {
      state.alertsCount = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<{ component: keyof UIState['loading']; loading: boolean }>) => {
      const { component, loading } = action.payload;
      state.loading[component] = loading;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    clearError: (state) => {
      state.error = null;
    },
    
    resetUI: () => initialState,
  },
});

export const {
  toggleSidebar,
  setSidebarCollapsed,
  setSelectedView,
  setSelectedDatacenterId,
  setTheme,
  toggleNotifications,
  setNotifications,
  setRefreshInterval,
  showAlerts,
  hideAlerts,
  setAlertsCount,
  setLoading,
  setError,
  clearError,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
