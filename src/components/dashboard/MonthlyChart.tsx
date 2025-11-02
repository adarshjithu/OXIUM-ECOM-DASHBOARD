import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface SalesChartProps {
  data: { month: string; total: number }[];
  type: 'week' | 'month' | 'year';
}

export const MonthlyChart: React.FC<SalesChartProps> = ({ data, type }) => {
  // Fill missing months with 0
  let chartData = data;
  if (type === 'month') {
    const monthMap = MONTHS.reduce((acc, month) => {
      acc[month] = 0;
      return acc;
    }, {} as Record<string, number>);

    data.forEach(item => {
      if (monthMap[item.month] !== undefined) {
        monthMap[item.month] = item.total;
      }
    });

    chartData = MONTHS.map(month => ({ month, total: monthMap[month] }));
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 w-full">
     
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={type === 'week' ? 'week' : type === 'month' ? 'month' : 'year'} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="total" fill={type === 'week' ? 'red' : type === 'month' ? 'green' : '#0D2C8D'} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};