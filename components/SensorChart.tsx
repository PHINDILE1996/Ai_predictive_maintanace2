
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { SensorDataPoint } from '../types';

interface SensorChartProps {
  title: string;
  data: SensorDataPoint[];
  dataKey: string;
  strokeColor: string;
}

const SensorChart: React.FC<SensorChartProps> = ({ title, data, dataKey, strokeColor }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-64 sm:h-72">
      <h3 className="text-md font-semibold mb-4 text-gray-300">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
          <XAxis dataKey="time" stroke="#a0aec0" fontSize={10} tick={{ fill: '#a0aec0' }} />
          <YAxis stroke="#a0aec0" fontSize={10} tick={{ fill: '#a0aec0' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#2d3748',
              border: '1px solid #4a5568',
              color: '#e2e8f0',
            }}
            labelStyle={{ color: '#a0aec0' }}
          />
          <Legend wrapperStyle={{fontSize: "12px", bottom: 0}}/>
          <Line 
            type="monotone" 
            dataKey={dataKey} 
            stroke={strokeColor} 
            strokeWidth={2} 
            dot={false}
            name={title.split(' ')[0]}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SensorChart;
