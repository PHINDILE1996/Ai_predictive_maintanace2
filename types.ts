
export enum MaintenanceStatus {
  Healthy = 'Healthy',
  Warning = 'Warning',
  Critical = 'Critical',
}

export interface SensorDataPoint {
  time: string;
  value: number;
}

export interface Machine {
  id: string;
  name: string;
  status: MaintenanceStatus;
  type: string;
  location: string;
}

export interface MachineData {
  temperature: SensorDataPoint[];
  vibration: SensorDataPoint[];
  pressure: SensorDataPoint[];
}

export interface AIPrediction {
  analysis: string;
  potentialCauses: string[];
  recommendedActions: string[];
}
