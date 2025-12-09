import { Summary } from '../../types';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface KPICardsProps {
  summary: Summary;
}

export default function KPICards({ summary }: KPICardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Total Income */}
      <div className="glass-panel rounded-xl p-6 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
            </div>
            <span className="text-xs text-zinc-400 uppercase tracking-wider">Total Income</span>
          </div>
        </div>
        <div className="text-3xl font-semibold text-white">{formatCurrency(summary.totalIncome)}</div>
        <div className="text-xs text-zinc-500">{summary.transactionCount} transactions</div>
      </div>

      {/* Total Spending */}
      <div className="glass-panel rounded-xl p-6 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-rose-500" />
            </div>
            <span className="text-xs text-zinc-400 uppercase tracking-wider">Total Spending</span>
          </div>
        </div>
        <div className="text-3xl font-semibold text-white">{formatCurrency(summary.totalSpending)}</div>
        <div className="text-xs text-zinc-500">{summary.transactionCount} transactions</div>
      </div>

      {/* Net Flow */}
      <div className="glass-panel rounded-xl p-6 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-500" />
            </div>
            <span className="text-xs text-zinc-400 uppercase tracking-wider">Net Flow</span>
          </div>
        </div>
        <div
          className={`text-3xl font-semibold ${
            summary.netFlow >= 0 ? 'text-emerald-500' : 'text-rose-500'
          }`}
        >
          {formatCurrency(summary.netFlow)}
        </div>
        <div className="text-xs text-zinc-500">
          {summary.netFlow >= 0 ? 'Positive' : 'Negative'} balance
        </div>
      </div>
    </div>
  );
}

