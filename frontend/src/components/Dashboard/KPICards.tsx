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
      <div className="bg-[#86efac] rounded-2xl border-2 border-black p-6 space-y-3 brutal-shadow hover:-translate-y-1 transition-transform">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 bg-white rounded-lg border-2 border-black flex items-center justify-center">
            <TrendingUp className="w-6 h-6 stroke-[1.5] text-black" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-black/70">Total Income</span>
        </div>
        <div className="text-3xl font-bold text-black">{formatCurrency(summary.totalIncome)}</div>
        <div className="text-xs font-bold text-black/70">{summary.transactionCount} transactions</div>
      </div>

      {/* Total Spending */}
      <div className="bg-[#ff9ebb] rounded-2xl border-2 border-black p-6 space-y-3 brutal-shadow hover:-translate-y-1 transition-transform">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 bg-white rounded-lg border-2 border-black flex items-center justify-center">
            <TrendingDown className="w-6 h-6 stroke-[1.5] text-black" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-black/70">Total Spending</span>
        </div>
        <div className="text-3xl font-bold text-black">{formatCurrency(summary.totalSpending)}</div>
        <div className="text-xs font-bold text-black/70">{summary.transactionCount} transactions</div>
      </div>

      {/* Net Flow */}
      <div className="bg-[#bfdbfe] rounded-2xl border-2 border-black p-6 space-y-3 brutal-shadow hover:-translate-y-1 transition-transform">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 bg-white rounded-lg border-2 border-black flex items-center justify-center">
            <DollarSign className="w-6 h-6 stroke-[1.5] text-black" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-black/70">Net Flow</span>
        </div>
        <div
          className={`text-3xl font-bold ${
            summary.netFlow >= 0 ? 'text-green-700' : 'text-red-700'
          }`}
        >
          {formatCurrency(summary.netFlow)}
        </div>
        <div className="text-xs font-bold text-black/70">
          {summary.netFlow >= 0 ? 'Positive' : 'Negative'} balance
        </div>
      </div>
    </div>
  );
}
