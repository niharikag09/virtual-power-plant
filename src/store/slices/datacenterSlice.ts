import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Datacenter, EnergyData, Alert } from '../../types/index';

interface DatacenterState {
  datacenters: Datacenter[];
  selectedDatacenter: string | null;
  loading: boolean;
  error: string | null;
  alerts: Alert[];
  lastUpdated: string;
}

const initialState: DatacenterState = {
  datacenters: [
    {
      id: '1',
      name: 'East US 2',
      location: {
        city: 'Virginia',
        region: 'East US',
        coordinates: { lat: 37.4316, lng: -78.6569 },
      },
      status: 'online',
      capacity: {
        total: 100,
        available: 21.7,
      },
      powerConsumption: {
        current: 78.3,
        average24h: 75.2,
        peak24h: 92.1,
      },
      energySources: {
        grid: 35.2,
        solar: 25.8,
        wind: 12.3,
        battery: 5.0,
      },
      batteryStorage: {
        capacity: 25.5,
        currentLevel: 22.2,
        chargeRate: 2.3,
        health: 94,
      },
      carbonFootprint: {
        current: 0.38,
        target: 0.25,
        daily: 1825,
      },
      lastUpdated: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'West US 3',
      location: {
        city: 'Arizona',
        region: 'West US',
        coordinates: { lat: 33.4484, lng: -112.0740 },
      },
      status: 'online',
      capacity: {
        total: 100,
        available: 7.9,
      },
      powerConsumption: {
        current: 92.1,
        average24h: 87.8,
        peak24h: 96.5,
      },
      energySources: {
        grid: 45.1,
        solar: 35.2,
        wind: 8.8,
        battery: 3.0,
      },
      batteryStorage: {
        capacity: 30.2,
        currentLevel: 6.9,
        chargeRate: -1.5,
        health: 92,
      },
      carbonFootprint: {
        current: 0.29,
        target: 0.25,
        daily: 2156,
      },
      lastUpdated: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Central US',
      location: {
        city: 'Iowa',
        region: 'Central US',
        coordinates: { lat: 41.5868, lng: -93.6250 },
      },
      status: 'online',
      capacity: {
        total: 85,
        available: 19.6,
      },
      powerConsumption: {
        current: 65.4,
        average24h: 68.1,
        peak24h: 78.9,
      },
      energySources: {
        grid: 25.4,
        solar: 18.2,
        wind: 18.8,
        battery: 3.0,
      },
      batteryStorage: {
        capacity: 28.8,
        currentLevel: 26.2,
        chargeRate: 1.8,
        health: 96,
      },
      carbonFootprint: {
        current: 0.42,
        target: 0.25,
        daily: 1654,
      },
      lastUpdated: new Date().toISOString(),
    },
    {
      id: '4',
      name: 'North Europe',
      location: {
        city: 'Dublin',
        region: 'Europe',
        coordinates: { lat: 53.3498, lng: -6.2603 },
      },
      status: 'maintenance',
      capacity: {
        total: 75,
        available: 75,
      },
      powerConsumption: {
        current: 0,
        average24h: 42.3,
        peak24h: 58.7,
      },
      energySources: {
        grid: 0,
        solar: 0,
        wind: 0,
        battery: 0,
      },
      batteryStorage: {
        capacity: 22.0,
        currentLevel: 22.0,
        chargeRate: 0,
        health: 98,
      },
      carbonFootprint: {
        current: 0.12,
        target: 0.15,
        daily: 0,
      },
      lastUpdated: new Date().toISOString(),
    },
    {
      id: '5',
      name: 'Southeast Asia',
      location: {
        city: 'Singapore',
        region: 'Asia Pacific',
        coordinates: { lat: 1.3521, lng: 103.8198 },
      },
      status: 'online',
      capacity: {
        total: 90,
        available: 5.8,
      },
      powerConsumption: {
        current: 84.2,
        average24h: 81.7,
        peak24h: 89.3,
      },
      energySources: {
        grid: 52.3,
        solar: 22.1,
        wind: 5.8,
        battery: 4.0,
      },
      batteryStorage: {
        capacity: 26.1,
        currentLevel: 19.8,
        chargeRate: 0.5,
        health: 91,
      },
      carbonFootprint: {
        current: 0.51,
        target: 0.35,
        daily: 2890,
      },
      lastUpdated: new Date().toISOString(),
    },
  ],
  selectedDatacenter: null,
  loading: false,
  error: null,
  alerts: [
    {
      id: '1',
      datacenter: '2',
      type: 'warning',
      message: 'Battery level critically low (23%)',
      timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      acknowledged: false,
    },
    {
      id: '2',
      datacenter: '2',
      type: 'critical',
      message: 'Power consumption exceeding safe limits (92%)',
      timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      acknowledged: false,
    },
    {
      id: '3',
      datacenter: '4',
      type: 'info',
      message: 'Scheduled maintenance window active',
      timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      acknowledged: true,
    },
  ],
  lastUpdated: new Date().toISOString(),
};

const datacenterSlice = createSlice({
  name: 'datacenters',
  initialState,
  reducers: {
    setSelectedDatacenter: (state, action: PayloadAction<string | null>) => {
      state.selectedDatacenter = action.payload;
    },
    updateDatacenterData: (state, action: PayloadAction<Partial<Datacenter> & { id: string }>) => {
      const index = state.datacenters.findIndex((dc: Datacenter) => dc.id === action.payload.id);
      if (index !== -1) {
        state.datacenters[index] = { ...state.datacenters[index], ...action.payload };
        state.lastUpdated = new Date().toISOString();
      }
    },
    addAlert: (state, action: PayloadAction<Omit<Alert, 'id'>>) => {
      const newAlert: Alert = {
        ...action.payload,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
      };
      state.alerts.unshift(newAlert);
    },
    acknowledgeAlert: (state, action: PayloadAction<string>) => {
      const alert = state.alerts.find((a: Alert) => a.id === action.payload);
      if (alert) {
        alert.acknowledged = true;
      }
    },
    dismissAlert: (state, action: PayloadAction<string>) => {
      state.alerts = state.alerts.filter((a: Alert) => a.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    refreshDatacenterData: (state) => {
      // Simulate real-time data updates
      state.datacenters.forEach((datacenter: Datacenter) => {
        if (datacenter.status === 'online') {
          // Add some random fluctuation to simulate real-time data
          const variance = (Math.random() - 0.5) * 2; // -1 to 1
          datacenter.powerConsumption.current = Math.max(0, 
            datacenter.powerConsumption.current + variance
          );
          
          // Update battery levels
          if (datacenter.batteryStorage.chargeRate > 0) {
            datacenter.batteryStorage.currentLevel = Math.min(
              datacenter.batteryStorage.capacity,
              datacenter.batteryStorage.currentLevel + (datacenter.batteryStorage.chargeRate / 60)
            );
          } else if (datacenter.batteryStorage.chargeRate < 0) {
            datacenter.batteryStorage.currentLevel = Math.max(
              0,
              datacenter.batteryStorage.currentLevel + (datacenter.batteryStorage.chargeRate / 60)
            );
          }
        }
      });
      state.lastUpdated = new Date().toISOString();
    },
  },
});

export const {
  setSelectedDatacenter,
  updateDatacenterData,
  addAlert,
  acknowledgeAlert,
  dismissAlert,
  setLoading,
  setError,
  refreshDatacenterData,
} = datacenterSlice.actions;

export default datacenterSlice.reducer;
