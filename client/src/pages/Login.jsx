import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../store/authSlice';
import { Plane, Eye, EyeOff, Loader2, Mail, Lock, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);

  useEffect(() => { if (user) navigate('/'); }, [user]);
  useEffect(() => { dispatch(clearError()); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      toast.success(`Welcome back, ${result.payload.user.name}! 👋`);
      navigate('/');
    } else {
      toast.error(result.payload || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Hero Panel */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-[#1A56DB] via-[#1A3B8A] to-[#0F172A] items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#FF6B35]/10 rounded-full blur-3xl" />
        </div>
        <div className="relative text-center">
          <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/20">
            <Plane size={36} className="text-white" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4">Welcome Back!</h2>
          <p className="text-blue-200 text-lg max-w-xs leading-relaxed">
            Sign in to access your bookings, trip plans, and personalized travel experiences.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 text-center">
            {[['Flight', '✈️'], ['Hotel', '🏨'], ['Bus', '🚌']].map(([l, e]) => (
              <div key={l} className="bg-white/10 rounded-2xl p-4 border border-white/10">
                <div className="text-3xl mb-2">{e}</div>
                <div className="text-white text-sm font-medium">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-[#0F172A]">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <div className="w-9 h-9 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-xl flex items-center justify-center">
                <Plane size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white">Travel<span className="text-[#FF6B35]">Ease</span></span>
            </Link>
            <h1 className="text-3xl font-black text-white mb-2">Sign In</h1>
            <p className="text-slate-400">Don't have an account?{' '}
              <Link to="/register" className="text-[#1A56DB] hover:underline font-medium">Register free</Link>
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl mb-6 text-red-400 text-sm">
              <AlertCircle size={16} className="flex-shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label"><Mail size={12} className="inline" /> Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type="email" className="input-field pl-9" placeholder="you@example.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>
            <div>
              <label className="label"><Lock size={12} className="inline" /> Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type={showPw ? 'text' : 'password'} className="input-field pl-9 pr-10"
                  placeholder="••••••••" value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Demo credentials */}
            <div className="p-3 bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-xl text-xs text-slate-400">
              💡 <strong className="text-slate-300">Demo:</strong> Register a new account to get started instantly.
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? <><Loader2 size={18} className="animate-spin" /> Signing in...</> : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
