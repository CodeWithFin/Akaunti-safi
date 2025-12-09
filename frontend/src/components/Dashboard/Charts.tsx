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
      <div className="glass-panel rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Spending Breakdown</h3>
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
                <div key={index} className="flex items-center gap-2 text-xs">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="text-zinc-400">{item.name}</span>
                  <span className="text-white font-medium ml-auto">{formatCurrency(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-[300px] text-zinc-500">
            No spending data available
          </div>
        )}
      </div>

      {/* Historical Trend Line Chart */}
      <div className="glass-panel rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Monthly Trend (12 Months)</h3>
        {trendData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="month" stroke="#71717a" style={{ fontSize: '12px' }} />
              <YAxis stroke="#71717a" style={{ fontSize: '12px' }} tickFormatter={formatCurrency} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend />
              <Line
                type="monotone"
                dataKey="income"
                stroke="#10b981"
                strokeWidth={2}
                name="Income"
                dot={{ fill: '#10b981', r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="spending"
                stroke="#f43f5e"
                strokeWidth={2}
                name="Spending"
                dot={{ fill: '#f43f5e', r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="net"
                stroke="#38bdf8"
                strokeWidth={2}
                name="Net Flow"
                dot={{ fill: '#38bdf8', r: 3 }}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[300px] text-zinc-500">
            No trend data available
          </div>
        )}
      </div>
    </>
  );
}

