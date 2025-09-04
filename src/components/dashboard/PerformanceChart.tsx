'use client';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from 'recharts';

interface PerformanceChartProps {
  data: Array<{
    date: string;
    percentage: number;
    subject?: string;
  }>;
  type?: 'line' | 'bar';
  height?: number;
}

export const PerformanceChart = ({ data, type = 'line', height = 300 }: PerformanceChartProps) => {
  const Chart = type === 'line' ? LineChart : BarChart;
  
  return (
    <ResponsiveContainer width="100%" height={height}>
      <Chart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="date" 
          tick={{ fontSize: 12 }}
        />
        <YAxis 
          tick={{ fontSize: 12 }}
          domain={[0, 100]}
        />
        <Tooltip 
          formatter={(value: number) => [`${value}%`, 'Performance']}
          labelStyle={{ color: '#000' }}
        />
        <Legend />
        {type === 'line' ? (
          <Line 
            type="monotone" 
            dataKey="percentage" 
            stroke="#3b82f6" 
            strokeWidth={2}
            dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
          />
        ) : (
          <Bar 
            dataKey="percentage" 
            fill="#3b82f6" 
            radius={[4, 4, 0, 0]}
          />
        )}
      </Chart>
    </ResponsiveContainer>
  );
};

interface SubjectPerformanceChartProps {
  data: Array<{
    subject: string;
    percentage: number;
    grade: string;
  }>;
}

export const SubjectPerformanceChart = ({ data }: SubjectPerformanceChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="subject" 
          tick={{ fontSize: 12 }}
          angle={-45}
          textAnchor="end"
          height={70}
        />
        <YAxis 
          tick={{ fontSize: 12 }}
          domain={[0, 100]}
        />
        <Tooltip 
          formatter={(value: number, name: string, props: any) => [
            `${value}% (Grade: ${props.payload.grade})`,
            'Performance'
          ]}
        />
        <Bar 
          dataKey="percentage" 
          fill="#10b981" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};