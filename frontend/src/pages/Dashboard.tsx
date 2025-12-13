import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Summary, Breakdown, Trend, Transaction } from '../types';
import KPICards from '../components/Dashboard/KPICards';
import Charts from '../components/Dashboard/Charts';
import ImportComponent from '../components/Dashboard/ImportComponent';
import TransactionTable from '../components/Dashboard/TransactionTable';
import { LogOut, Wallet } from 'lucide-react';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [breakdown, setBreakdown] = useState<Breakdown | null>(null);
  const [trend, setTrend] = useState<Trend | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'week' | 'month' | 'quarter' | 'year'>('month');

  useEffect(() => {
    fetchData();
  }, [period]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [summaryRes, breakdownRes, trendRes, transactionsRes] = await Promise.all([
        api.get(`/data/summary?period=${period}`),
        api.get(`/data/breakdown?period=${period}&type=OUTFLOW`),
        api.get('/data/trend?months=12'),
        api.get('/transactions?limit=100&sort=date&order=desc'),
      ]);

      setSummary(summaryRes.data);
      setBreakdown(breakdownRes.data);
      setTrend(trendRes.data);
      setTransactions(transactionsRes.data.transactions);
    } catch (error: any) {
      console.error('Failed to fetch data:', error);
      // If it's a 401, the API interceptor will handle redirect
      if (error.response?.status !== 401) {
        // Show error message for other errors
        console.error('Error details:', error.response?.data || error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    signOut();
    navigate('/signin');
  };

  return (
    <div className="min-h-screen w-full bg-[#fffdf7] relative overflow-hidden antialiased selection:bg-yellow-200 selection:text-black">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 border-b-2 border-black bg-[#fffdf7]/95 backdrop-blur-sm">
        <div className="flex h-20 max-w-7xl mr-auto ml-auto pr-6 pl-6 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#86efac] rounded-lg border-2 border-black flex items-center justify-center brutal-shadow-sm">
              <Wallet className="w-6 h-6 stroke-[1.5]" />
            </div>
            <span className="text-xl font-bold tracking-tight">SpendsIn</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-zinc-600 hidden md:block">{user?.email}</span>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 rounded-lg border-2 border-black bg-white text-black text-sm font-bold brutal-shadow brutal-hover transition-all flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-32 px-6 pb-12 space-y-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-black bg-[#fde047] brutal-shadow-sm transform -rotate-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold tracking-wide uppercase">Live Dashboard</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-black">Dashboard</h1>
          <p className="text-lg text-zinc-600 font-medium">Track and analyze your transactions</p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center gap-2 flex-wrap">
          {(['week', 'month', 'quarter', 'year'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-6 py-2.5 rounded-lg text-sm font-bold border-2 border-black transition-all ${
                period === p
                  ? 'bg-black text-white brutal-shadow'
                  : 'bg-white text-black brutal-shadow brutal-hover'
              }`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="bg-white rounded-xl border-2 border-black p-8 brutal-shadow">
              <div className="flex items-center gap-3">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
                </div>
                <span className="text-sm font-bold text-black">Loading your data...</span>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* KPI Cards */}
            {summary && <KPICards summary={summary} />}

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {breakdown && <Charts breakdown={breakdown} trend={trend} />}
            </div>

            {/* Import Section */}
            <ImportComponent onImport={fetchData} />

            {/* Transaction Table */}
            <TransactionTable transactions={transactions} onUpdate={fetchData} />

            {/* Show message if no data */}
            {!summary && !loading && (
              <div className="bg-white rounded-2xl border-2 border-black p-12 text-center space-y-4 brutal-shadow">
                <div className="w-16 h-16 mx-auto rounded-xl bg-[#fde047] border-2 border-black flex items-center justify-center mb-4 brutal-shadow">
                  <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-black">No Transactions Yet</h3>
                <p className="text-base font-medium text-zinc-600 max-w-md mx-auto">
                  Import your M-Pesa SMS file to start tracking your finances. The system will automatically parse and
                  categorize your transactions.
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
