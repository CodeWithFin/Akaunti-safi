import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet,
  Zap,
  ArrowRight,
  PlayCircle,
  ShoppingBag,
  Bot,
  Check,
  TrendingUp,
  Target,
  MessageSquare,
  Search,
  Filter,
  Calculator,
  ShieldCheck,
  Cpu,
  Lightbulb,
  BarChart3,
  Bell,
  Smartphone,
  CreditCard,
  Landmark,
  Banknote,
  Coffee,
  Plus,
  Menu,
} from 'lucide-react';

export default function Landing() {
  useEffect(() => {
    // Initialize Lucide icons if needed
    // Icons are already imported as React components, so no initialization needed
  }, []);

  return (
    <div className="antialiased selection:bg-yellow-200 selection:text-black min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 border-b-2 border-black bg-[#fffdf7]/95 backdrop-blur-sm">
        <div className="flex h-20 max-w-7xl mr-auto ml-auto pr-6 pl-6 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[#86efac] rounded-lg border-2 border-black flex items-center justify-center brutal-shadow-sm group-hover:rotate-6 transition-transform">
              <Wallet className="w-6 h-6 stroke-[1.5]" />
            </div>
            <span className="text-xl font-bold tracking-tight">SpendsIn</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 font-semibold text-sm">
            <a href="#features" className="hover:underline decoration-2 underline-offset-4">
              Features
            </a>
            <a href="#ai" className="hover:underline decoration-2 underline-offset-4">
              Sai AI Assistant
            </a>
            <a href="#portfolio" className="hover:underline decoration-2 underline-offset-4">
              Portfolio
            </a>
            <Link to="/signin" className="hover:underline decoration-2 underline-offset-4">
              Login
            </Link>
          </div>

          {/* CTA */}
          <Link
            to="/signup"
            className="bg-black text-white px-6 py-2.5 text-sm font-bold rounded-lg border-2 border-black brutal-shadow brutal-hover transition-all"
          >
            Start Tracking Free
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern -z-20"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-black bg-[#fde047] brutal-shadow-sm mb-8 transform -rotate-1">
              <Zap className="w-4 h-4 stroke-[1.5]" />
              <span className="text-xs font-bold tracking-wide uppercase">New: Live Stock Tracking</span>
            </div>

            <h1 className="text-5xl md:text-7xl tracking-tight leading-[1] mb-8 font-medium">
              Master your money.
              <span className="relative inline-block px-2">
                <span className="absolute inset-0 bg-[#ff9ebb] -rotate-2 border-2 border-black rounded-lg brutal-shadow-sm -z-10"></span>
                Without the mess.
              </span>
            </h1>

            <p className="text-xl text-zinc-600 mb-10 leading-relaxed font-medium">
              Track income, expenses, and Indian stocks in one beautiful place. Chat with Sai, your AI financial assistant, to add transactions via voice or text. Real-time sync, zero clutter.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/signup"
                className="px-8 py-4 bg-black text-white rounded-xl font-bold border-2 border-black brutal-shadow brutal-hover transition-all flex items-center justify-center gap-3"
              >
                Get Started
                <ArrowRight className="w-5 h-5 stroke-[1.5]" />
              </Link>
              <button className="px-8 py-4 bg-white text-black rounded-xl font-bold border-2 border-black brutal-shadow brutal-hover transition-all flex items-center justify-center gap-3">
                <PlayCircle className="w-5 h-5 stroke-[1.5]" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-[500px] hidden lg:flex items-center justify-center">
            <div className="relative w-[400px]">
              {/* Card Stack */}
              <div className="absolute -top-8 -right-4 w-72 bg-white p-5 rounded-xl border-2 border-black rotate-3 brutal-shadow-lg z-10">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full border-2 border-black flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Grocery Shopping</div>
                      <div className="text-xs text-zinc-500">Just now • Reliance Fresh</div>
                    </div>
                  </div>
                  <div className="font-bold text-red-500">- ₹2,450</div>
                </div>
                <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden border border-black">
                  <div className="bg-purple-400 h-full w-3/4"></div>
                </div>
                <div className="flex justify-between mt-2 text-xs font-bold text-zinc-500">
                  <span>Monthly Budget</span>
                  <span>75% Used</span>
                </div>
              </div>

              <div className="absolute top-24 -left-8 w-72 bg-[#bfdbfe] p-5 rounded-xl border-2 border-black -rotate-3 brutal-shadow-lg z-20">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-bold text-lg">Portfolio Growth</div>
                  <div className="bg-green-400 text-black text-xs font-bold px-2 py-1 border border-black rounded">
                    +12.5%
                  </div>
                </div>
                <div className="h-24 flex items-end justify-between gap-1 mb-2">
                  <div className="w-full bg-blue-400 border border-black h-[40%]"></div>
                  <div className="w-full bg-blue-400 border border-black h-[60%]"></div>
                  <div className="w-full bg-blue-400 border border-black h-[50%]"></div>
                  <div className="w-full bg-blue-400 border border-black h-[80%]"></div>
                  <div className="w-full bg-blue-400 border border-black h-[100%]"></div>
                </div>
                <div className="text-xs font-bold text-center">Last 7 Days Trend</div>
              </div>

              {/* AI Chat Element */}
              <div className="absolute top-[280px] left-1/2 -translate-x-1/2 w-80 bg-[#18181b] text-white p-4 rounded-xl border-2 border-black z-30 flex items-center gap-3 brutal-shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex-shrink-0 border border-white/20"></div>
                <div>
                  <div className="text-xs text-zinc-400 mb-1">Sai (AI Assistant)</div>
                  <div className="text-sm font-medium">&quot;Added ₹500 for coffee to &apos;Dining&apos; category.&quot;</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="py-24 px-6 bg-white border-y-2 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-3 block">
              Complete Financial Control
            </span>
            <h2 className="text-4xl md:text-5xl tracking-tight font-medium">Everything you need to grow wealth</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {/* Col 1 */}
            <div className="bg-[#fde047] p-8 rounded-2xl border-2 border-black brutal-shadow flex flex-col hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 bg-white rounded-lg border-2 border-black flex items-center justify-center mb-6">
                <Bot className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="text-xl font-bold mb-4">AI-Powered Tracking</h3>
              <p className="font-medium text-zinc-800 mb-6 flex-1">
                Chat with &quot;Sai&quot; to add transactions naturally. &quot;Spent 200 on chai&quot; is all you need to say.
              </p>
              <ul className="space-y-3 text-sm font-semibold">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Voice Input Support
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Smart Categorization
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Witty Insights
                </li>
              </ul>
            </div>

            {/* Col 2 */}
            <div className="bg-[#86efac] p-8 rounded-2xl border-2 border-black brutal-shadow flex flex-col hover:-translate-y-1 transition-transform relative z-10 md:-translate-y-6">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1.5 rounded-md border-2 border-black text-xs font-bold uppercase tracking-wider brutal-shadow-sm">
                Top Feature
              </div>
              <div className="w-12 h-12 bg-white rounded-lg border-2 border-black flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Portfolio Tracker</h3>
              <p className="font-medium text-zinc-800 mb-6 flex-1">
                Track NSE/BSE stocks and mutual funds. Get real-time prices and sector allocation charts.
              </p>
              <ul className="space-y-3 text-sm font-semibold">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Live Yahoo Finance API
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Daily NAV Updates
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Gain/Loss Analytics
                </li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="bg-[#ff9ebb] p-8 rounded-2xl border-2 border-black brutal-shadow flex flex-col hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 bg-white rounded-lg border-2 border-black flex items-center justify-center mb-6">
                <Target className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Smart Budgeting</h3>
              <p className="font-medium text-zinc-800 mb-6 flex-1">
                Set monthly limits for categories like Food or Entertainment and get alerts before you overspend.
              </p>
              <ul className="space-y-3 text-sm font-semibold">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Visual Progress Bars
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Recurring Transactions
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4" /> Savings Goals
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* AI SECTION */}
      <section id="ai" className="py-24 px-6 bg-[#fffdf7]">
        <div className="max-w-7xl mx-auto">
          <div className="inline-block bg-black text-white border-2 border-black px-4 py-1.5 rounded-md brutal-shadow-sm mb-6">
            <span className="text-xs font-bold uppercase tracking-widest">Meet Sai</span>
          </div>
          <h2 className="text-4xl md:text-5xl tracking-tight mb-16 font-medium">Your Personal Financial Genius</h2>

          <div className="grid lg:grid-cols-3 gap-8 items-center relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-black -z-10 -translate-y-1/2 border-y-2 border-dashed border-zinc-300"></div>

            {/* Left: Input */}
            <div className="bg-white p-8 rounded-2xl border-2 border-black brutal-shadow h-full">
              <div className="w-16 h-16 bg-blue-100 rounded-full border-2 border-black mb-6 mx-auto flex items-center justify-center">
                <MessageSquare className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="text-2xl text-center mb-6 font-medium">You Ask</h3>
              <div className="bg-zinc-100 p-4 rounded-xl border border-zinc-300 text-sm font-medium italic text-zinc-600 text-center">
                &quot;How much did I spend on Swiggy last month?&quot;
              </div>
            </div>

            {/* Center: AI Processing */}
            <div className="bg-indigo-600 p-8 rounded-2xl border-2 border-black brutal-shadow-lg scale-110 z-10 h-full flex flex-col justify-center text-white">
              <div className="text-center mb-6">
                <div className="inline-flex bg-white text-black p-2 rounded-lg border-2 border-black mb-2 animate-pulse">
                  <Cpu className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-medium">Sai Analyzes</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 font-bold text-indigo-100">
                  <Search className="w-4 h-4" /> Scans transactions
                </li>
                <li className="flex items-center gap-2 font-bold text-indigo-100">
                  <Filter className="w-4 h-4" /> Filters category
                </li>
                <li className="flex items-center gap-2 font-bold text-indigo-100">
                  <Calculator className="w-4 h-4" /> Calculates totals
                </li>
                <li className="flex items-center gap-2 font-bold text-indigo-100">
                  <ShieldCheck className="w-4 h-4" /> 100% Private
                </li>
              </ul>
            </div>

            {/* Right: Insight */}
            <div className="bg-white p-8 rounded-2xl border-2 border-black brutal-shadow h-full">
              <div className="w-16 h-16 bg-green-100 rounded-full border-2 border-black mb-6 mx-auto flex items-center justify-center">
                <Lightbulb className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="text-2xl text-center mb-6 font-medium">Sai Answers</h3>
              <div className="bg-green-50 p-4 rounded-xl border border-green-200 text-sm font-bold text-green-900 text-center">
                &quot;You spent ₹4,500 on Swiggy. That&apos;s 15% less than October! 🎉&quot;
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO / VISUAL SECTION */}
      <section id="portfolio" className="py-24 px-6 bg-[#bfdbfe] border-t-2 border-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-bold tracking-widest uppercase text-black/70 mb-3 block">
              Wealth Management
            </span>
            <h2 className="text-4xl mb-6 font-medium">All your assets. One Dashboard.</h2>
            <p className="text-lg font-medium mb-8">
              Stop switching between apps. Track your Mutual Funds (MFAPI) and Stocks (Yahoo Finance) alongside your
              daily expenses. Visualize your net worth in Indian Rupees.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-white/50 p-3 rounded-lg border-2 border-black/10">
                <div className="bg-white p-2 rounded border border-black">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span className="font-bold">Sector Allocation Charts</span>
              </div>
              <div className="flex items-center gap-4 bg-white/50 p-3 rounded-lg border-2 border-black/10">
                <div className="bg-white p-2 rounded border border-black">
                  <Bell className="w-5 h-5" />
                </div>
                <span className="font-bold">±5% Price Alerts</span>
              </div>
            </div>

            <div className="mt-8">
              <button className="bg-white text-black px-8 py-3 rounded-lg border-2 border-black font-bold brutal-shadow brutal-hover transition-all">
                Explore Portfolio Features
              </button>
            </div>
          </div>

          {/* Profile Mockup */}
          <div className="relative">
            <div className="bg-white rounded-xl border-2 border-black p-6 brutal-shadow-lg rotate-2">
              <div className="flex justify-between items-center border-b-2 border-zinc-100 pb-4 mb-4">
                <h3 className="font-bold text-xl">My Portfolio</h3>
                <span className="bg-green-100 text-green-800 border border-green-300 px-2 py-1 rounded text-xs font-bold">
                  Live
                </span>
              </div>

              {/* Holdings */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-zinc-50 border border-zinc-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded flex items-center justify-center font-bold">
                      R
                    </div>
                    <div>
                      <div className="font-bold text-sm">RELIANCE.NS</div>
                      <div className="text-xs text-zinc-500">10 Qty</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">₹2,450.00</div>
                    <div className="text-xs text-green-600 font-bold">+1.2% ▲</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-zinc-50 border border-zinc-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-600 text-white rounded flex items-center justify-center font-bold">
                      H
                    </div>
                    <div>
                      <div className="font-bold text-sm">HDFCBANK.NS</div>
                      <div className="text-xs text-zinc-500">25 Qty</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">₹1,520.00</div>
                    <div className="text-xs text-red-500 font-bold">-0.5% ▼</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t-2 border-dashed border-zinc-200 flex justify-between items-center">
                <span className="font-bold text-zinc-500">Total Value</span>
                <span className="font-bold text-xl">₹62,500.00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS / BANKS */}
      <section className="py-24 bg-white border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl mb-12 font-medium">Track every rupee</h2>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="bg-white border-2 border-black rounded-xl px-8 py-4 flex items-center gap-3 brutal-shadow hover:-translate-y-1 transition-all cursor-default min-w-[160px]">
              <Smartphone className="text-purple-600 w-6 h-6" />
              <span className="font-bold text-lg">UPI</span>
            </div>
            <div className="bg-white border-2 border-black rounded-xl px-8 py-4 flex items-center gap-3 brutal-shadow hover:-translate-y-1 transition-all cursor-default min-w-[160px]">
              <CreditCard className="text-orange-500 w-6 h-6" />
              <span className="font-bold text-lg">Credit Cards</span>
            </div>
            <div className="bg-white border-2 border-black rounded-xl px-8 py-4 flex items-center gap-3 brutal-shadow hover:-translate-y-1 transition-all cursor-default min-w-[160px]">
              <Landmark className="text-blue-500 w-6 h-6" />
              <span className="font-bold text-lg">Net Banking</span>
            </div>
            <div className="bg-white border-2 border-black rounded-xl px-8 py-4 flex items-center gap-3 brutal-shadow hover:-translate-y-1 transition-all cursor-default min-w-[160px]">
              <Banknote className="text-green-600 w-6 h-6" />
              <span className="font-bold text-lg">Cash</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS STEPS */}
      <section className="py-24 px-6 bg-grid-pattern bg-zinc-50 border-b-2 border-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl leading-none tracking-tight mb-16 text-center font-medium">
            From chaos to clarity in 3 steps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white border-2 border-black rounded-xl p-8 min-h-[320px] flex flex-col justify-between brutal-shadow hover:-translate-y-1 transition-transform">
              <div>
                <span className="text-6xl text-black/10 block mb-6 font-bold">01</span>
                <h3 className="text-2xl leading-tight mb-4 font-bold">Sign Up Free</h3>
                <p className="font-medium border-l-2 border-[#fde047] pl-3">
                  Create your secure account. We use Supabase with Row Level Security (RLS) to ensure your data is
                  yours alone.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white border-2 border-black rounded-xl p-8 min-h-[320px] flex flex-col justify-between brutal-shadow hover:-translate-y-1 transition-transform">
              <div>
                <span className="text-6xl text-black/10 block mb-6 font-bold">02</span>
                <h3 className="text-2xl leading-tight mb-4 font-bold">Add Transactions</h3>
                <p className="font-medium border-l-2 border-[#86efac] pl-3">
                  Use the dashboard or just tell Sai: &quot;Income 50000 Salary&quot;. Set up recurring bills and budget
                  limits instantly.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white border-2 border-black rounded-xl p-8 min-h-[320px] flex flex-col justify-between brutal-shadow hover:-translate-y-1 transition-transform">
              <div>
                <span className="text-6xl text-black/10 block mb-6 font-bold">03</span>
                <h3 className="text-2xl leading-tight mb-4 font-bold">Visualize & Grow</h3>
                <p className="font-medium border-l-2 border-[#ff9ebb] pl-3">
                  Watch your dashboard update in real-time. Export reports to CSV and analyze your spending habits
                  to save more.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-24 px-6 bg-[#fffdf7]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium">Why switch to SpendsIn?</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-2 border-black brutal-shadow-lg text-left border-collapse">
              <thead>
                <tr className="bg-black text-white">
                  <th className="p-4 md:p-6 border-b-2 border-black w-1/3">Feature</th>
                  <th className="p-4 md:p-6 border-b-2 border-white/20 w-1/3 text-zinc-400">Excel / Others</th>
                  <th className="p-4 md:p-6 border-b-2 border-black bg-[#fde047] text-black w-1/3">SpendsIn</th>
                </tr>
              </thead>
              <tbody className="font-medium">
                <tr className="border-b-2 border-black">
                  <td className="p-4 md:p-6 font-bold bg-zinc-50">Data Entry</td>
                  <td className="p-4 md:p-6">Manual & Boring</td>
                  <td className="p-4 md:p-6 bg-yellow-50 font-bold">AI Chat & Voice</td>
                </tr>
                <tr className="border-b-2 border-black">
                  <td className="p-4 md:p-6 font-bold bg-zinc-50">Stock Tracking</td>
                  <td className="p-4 md:p-6">Complicated Formulas</td>
                  <td className="p-4 md:p-6 bg-yellow-50 font-bold">Real-time (NSE/BSE)</td>
                </tr>
                <tr className="border-b-2 border-black">
                  <td className="p-4 md:p-6 font-bold bg-zinc-50">Cost</td>
                  <td className="p-4 md:p-6">Expensive Subscription</td>
                  <td className="p-4 md:p-6 bg-yellow-50 font-bold">Free & Open Source</td>
                </tr>
                <tr className="border-b-2 border-black">
                  <td className="p-4 md:p-6 font-bold bg-zinc-50">Real-time Sync</td>
                  <td className="p-4 md:p-6">Rarely</td>
                  <td className="p-4 md:p-6 bg-yellow-50 font-bold">Instant (WebSockets)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* MOBILE PROMO */}
      <section className="py-24 px-6 bg-[#ff9ebb] border-y-2 border-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-block bg-white border-2 border-black px-4 py-1.5 rounded-md brutal-shadow-sm mb-6">
              <span className="text-xs font-bold uppercase tracking-widest">Mobile First</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 font-medium">Finances in your pocket.</h2>
            <p className="text-xl text-black/80 mb-8 font-medium">
              Fully responsive design means you can track expenses the moment you spend. Toggle Dark Mode for late-night
              budgeting sessions.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 font-bold">
                <Check className="w-5 h-5" /> Dark Mode Support
              </li>
              <li className="flex items-center gap-3 font-bold">
                <Check className="w-5 h-5" /> CSV Export on Mobile
              </li>
              <li className="flex items-center gap-3 font-bold">
                <Check className="w-5 h-5" /> Secure Biometric (Device) Login
              </li>
            </ul>
          </div>

          <div className="flex-1 relative flex justify-center">
            {/* Simple Mobile Mockup */}
            <div className="w-[300px] h-[550px] bg-white border-4 border-black rounded-[2.5rem] brutal-shadow-lg p-3 relative z-10">
              <div className="w-full h-full bg-[#18181b] rounded-[2rem] overflow-hidden border-2 border-black flex flex-col text-white">
                {/* Screen Header */}
                <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-4">
                  <Menu className="w-6 h-6" />
                  <span className="font-bold">Dashboard</span>
                  <div className="w-8 h-8 bg-zinc-700 rounded-full border border-zinc-500"></div>
                </div>
                {/* Screen Body */}
                <div className="p-4 space-y-4">
                  <div className="text-center py-4">
                    <div className="text-zinc-400 text-xs uppercase">Net Balance</div>
                    <div className="text-3xl font-bold mt-1">₹1,24,500</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-800 p-3 rounded-xl border border-zinc-700">
                      <div className="text-green-400 text-xs mb-1">Income</div>
                      <div className="font-bold">₹85k</div>
                    </div>
                    <div className="bg-zinc-800 p-3 rounded-xl border border-zinc-700">
                      <div className="text-red-400 text-xs mb-1">Expense</div>
                      <div className="font-bold">₹32k</div>
                    </div>
                  </div>
                  <div className="bg-zinc-800 p-3 rounded-xl border border-zinc-700 flex items-center gap-3 mt-4">
                    <div className="w-10 h-10 bg-yellow-500/20 text-yellow-500 rounded-lg flex items-center justify-center">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Starbucks</div>
                      <div className="text-xs text-zinc-500">Food & Dining</div>
                    </div>
                    <div className="ml-auto font-bold text-red-400">-₹350</div>
                  </div>
                </div>
                {/* Fab */}
                <div className="absolute bottom-6 right-6 w-12 h-12 bg-[#86efac] rounded-full border-2 border-black flex items-center justify-center text-black">
                  <Plus className="w-6 h-6" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white rounded-full border-2 border-black z-0"></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 bg-yellow-400 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern -z-10 opacity-10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl tracking-tight mb-6 leading-[1.1] font-medium">
            Stop guessing. Start tracking.
          </h2>
          <p className="text-xl font-bold text-black/80 mb-12 max-w-2xl mx-auto">
            Join thousands of users tracking their finances with SpendsIn. Built with React 19 & Supabase for speed and
            security.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/signup"
              className="bg-black text-white text-xl px-12 py-5 rounded-xl border-2 border-white font-bold brutal-shadow brutal-hover-lift transition-all"
            >
              Create Free Account
            </Link>
          </div>
          <p className="mt-8 text-black font-bold text-sm tracking-wide">
            Open Source • No credit card required • Secure RLS
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-black py-12 px-6 border-t-2 border-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#86efac] rounded-lg border-2 border-black flex items-center justify-center">
              <Wallet className="w-5 h-5 stroke-[1.5]" />
            </div>
            <span className="font-bold text-xl">SpendsIn</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 font-semibold text-sm">
            <a href="#" className="hover:text-zinc-600">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-zinc-600">
              Terms of Service
            </a>
            <a href="#" className="hover:text-zinc-600">
              GitHub Repo
            </a>
            <a href="#" className="hover:text-zinc-600">
              Contact
            </a>
          </div>
          <div className="text-zinc-500 text-sm font-medium">© 2025 SpendsIn. Built with ❤️ in India.</div>
        </div>
      </footer>
    </div>
  );
}
