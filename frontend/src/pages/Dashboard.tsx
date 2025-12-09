import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Summary, Breakdown, Trend, Transaction } from '../types';
import KPICards from '../components/Dashboard/KPICards';
import Charts from '../components/Dashboard/Charts';
import ImportComponent from '../components/Dashboard/ImportComponent';
import TransactionTable from '../components/Dashboard/TransactionTable';
import Background3D from '../components/Background3D';
import { LogOut } from 'lucide-react';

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
    <div className="min-h-screen w-full bg-[#050505] relative overflow-hidden antialiased selection:bg-rose-500/30 selection:text-white">
      {/* 3D Background */}
      <Background3D />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-5 flex justify-between items-center glass-nav">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full border border-rose-500/50 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-rose-500/20 blur-sm"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
          <span className="text-sm font-semibold tracking-tighter text-white">AKAUNTI SAFI</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-zinc-400 hidden md:block">{user?.email}</span>
          <button
            onClick={handleSignOut}
            className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-20 px-6 md:px-24 pb-12 space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-md mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-medium text-zinc-300 tracking-wider uppercase">Live Dashboard</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tighter text-white mix-blend-overlay opacity-90">
            DASHBOARD
          </h1>
          <p className="text-sm text-zinc-400 font-light">Track and analyze your M-Pesa transactions</p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center gap-2">
          {(['week', 'month', 'quarter', 'year'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                period === p
                  ? 'bg-white text-black hover:bg-rose-500 hover:text-white shadow-lg shadow-white/10'
                  : 'bg-zinc-900/50 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700 backdrop-blur-sm'
              }`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="glass-panel rounded-xl px-8 py-6">
              <div className="flex items-center gap-3">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </div>
                <span className="text-sm text-zinc-400 font-mono">Loading your data...</span>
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
              <div className="glass-panel rounded-xl p-12 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 shadow-2xl shadow-rose-900/20">
                  <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white">No Transactions Yet</h3>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Import your M-Pesa SMS file to start tracking your finances. The system will automatically parse and categorize your transactions.
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

