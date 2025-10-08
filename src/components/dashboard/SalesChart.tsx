import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';

export const SalesChart = ({ data, type }: { data: any[], type: 'week' | 'month' | 'year' }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">
        {type === 'week' ? 'Weekly Sales' : type === 'month' ? 'Monthly Sales' : 'Yearly Sales'}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={type === 'week' ? 'week' : type === 'month' ? 'month' : 'year'} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="total" fill={type=='week'?'red':type=='month'?'green':"yellow"} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
