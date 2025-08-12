import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { EnergyData, HistoricalData, RegionalGrid } from '../../types/index';

interface EnergyState {
  currentEnergyData: Record<string, EnergyData>;
  historicalData: HistoricalData[];
  regionalGrids: RegionalGrid[];
  totalConsumption: number;
  totalGeneration: number;
  totalStorage: number;
  renewablePercentage: number;
  carbonIntensity: number;
  gridStability: number;
  peakDemand: number;
  loading: boolean;
  error: string | null;
  lastUpdated: string;
}

const initialState: EnergyState = {
  currentEnergyData: {
    '1': {
      timestamp: new Date().toISOString(),
      consumption: 78.3,
      generation: { solar: 25.8, wind: 12.3, grid: 35.2 },
      batteryLevel: 87,
      carbonIntensity: 0.38,
    },
    '2': {
      timestamp: new Date().toISOString(),
      consumption: 92.1,
      generation: { solar: 35.2, wind: 8.8, grid: 45.1 },
      batteryLevel: 23,
      carbonIntensity: 0.29,
    },
    '3': {
      timestamp: new Date().toISOString(),
      consumption: 65.4,
      generation: { solar: 18.2, wind: 18.8, grid: 25.4 },
      batteryLevel: 91,
      carbonIntensity: 0.42,
    },
    '4': {
      timestamp: new Date().toISOString(),
      consumption: 0,
      generation: { solar: 0, wind: 0, grid: 0 },
      batteryLevel: 100,
      carbonIntensity: 0.12,
    },
    '5': {
      timestamp: new Date().toISOString(),
      consumption: 84.2,
      generation: { solar: 22.1, wind: 5.8, grid: 52.3 },
      batteryLevel: 76,
      carbonIntensity: 0.51,
    },
  },
  historicalData: [],
  regionalGrids: [
    {
      id: 'us-east',
      region: 'US East',
      datacenters: ['1'],
      totalCapacity: 100,
      currentLoad: 78.3,
      renewablePercentage: 72,
      gridStability: 94.2,
      demandResponse: true,
    },
    {
      id: 'us-west',
      region: 'US West',
      datacenters: ['2'],
      totalCapacity: 100,
      currentLoad: 92.1,
      renewablePercentage: 85,
      gridStability: 89.7,
      demandResponse: true,
    },
    {
      id: 'us-central',
      region: 'US Central',
      datacenters: ['3'],
      totalCapacity: 85,
      currentLoad: 65.4,
      renewablePercentage: 78,
      gridStability: 96.1,
      demandResponse: false,
    },
    {
      id: 'europe',
      region: 'Europe',
      datacenters: ['4'],
      totalCapacity: 75,
      currentLoad: 0,
      renewablePercentage: 95,
      gridStability: 100,
      demandResponse: false,
    },
    {
      id: 'asia-pacific',
      region: 'Asia Pacific',
      datacenters: ['5'],
      totalCapacity: 90,
      currentLoad: 84.2,
      renewablePercentage: 68,
      gridStability: 92.3,
      demandResponse: true,
    },
  ],
  totalConsumption: 320.0,
  totalGeneration: 245.7,
  totalStorage: 186.7,
  renewablePercentage: 76.4,
  carbonIntensity: 0.394,
  gridStability: 94.2,
  peakDemand: 365.2,
  loading: false,
  error: null,
  lastUpdated: new Date().toISOString(),
};

