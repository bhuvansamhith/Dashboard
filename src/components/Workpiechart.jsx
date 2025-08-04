import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import './Workpiechart.css';

const chartData = [
  { name: 'Available', value: 20 },
  { name: 'On leave', value: 10 },
  { name: 'On work', value: 70 },
];

const COLORS = ['#4B94FF', '#A6C8FF', '#002B99'];

const renderLabel = ({
  cx, cy, midAngle, outerRadius, percent, index
}) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius * 0.6;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <>
      <text
        x={x}
        y={y - 10}
        fill="#fff"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="15"
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
      <text
        x={x}
        y={y + 10}
        fill="#fff"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="12"
        fontWeight="bold"
      >
        {chartData[index].name}
      </text>
    </>
  );
};

const Workpiechart = () => {
  return (
    <div className="chart-card-container">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            outerRadius="80%"
            dataKey="value"
            label={renderLabel}
            labelLine={false}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Workpiechart;
