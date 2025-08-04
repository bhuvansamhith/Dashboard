import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import './Piechart.css';

const data = [
  { name: 'Office Expenses', value: 35 },
  { name: 'Personal Expenses', value: 30 },
  { name: 'Software & Technology', value: 20 },
  { name: 'Others', value: 15 },
];

const COLORS = ['#0540F2', '#4A75FF', '#9BB7FF', '#D1DDFF'];
const renderCustomizedLabel = ({
  cx, cy, midAngle, innerRadius, outerRadius, percent, index
}) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  const topY = y - 10;
  const bottomY = y + 10;

  const color = COLORS[index % COLORS.length];
  const isLight = parseInt(color.replace('#', ''), 20) > 0xffffff / 2;

  return (
    <>

    <text
      x={x}
      y={topY}
      fill={isLight ? "#032691" : "#fff"}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize="15"
      fontWeight="bolder"
    >
        {`${(percent * 100).toFixed(0)}%`}
    </text>
    <text
      x={x}
      y={bottomY}
      fill={isLight ? "#032691" : "#fff"}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize="12"
      fontWeight="bolder"
    >
      {`${data[index].name} `}
    </text>
    
    </>
  );
};

const ExpensePieChart = () => {
  return (
    <div className="expense-card">
      <h2>Expense Statistics</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius='100%'
            fill="#8884d8"
            dataKey="value"
            label={renderCustomizedLabel}
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpensePieChart;
