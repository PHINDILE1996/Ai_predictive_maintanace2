
import React from 'react';
import { MaintenanceStatus } from '../types';

interface StatusIndicatorProps {
  status: MaintenanceStatus;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status }) => {
  const statusConfig = {
    [MaintenanceStatus.Healthy]: { color: 'bg-green-500', text: 'Healthy' },
    [MaintenanceStatus.Warning]: { color: 'bg-yellow-500', text: 'Warning' },
    [MaintenanceStatus.Critical]: { color: 'bg-red-500', text: 'Critical' },
  };

  const { color, text } = statusConfig[status];

  return (
    <div className="flex items-center space-x-2">
      <div className={`w-3 h-3 rounded-full ${color}`}></div>
      <span className="text-xs font-medium text-gray-200">{text}</span>
    </div>
  );
};

export default StatusIndicator;
