
import { useState, useEffect, useCallback } from 'react';
import type { MachineData, SensorDataPoint } from '../types';
import { MaintenanceStatus } from '../types';

const MAX_DATA_POINTS = 30;

const generateInitialData = (): MachineData => {
  const data: MachineData = { temperature: [], vibration: [], pressure: [] };
  const now = new Date();
  for (let i = MAX_DATA_POINTS - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5000).toLocaleTimeString();
    data.temperature.push({ time, value: 60 + Math.random() * 5 });
    data.vibration.push({ time, value: 1.5 + Math.random() * 0.5 });
    data.pressure.push({ time, value: 100 + Math.random() * 10 });
  }
  return data;
};

export const useSimulatedData = (machineStatus: MaintenanceStatus) => {
  const [data, setData] = useState<MachineData>(generateInitialData());

  const addDataPoint = useCallback((prevData: MachineData) => {
    const newTemperatureValue = machineStatus === MaintenanceStatus.Critical 
      ? 90 + Math.random() * 10 
      : machineStatus === MaintenanceStatus.Warning 
      ? 75 + Math.random() * 10
      : 60 + Math.random() * 5;

    const newVibrationValue = machineStatus === MaintenanceStatus.Critical
      ? 10 + Math.random() * 5
      : machineStatus === MaintenanceStatus.Warning
      ? 5 + Math.random() * 2
      : 1.5 + Math.random() * 0.5;

    const newPressureValue = machineStatus === MaintenanceStatus.Critical
      ? 150 + Math.random() * 20
      : machineStatus === MaintenanceStatus.Warning
      ? 120 + Math.random() * 15
      : 100 + Math.random() * 10;
      
    const newPoint = {
      time: new Date().toLocaleTimeString(),
      temperature: newTemperatureValue,
      vibration: newVibrationValue,
      pressure: newPressureValue,
    };
    
    const updateSensor = (sensorData: SensorDataPoint[], value: number) => {
        const newData = [...sensorData, { time: newPoint.time, value }];
        if(newData.length > MAX_DATA_POINTS) {
            return newData.slice(1);
        }
        return newData;
    };

    return {
        temperature: updateSensor(prevData.temperature, newPoint.temperature),
        vibration: updateSensor(prevData.vibration, newPoint.vibration),
        pressure: updateSensor(prevData.pressure, newPoint.pressure),
    };

  }, [machineStatus]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(addDataPoint);
    }, 3000);

    return () => clearInterval(interval);
  }, [addDataPoint]);

  const resetData = useCallback(() => {
      setData(generateInitialData());
  }, []);

  return { data, resetData };
};
