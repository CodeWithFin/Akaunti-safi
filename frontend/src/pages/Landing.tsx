import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, PieChart, FileText, Shield, Zap } from 'lucide-react';
import Background3D from '../components/Background3D';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Landing() {
  const interfaceCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (interfaceCardRef.current) {
      gsap.to(interfaceCardRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#features',
          start: 'top 60%',
          end: 'center center',
          toggleActions: 'play reverse play reverse',
        },
      });
    }
  }, []);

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

        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 text-xs font-medium text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          </div>
          <Link
            to="/signin"
            className="group relative overflow-hidden bg-white text-black px-5 py-2 rounded-full text-xs font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300"
          >
            <span className="relative z-10">Sign In</span>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 w-full">
        {/* Hero Section */}
        <section id="hero" className="h-screen w-full flex flex-col justify-center items-start px-6 md:px-24 pointer-events-none">
          <div className="max-w-3xl space-y-8 relative">
            {/* Decorative Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-zinc-300 tracking-wider uppercase">M-Pesa Finance Tracker</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter leading-[0.9] text-white pb-2 mix-blend-overlay opacity-90">
              TRACK<br />
              YOUR<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-300">
                FINANCES.
              </span>
            </h1>

            <p className="text-lg text-zinc-400 max-w-md font-light leading-relaxed">
              The only finance tracker that automatically parses your M-Pesa SMS messages. Get clarity on your spending and income.
            </p>

            <div className="pt-8 flex flex-wrap items-center gap-4 pointer-events-auto">
              <Link
                to="/signup"
                className="h-12 px-8 rounded-full bg-zinc-100 text-zinc-950 text-sm font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300 flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/signin"
                className="h-12 px-8 rounded-full border border-zinc-800 bg-black/20 backdrop-blur-sm text-white text-sm font-semibold hover:border-zinc-600 transition-all duration-300 flex items-center gap-2"
              >
                Sign In
              </Link>
            </div>
          </div>

          <div className="absolute bottom-10 left-6 md:left-24 flex items-center gap-4 text-xs text-zinc-600 font-mono">
            <span>SYSTEM: ONLINE</span>
            <div className="h-px w-12 bg-zinc-800"></div>
            <span>SCROLL TO EXPLORE</span>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="min-h-screen w-full flex items-center justify-center md:justify-end px-6 md:px-24 py-24 pointer-events-none relative">
          {/* Feature Card - Positioned on the right */}
          <div
            ref={interfaceCardRef}
            className="absolute right-6 md:right-24 max-w-xl w-full glass-panel rounded-xl pointer-events-auto opacity-0 translate-y-10 transition-all duration-700 flex flex-col overflow-hidden shadow-2xl shadow-black/50"
          >
            <div className="flex justify-between items-center p-5 border-b border-zinc-800 bg-zinc-900/30">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-rose-500 font-semibold">FEATURES</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-700 text-zinc-400 bg-zinc-800/50 uppercase tracking-wide">
                  Finance Tracker
                </span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-white">Powerful Features</h2>
                <p className="text-sm leading-relaxed text-zinc-200">
                  Everything you need to manage your M-Pesa finances in one place. Automatic parsing, smart categorization, and beautiful visualizations.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-6xl w-full space-y-12 pointer-events-auto">
            <div className="text-center space-y-2">
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-white">
                POWERFUL FEATURES
              </h2>
              <p className="text-sm text-zinc-500 font-mono">EVERYTHING YOU NEED TO MANAGE YOUR FINANCES</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Feature 1 */}
              <div className="glass-panel rounded-xl p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-rose-500/20 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-rose-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">SMS Parsing</h3>
                <p className="text-sm text-zinc-400">
                  Automatically extract transaction details from your M-Pesa SMS messages. Just upload your file and we'll do the rest.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="glass-panel rounded-xl p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <PieChart className="w-6 h-6 text-emerald-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">Smart Categorization</h3>
                <p className="text-sm text-zinc-400">
                  Transactions are automatically categorized based on keywords. Track groceries, transport, utilities, and more.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="glass-panel rounded-xl p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">Visual Analytics</h3>
                <p className="text-sm text-zinc-400">
                  Beautiful charts and graphs showing your spending breakdown and income trends over time.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="glass-panel rounded-xl p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">Secure & Private</h3>
                <p className="text-sm text-zinc-400">
                  Your financial data is encrypted and stored securely. We never share your information with third parties.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="glass-panel rounded-xl p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">Easy Import</h3>
                <p className="text-sm text-zinc-400">
                  Upload your M-Pesa SMS file in TXT or CSV format. Our parser handles multiple formats automatically.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="glass-panel rounded-xl p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-cyan-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">Real-time Insights</h3>
                <p className="text-sm text-zinc-400">
                  Get instant insights into your spending patterns, income trends, and net flow with beautiful dashboards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Analytics/Stats Section */}
        <section id="analytics" className="h-screen w-full flex flex-col items-center justify-center text-center px-6 pointer-events-none">
          <div className="relative z-20 space-y-12 pointer-events-auto">
            <div className="space-y-2">
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-white">DEEP INSIGHTS</h2>
              <p className="text-sm text-zinc-500 font-mono">TRACKING METRICS THAT MATTER</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
              <div className="flex flex-col items-center gap-2">
                <div className="text-5xl md:text-7xl font-light text-white tracking-tight flex items-start">
                  <span>100%</span>
                </div>
                <span className="text-xs text-zinc-500 uppercase tracking-widest border-t border-zinc-800 pt-4 w-full">
                  Automatic Parsing
                </span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="text-5xl md:text-7xl font-light text-white tracking-tight flex items-start">
                  <span>24/7</span>
                </div>
                <span className="text-xs text-zinc-500 uppercase tracking-widest border-t border-zinc-800 pt-4 w-full">
                  Real-time Tracking
                </span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="text-5xl md:text-7xl font-light text-white tracking-tight flex items-start">
                  <span>∞</span>
                </div>
                <span className="text-xs text-zinc-500 uppercase tracking-widest border-t border-zinc-800 pt-4 w-full">
                  Unlimited Transactions
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="min-h-screen w-full bg-[#050505] flex flex-col items-center justify-center py-24 px-6 border-t border-zinc-900 relative overflow-hidden">
          {/* Grid Background Effect */}
          <div
            className="absolute inset-0 z-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          ></div>

          {/* Glow Center */}
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-rose-900/10 via-transparent to-transparent"></div>

          <div className="z-10 text-center space-y-6 max-w-2xl mx-auto mb-16">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-2xl shadow-rose-900/20">
              <Zap className="w-8 h-8 text-rose-500" />
            </div>

            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-white">
              Focus on your finances.
            </h2>
            <p className="text-sm md:text-base text-zinc-400 font-light">
              No distractions. No fluff. Just a pristine environment designed for clear financial insights.
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full mt-24 z-10">
            <div className="border border-zinc-800/50 bg-zinc-900/20 p-6 rounded-lg backdrop-blur-sm hover:border-zinc-700 transition-colors">
              <span className="text-xs font-mono text-rose-500 mb-2 block">PHASE 01</span>
              <h3 className="text-sm font-medium text-white">Import</h3>
              <p className="text-xs text-zinc-500 mt-2">
                Upload your M-Pesa SMS file. We automatically extract all transaction details.
              </p>
            </div>

            <div className="border border-zinc-800/50 bg-zinc-900/20 p-6 rounded-lg backdrop-blur-sm hover:border-zinc-700 transition-colors">
              <span className="text-xs font-mono text-rose-500 mb-2 block">PHASE 02</span>
              <h3 className="text-sm font-medium text-white">Categorize</h3>
              <p className="text-xs text-zinc-500 mt-2">
                Transactions are automatically categorized based on keywords and patterns.
              </p>
            </div>

            <div className="border border-zinc-800/50 bg-zinc-900/20 p-6 rounded-lg backdrop-blur-sm hover:border-zinc-700 transition-colors">
              <span className="text-xs font-mono text-rose-500 mb-2 block">PHASE 03</span>
              <h3 className="text-sm font-medium text-white">Analyze</h3>
              <p className="text-xs text-zinc-500 mt-2">
                Detailed breakdown of spending, income trends, and financial insights.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8 z-10">
            <Link
              to="/signup"
              className="w-full md:w-auto bg-white text-black px-8 py-3.5 rounded-lg text-sm font-semibold hover:bg-rose-500 hover:text-white transition-all shadow-lg shadow-white/10"
            >
              Launch Dashboard
            </Link>
            <Link
              to="/signin"
              className="w-full md:w-auto bg-transparent border border-zinc-800 text-white px-8 py-3.5 rounded-lg text-sm font-semibold hover:border-zinc-600 transition-all"
            >
              View Sample Analytics
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full border-t border-zinc-900 py-12 px-6 md:px-24 bg-[#050505] z-20 relative">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border border-rose-500/50 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-rose-500/20 blur-sm"></div>
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
                <span className="text-white text-sm font-bold tracking-tight">AKAUNTI SAFI</span>
              </div>
              <p className="text-zinc-500 text-xs">© 2024 Akaunti Safi. All rights reserved.</p>
            </div>

            <div className="flex gap-6 text-xs text-zinc-500 font-medium">
              <a href="#features" className="hover:text-rose-500 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-rose-500 transition-colors">
                How It Works
              </a>
              <Link to="/signin" className="hover:text-rose-500 transition-colors">
                Sign In
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

