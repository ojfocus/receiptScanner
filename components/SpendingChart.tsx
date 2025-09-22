import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SpendingChartProps {
  data: {name: string, value: number}[];
  onCategoryClick: (categoryName: string) => void;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF5733', '#C70039', '#900C3F'];

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded-lg shadow-sm">
          <p className="font-semibold text-gray-700">{`${payload[0].name}`}</p>
          <p className="text-sm text-green-600">{`Total: £${payload[0].value.toFixed(2)}`}</p>
        </div>
      );
    }
  
    return null;
};

export const SpendingChart: React.FC<SpendingChartProps> = ({ data, onCategoryClick }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md border border-gray-200 h-full">
      <h3 className="text-xl font-semibold mb-4 text-gray-600 text-center">Spending by Category</h3>
      <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
              onClick={(data) => onCategoryClick(data.name)}
              style={{ cursor: 'pointer' }}
            >
              {data.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              iconType="circle"
              formatter={(value) => <span className="text-gray-600">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
