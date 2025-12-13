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
    <div className="bg-white rounded-2xl border-2 border-black p-6 space-y-4 brutal-shadow">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-black">Transactions</h3>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-black bg-white text-black text-sm font-bold brutal-shadow brutal-hover transition-all"
        >
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {showFilters && (
        <div className="p-4 rounded-xl bg-[#fde047] border-2 border-black space-y-3 brutal-shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-black">Filter Options</span>
            <button
              onClick={clearFilters}
              className="text-xs text-black hover:text-zinc-700 flex items-center gap-1 transition-colors font-bold"
            >
              <X className="w-3 h-3" />
              Clear
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-black mb-2">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white border-2 border-black text-black text-sm focus:outline-none focus:border-[#86efac] transition-all font-medium"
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
              <label className="block text-xs font-bold text-black mb-2">Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as 'INFLOW' | 'OUTFLOW' | '')}
                className="w-full px-3 py-2 rounded-lg bg-white border-2 border-black text-black text-sm focus:outline-none focus:border-[#86efac] transition-all font-medium"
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
        <table className="w-full border-2 border-black">
          <thead>
            <tr className="bg-black text-white">
              <th
                className="text-left py-4 px-4 text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-zinc-800 transition-colors"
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
              <th className="text-left py-4 px-4 text-xs font-bold uppercase tracking-wider">Description</th>
              <th className="text-left py-4 px-4 text-xs font-bold uppercase tracking-wider">Category</th>
              <th
                className="text-right py-4 px-4 text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-zinc-800 transition-colors"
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
                <td colSpan={4} className="text-center py-8 text-zinc-500 text-sm font-medium">
                  No transactions found
                </td>
              </tr>
            ) : (
              filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b-2 border-black hover:bg-zinc-50 transition-all duration-200"
                >
                  <td className="py-3 px-4 text-sm font-medium text-black">
                    {format(new Date(transaction.date), 'MMM dd, yyyy')}
                  </td>
                  <td className="py-3 px-4 text-sm font-bold text-black">{transaction.description}</td>
                  <td className="py-3 px-4">
                    {transaction.category ? (
                      <span
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-bold border border-black"
                        style={{
                          backgroundColor: `${transaction.category.color}20`,
                          color: transaction.category.color,
                        }}
                      >
                        {transaction.category.name}
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-zinc-500">Uncategorized</span>
                    )}
                  </td>
                  <td
                    className={`py-3 px-4 text-sm text-right font-bold ${
                      transaction.type === 'INFLOW' ? 'text-green-700' : 'text-red-700'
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

      <div className="text-xs font-bold text-zinc-600 text-center">
        Showing {filteredTransactions.length} of {transactions.length} transactions
      </div>
    </div>
  );
}
