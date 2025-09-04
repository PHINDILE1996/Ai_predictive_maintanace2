
import React from 'react';
import type { AIPrediction } from '../types';
import { MaintenanceStatus } from '../types';
import Loader from './Loader';

interface AIPredictionPanelProps {
  prediction: AIPrediction | null;
  isLoading: boolean;
  error: string | null;
  onAnalyze: () => void;
  machineStatus: MaintenanceStatus;
}

const AIPredictionPanel: React.FC<AIPredictionPanelProps> = ({ prediction, isLoading, error, onAnalyze, machineStatus }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <Loader />
          <p className="mt-4 text-cyan-300 animate-pulse">AI is analyzing sensor data...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center text-red-400">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="font-semibold">Analysis Failed</p>
          <p className="text-sm">{error}</p>
          <button
            onClick={onAnalyze}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
          >
            Retry Analysis
          </button>
        </div>
      );
    }
    
    if (!prediction && machineStatus === MaintenanceStatus.Healthy) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center text-green-400">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-semibold">Machine is Healthy</p>
                <p className="text-sm">No anomalies detected. AI analysis not required.</p>
            </div>
        );
    }

    if (!prediction && (machineStatus === MaintenanceStatus.Warning || machineStatus === MaintenanceStatus.Critical)) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <p className="font-semibold mb-4">Click below to get AI-powered maintenance insights.</p>
                <button
                    onClick={onAnalyze}
                    className="px-6 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-700 transition-transform transform hover:scale-105"
                >
                    Run AI Analysis
                </button>
            </div>
        );
    }

    if (prediction) {
      return (
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-bold text-cyan-400 mb-1">AI Analysis</h4>
            <p className="text-gray-300">{prediction.analysis}</p>
          </div>
          <div>
            <h4 className="font-bold text-yellow-400 mb-1">Potential Causes</h4>
            <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
              {prediction.potentialCauses.map((cause, index) => <li key={index}>{cause}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-red-400 mb-1">Recommended Actions</h4>
            <ul className="list-decimal list-inside space-y-1 pl-2 text-gray-300">
              {prediction.recommendedActions.map((action, index) => <li key={index}>{action}</li>)}
            </ul>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg min-h-[20rem]">
      <h3 className="text-lg font-semibold mb-4 text-white border-b border-gray-700 pb-2">AI Predictive Analysis</h3>
      <div className="p-2 min-h-[15rem] flex items-center justify-center">
          {renderContent()}
      </div>
    </div>
  );
};

export default AIPredictionPanel;
