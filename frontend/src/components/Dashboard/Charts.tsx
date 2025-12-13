import { Breakdown, Trend } from '../../types';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface ChartsProps {
  breakdown: Breakdown;
  trend: Trend | null;
}

export default function Charts({ breakdown, trend }: ChartsProps) {
  const COLORS = breakdown.breakdown.map((item) => item.color || '#6b7280');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Format trend data for chart
  const trendData = trend?.trend.map((item) => ({
    month: new Date(item.month + '-01').toLocaleDateString('en-US', { month: 'short' }),
    income: item.income,
    spending: item.spending,
    net: item.net,
  })) || [];

  return (
    <>
      {/* Spending Breakdown Pie Chart */}
      <div className="bg-white rounded-2xl border-2 border-black p-6 brutal-shadow">
        <h3 className="text-xl font-bold text-black mb-4">Spending Breakdown</h3>
        {breakdown.breakdown.length > 0 ? (
          <div className="space-y-4">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={breakdown.breakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {breakdown.breakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2">
              {breakdown.breakdown.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm font-bold">
                  <div
                    className="w-4 h-4 rounded border border-black"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="text-zinc-700">{item.name}</span>
                  <span className="text-black ml-auto">{formatCurrency(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-[300px] text-zinc-500 font-medium">
            No spending data available
          </div>
        )}
      </div>

      {/* Historical Trend Line Chart */}
      <div className="bg-white rounded-2xl border-2 border-black p-6 brutal-shadow">
        <h3 className="text-xl font-bold text-black mb-4">Monthly Trend (12 Months)</h3>
        {trendData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d4d4d8" />
              <XAxis dataKey="month" stroke="#18181b" style={{ fontSize: '12px', fontWeight: 'bold' }} />
              <YAxis stroke="#18181b" style={{ fontSize: '12px', fontWeight: 'bold' }} tickFormatter={formatCurrency} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend />
              <Line
                type="monotone"
                dataKey="income"
                stroke="#10b981"
                strokeWidth={3}
                name="Income"
                dot={{ fill: '#10b981', r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="spending"
                stroke="#f43f5e"
                strokeWidth={3}
                name="Spending"
                dot={{ fill: '#f43f5e', r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="net"
                stroke="#3b82f6"
                strokeWidth={3}
                name="Net Flow"
                dot={{ fill: '#3b82f6', r: 4 }}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[300px] text-zinc-500 font-medium">
            No trend data available
          </div>
        )}
      </div>
    </>
  );
}
