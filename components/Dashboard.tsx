
import React, { useState, useEffect, useCallback } from 'react';
import MachineSelector from './MachineSelector';
import SensorChart from './SensorChart';
import AIPredictionPanel from './AIPredictionPanel';
import { useSimulatedData } from '../hooks/useSimulatedData';
import { getMaintenancePrediction } from '../services/geminiService';
import type { Machine, AIPrediction } from '../types';
import { MaintenanceStatus } from '../types';

const MACHINES: Machine[] = [
  { id: 'cnc-001', name: 'CNC Mill 001', status: MaintenanceStatus.Healthy, type: 'Milling Machine', location: 'Floor A, Bay 1' },
  { id: 'lathe-002', name: 'Lathe 002', status: MaintenanceStatus.Warning, type: 'Turning Lathe', location: 'Floor A, Bay 3' },
  { id: 'press-003', name: 'Stamping Press 003', status: MaintenanceStatus.Critical, type: 'Hydraulic Press', location: 'Floor B, Bay 2' },
  { id: 'robot-004', name: 'Welding Robot 004', status: MaintenanceStatus.Healthy, type: 'Articulated Robot Arm', location: 'Floor C, Assembly Line' },
];

const Dashboard: React.FC = () => {
  const [selectedMachine, setSelectedMachine] = useState<Machine>(MACHINES[0]);
  const { data, resetData } = useSimulatedData(selectedMachine.status);
  const [prediction, setPrediction] = useState<AIPrediction | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectMachine = (machine: Machine) => {
    setSelectedMachine(machine);
    setPrediction(null);
    setError(null);
    resetData();
  };

  const fetchPrediction = useCallback(async () => {
    if (selectedMachine.status === MaintenanceStatus.Healthy) {
        setPrediction(null);
        setError(null);
        return;
    }
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await getMaintenancePrediction(selectedMachine, data);
      setPrediction(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setPrediction(null);
    } finally {
      setIsLoading(false);
    }
  }, [selectedMachine, data]);
  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    // Automatically fetch prediction for non-healthy machines on first load or selection
    if (selectedMachine.status !== MaintenanceStatus.Healthy) {
      fetchPrediction();
    }
  }, [selectedMachine.id]); // Rerun only when machine changes

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-3">
        <MachineSelector
          machines={MACHINES}
          selectedMachineId={selectedMachine.id}
          onSelectMachine={handleSelectMachine}
        />
      </div>

      <div className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-3 bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-2 text-white">Sensor Data for <span className="text-cyan-400">{selectedMachine.name}</span></h2>
        </div>
        <SensorChart title="Temperature (°C)" data={data.temperature} dataKey="value" strokeColor="#f87171" />
        <SensorChart title="Vibration (mm/s)" data={data.vibration} dataKey="value" strokeColor="#facc15" />
        <SensorChart title="Pressure (PSI)" data={data.pressure} dataKey="value" strokeColor="#38bdf8" />
        
        <div className="xl:col-span-3">
            <AIPredictionPanel
                prediction={prediction}
                isLoading={isLoading}
                error={error}
                onAnalyze={fetchPrediction}
                machineStatus={selectedMachine.status}
            />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
