
import React from 'react';
import type { Machine } from '../types';
import StatusIndicator from './StatusIndicator';

interface MachineSelectorProps {
  machines: Machine[];
  selectedMachineId: string;
  onSelectMachine: (machine: Machine) => void;
}

const MachineSelector: React.FC<MachineSelectorProps> = ({ machines, selectedMachineId, onSelectMachine }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-full">
      <h2 className="text-xl font-semibold mb-4 text-white border-b border-gray-700 pb-2">Factory Machines</h2>
      <ul className="space-y-2">
        {machines.map((machine) => (
          <li key={machine.id}>
            <button
              onClick={() => onSelectMachine(machine)}
              className={`w-full text-left p-3 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                selectedMachineId === machine.id
                  ? 'bg-cyan-600 shadow-md'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                    <p className="font-bold text-white">{machine.name}</p>
                    <p className="text-xs text-gray-400">{machine.type}</p>
                </div>
                <StatusIndicator status={machine.status} />
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MachineSelector;