const energySlice = createSlice({
  name: 'energy',
  initialState,
  reducers: {
    updateEnergyData: (state, action: PayloadAction<{ datacenterId: string; data: EnergyData }>) => {
      const { datacenterId, data } = action.payload;
      state.currentEnergyData[datacenterId] = data;
      state.lastUpdated = new Date().toISOString();
      
      // Recalculate totals
      const allData = Object.values(state.currentEnergyData);
      state.totalConsumption = allData.reduce((sum, data) => sum + data.consumption, 0);
      state.totalGeneration = allData.reduce((sum, data) => 
        sum + data.generation.solar + data.generation.wind + data.generation.grid, 0
      );
      
      // Calculate renewable percentage
      const totalRenewable = allData.reduce((sum, data) => 
        sum + data.generation.solar + data.generation.wind, 0
      );
      state.renewablePercentage = (totalRenewable / state.totalGeneration) * 100;
      
      // Calculate average carbon intensity
      state.carbonIntensity = allData.reduce((sum, data) => sum + data.carbonIntensity, 0) / allData.length;
    },
    
    addHistoricalData: (state, action: PayloadAction<HistoricalData>) => {
      const existingIndex = state.historicalData.findIndex(
        (h: HistoricalData) => h.datacenter === action.payload.datacenter && h.period === action.payload.period
      );
      
      if (existingIndex !== -1) {
        state.historicalData[existingIndex] = action.payload;
      } else {
        state.historicalData.push(action.payload);
      }
    },
    
    updateRegionalGrid: (state, action: PayloadAction<Partial<RegionalGrid> & { id: string }>) => {
      const index = state.regionalGrids.findIndex((grid: RegionalGrid) => grid.id === action.payload.id);
      if (index !== -1) {
        state.regionalGrids[index] = { ...state.regionalGrids[index], ...action.payload };
      }
    },
    
    setPeakDemand: (state, action: PayloadAction<number>) => {
      state.peakDemand = action.payload;
    },
    
    setGridStability: (state, action: PayloadAction<number>) => {
      state.gridStability = action.payload;
    },
    
    updateTotalStorage: (state, action: PayloadAction<number>) => {
      state.totalStorage = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    simulateRealTimeUpdate: (state) => {
      // Simulate real-time energy data updates
      Object.keys(state.currentEnergyData).forEach(datacenterId => {
        const currentData = state.currentEnergyData[datacenterId];
        
        // Add small random variations to simulate real-time changes
        const consumptionVariance = (Math.random() - 0.5) * 2; // ±1 MW
        const solarVariance = Math.random() * 5; // 0-5 MW (dependent on time of day)
        const windVariance = (Math.random() - 0.5) * 4; // ±2 MW
        
        // Update with realistic constraints
        currentData.consumption = Math.max(0, currentData.consumption + consumptionVariance);
        currentData.generation.solar = Math.max(0, 
          Math.min(50, currentData.generation.solar + solarVariance)
        );
        currentData.generation.wind = Math.max(0, 
          Math.min(30, currentData.generation.wind + windVariance)
        );
        
        // Adjust grid to balance supply/demand
        const renewableGeneration = currentData.generation.solar + currentData.generation.wind;
        currentData.generation.grid = Math.max(0, currentData.consumption - renewableGeneration);
        
        // Update timestamp
        currentData.timestamp = new Date().toISOString();
        
        // Update carbon intensity based on grid usage
        const gridRatio = currentData.generation.grid / currentData.consumption;
        currentData.carbonIntensity = 0.1 + (gridRatio * 0.4); // Range from 0.1 to 0.5
      });
      
      // Recalculate aggregate values
      const allData = Object.values(state.currentEnergyData);
      state.totalConsumption = allData.reduce((sum, data) => sum + data.consumption, 0);
      state.totalGeneration = allData.reduce((sum, data) => 
        sum + data.generation.solar + data.generation.wind + data.generation.grid, 0
      );
      
      const totalRenewable = allData.reduce((sum, data) => 
        sum + data.generation.solar + data.generation.wind, 0
      );
      state.renewablePercentage = state.totalGeneration > 0 ? (totalRenewable / state.totalGeneration) * 100 : 0;
      state.carbonIntensity = allData.reduce((sum, data) => sum + data.carbonIntensity, 0) / allData.length;
      
      // Update grid stability (simulate minor fluctuations)
      state.gridStability = Math.min(100, Math.max(85, state.gridStability + (Math.random() - 0.5) * 2));
      
      state.lastUpdated = new Date().toISOString();
    },
  },
});

export const {
  updateEnergyData,
  addHistoricalData,
  updateRegionalGrid,
  setPeakDemand,
  setGridStability,
  updateTotalStorage,
  setLoading,
  setError,
  simulateRealTimeUpdate,
} = energySlice.actions;

export default energySlice.reducer;
