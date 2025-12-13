import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Wallet } from 'lucide-react';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signUp(email, password, name || undefined);
      // Small delay to ensure state is updated
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 100);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to sign up');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fffdf7] flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl border-2 border-black brutal-shadow-lg p-8 space-y-6">
        <div className="text-center space-y-4">
          <Link to="/" className="flex items-center justify-center gap-2 group">
            <div className="w-10 h-10 bg-[#86efac] rounded-lg border-2 border-black flex items-center justify-center brutal-shadow-sm group-hover:rotate-6 transition-transform">
              <Wallet className="w-6 h-6 stroke-[1.5]" />
            </div>
            <span className="text-xl font-bold tracking-tight">SpendsIn</span>
          </Link>
          <div>
            <h1 className="text-3xl font-medium tracking-tight text-black">Create Account</h1>
            <p className="text-sm text-zinc-600 mt-2">Start tracking your finances</p>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border-2 border-red-500 text-sm text-red-700 font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-black mb-2">Name (Optional)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white border-2 border-black text-black placeholder-zinc-500 focus:outline-none focus:border-[#86efac] transition-all font-medium"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-black mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-white border-2 border-black text-black placeholder-zinc-500 focus:outline-none focus:border-[#86efac] transition-all font-medium"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-black mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 rounded-lg bg-white border-2 border-black text-black placeholder-zinc-500 focus:outline-none focus:border-[#86efac] transition-all font-medium"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 px-6 rounded-xl bg-black text-white text-sm font-bold border-2 border-black brutal-shadow brutal-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="text-center text-sm font-medium text-zinc-600">
          Already have an account?{' '}
          <Link to="/signin" className="text-black font-bold hover:underline decoration-2 underline-offset-4">
            Sign in
          </Link>
          {' · '}
          <Link to="/" className="text-zinc-600 hover:text-black transition-colors">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
