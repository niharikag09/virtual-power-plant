// Core data types for the virtual power plant

export interface Datacenter {
  id: string;
  name: string;
  location: {
    city: string;
    region: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  status: 'online' | 'offline' | 'maintenance' | 'emergency';
  capacity: {
    total: number; // MW
    available: number; // MW
  };
  powerConsumption: {
    current: number; // MW
    average24h: number; // MW
    peak24h: number; // MW
  };
  energySources: {
    grid: number; // MW
    solar: number; // MW
    wind: number; // MW
    battery: number; // MW
  };
  batteryStorage: {
    capacity: number; // MWh
    currentLevel: number; // MWh
    chargeRate: number; // MW
    health: number; // percentage
  };
  carbonFootprint: {
    current: number; // kg CO2/MWh
    target: number; // kg CO2/MWh
    daily: number; // kg CO2
  };
  lastUpdated: string;
}

export interface EnergyData {
  timestamp: string;
  consumption: number;
  generation: {
    solar: number;
    wind: number;
    grid: number;
  };
  batteryLevel: number;
  carbonIntensity: number;
}

export interface RegionalGrid {
  id: string;
  region: string;
  datacenters: string[]; // datacenter IDs
  totalCapacity: number;
  currentLoad: number;
  renewablePercentage: number;
  gridStability: number; // percentage
  demandResponse: boolean;
}

export interface PowerFlowData {
  from: string;
  to: string;
  amount: number; // MW
  type: 'generation' | 'consumption' | 'storage' | 'grid';
}

export interface Alert {
  id: string;
  datacenter: string;
  type: 'warning' | 'critical' | 'info';
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface HistoricalData {
  datacenter: string;
  data: EnergyData[];
  period: 'hour' | 'day' | 'week' | 'month';
}
