import { useState, useMemo } from 'react';
import { Transaction } from '../../types';
import api from '../../utils/api';
import { format } from 'date-fns';
import { ChevronDown, ChevronUp, Filter, X } from 'lucide-react';

interface TransactionTableProps {
  transactions: Transaction[];
  onUpdate: () => void;
}

export default function TransactionTable({ transactions, onUpdate }: TransactionTableProps) {
  const [filterCategory, setFilterCategory] = useState<string>('');
  const [filterType, setFilterType] = useState<'INFLOW' | 'OUTFLOW' | ''>('');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);

  const categories = useMemo(() => {
    const unique = new Set(transactions.map((t) => t.category?.name || 'Uncategorized'));
    return Array.from(unique);
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];

    if (filterCategory) {
      filtered = filtered.filter(
        (t) => (t.category?.name || 'Uncategorized') === filterCategory
      );
    }

    if (filterType) {
      filtered = filtered.filter((t) => t.type === filterType);
    }

    filtered.sort((a, b) => {
      let aVal: any, bVal: any;
      if (sortBy === 'date') {
        aVal = new Date(a.date).getTime();
        bVal = new Date(b.date).getTime();
      } else {
        aVal = a.amount;
        bVal = b.amount;
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return filtered;
  }, [transactions, filterCategory, filterType, sortBy, sortOrder]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const handleSort = (field: 'date' | 'amount') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const clearFilters = () => {
    setFilterCategory('');
    setFilterType('');
  };

  return (
    <div className="glass-panel rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Transactions</h3>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800 text-xs font-semibold text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-300"
        >
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {showFilters && (
        <div className="p-4 rounded-lg glass-panel border border-zinc-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-rose-500 uppercase tracking-wider">Filter Options</span>
            <button
              onClick={clearFilters}
              className="text-xs text-rose-500 hover:text-rose-400 flex items-center gap-1 transition-colors"
            >
              <X className="w-3 h-3" />
              Clear
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-zinc-400 mb-2 font-medium">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-900/50 border border-zinc-800 text-white text-sm focus:outline-none focus:border-rose-500/50 transition-colors"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-2 font-medium">Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as 'INFLOW' | 'OUTFLOW' | '')}
                className="w-full px-3 py-2 rounded-lg bg-zinc-900/50 border border-zinc-800 text-white text-sm focus:outline-none focus:border-rose-500/50 transition-colors"
              >
                <option value="">All Types</option>
                <option value="INFLOW">Income</option>
                <option value="OUTFLOW">Expense</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800/50">
              <th
                className="text-left py-4 px-4 text-xs text-zinc-400 font-mono uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center gap-2">
                  Date
                  {sortBy === 'date' &&
                    (sortOrder === 'asc' ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    ))}
                </div>
              </th>
              <th className="text-left py-4 px-4 text-xs text-zinc-400 font-mono uppercase tracking-wider">
                Description
              </th>
              <th className="text-left py-4 px-4 text-xs text-zinc-400 font-mono uppercase tracking-wider">Category</th>
              <th
                className="text-right py-4 px-4 text-xs text-zinc-400 font-mono uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                onClick={() => handleSort('amount')}
              >
                <div className="flex items-center justify-end gap-2">
                  Amount
                  {sortBy === 'amount' &&
                    (sortOrder === 'asc' ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    ))}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-8 text-zinc-500 text-sm">
                  No transactions found
                </td>
              </tr>
            ) : (
              filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-zinc-800/30 hover:bg-zinc-900/30 transition-all duration-200"
                >
                  <td className="py-3 px-4 text-sm text-zinc-300">
                    {format(new Date(transaction.date), 'MMM dd, yyyy')}
                  </td>
                  <td className="py-3 px-4 text-sm text-white">{transaction.description}</td>
                  <td className="py-3 px-4">
                    {transaction.category ? (
                      <span
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs"
                        style={{
                          backgroundColor: `${transaction.category.color}20`,
                          color: transaction.category.color,
                        }}
                      >
                        {transaction.category.name}
                      </span>
                    ) : (
                      <span className="text-xs text-zinc-500">Uncategorized</span>
                    )}
                  </td>
                  <td
                    className={`py-3 px-4 text-sm text-right font-medium ${
                      transaction.type === 'INFLOW' ? 'text-emerald-500' : 'text-rose-500'
                    }`}
                  >
                    {transaction.type === 'INFLOW' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-zinc-500 text-center">
        Showing {filteredTransactions.length} of {transactions.length} transactions
      </div>
    </div>
  );
}

