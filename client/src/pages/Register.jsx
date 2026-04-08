import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../store/authSlice';
import { Plane, Eye, EyeOff, Loader2, Mail, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [pwErrors, setPwErrors] = useState([]);

  useEffect(() => { if (user) navigate('/'); }, [user]);
  useEffect(() => { dispatch(clearError()); }, []);

  const validatePw = (pw) => {
    const errs = [];
    if (pw.length < 6) errs.push('At least 6 characters');
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validatePw(form.password);
    if (errs.length > 0) { setPwErrors(errs); return; }
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }

    const result = await dispatch(registerUser({ name: form.name, email: form.email, password: form.password }));
    if (registerUser.fulfilled.match(result)) {
      toast.success(`Welcome to TravelEase, ${result.payload.user.name}! 🎉`);
      navigate('/');
    } else {
      toast.error(result.payload || 'Registration failed');
    }
  };

  const perks = [
    'Search & book flights, hotels, buses',
    'AI-powered trip planning',
    'Real-time booking management',
    'Secure Razorpay payments',
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Hero */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-[#FF6B35] via-[#E55A24] to-[#0F172A] items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-[#1A56DB]/10 rounded-full blur-3xl" />
        </div>
        <div className="relative text-center">
          <div className="text-7xl mb-8">✈️</div>
          <h2 className="text-4xl font-black text-white mb-4">Start Your Journey</h2>
          <p className="text-orange-100 text-lg max-w-xs leading-relaxed mb-10">
            Join thousands of travelers who plan smarter trips with TravelEase.
          </p>
          <ul className="space-y-3 text-left">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-orange-100 text-sm">
                <CheckCircle size={16} className="text-emerald-300 flex-shrink-0" /> {perk}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-[#0F172A]">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <div className="w-9 h-9 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-xl flex items-center justify-center">
                <Plane size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white">Travel<span className="text-[#FF6B35]">Ease</span></span>
            </Link>
            <h1 className="text-3xl font-black text-white mb-2">Create Account</h1>
            <p className="text-slate-400">Already have one?{' '}
              <Link to="/login" className="text-[#1A56DB] hover:underline font-medium">Sign in</Link>
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl mb-6 text-red-400 text-sm">
              <AlertCircle size={16} className="flex-shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label"><User size={12} className="inline" /> Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input className="input-field pl-9" placeholder="John Doe"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
            </div>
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
                  placeholder="Minimum 6 characters" value={form.password}
                  onChange={(e) => { setForm({ ...form, password: e.target.value }); setPwErrors([]); }} required />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {pwErrors.length > 0 && (
                <ul className="mt-1 space-y-0.5">
                  {pwErrors.map((e) => <li key={e} className="text-xs text-red-400">• {e}</li>)}
                </ul>
              )}
            </div>
            <div>
              <label className="label"><Lock size={12} className="inline" /> Confirm Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type="password" className={`input-field pl-9 ${form.confirm && form.password !== form.confirm ? 'border-red-500' : form.confirm && form.password === form.confirm ? 'border-emerald-500' : ''}`}
                  placeholder="Repeat password" value={form.confirm}
                  onChange={(e) => setForm({ ...form, confirm: e.target.value })} required />
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-accent w-full flex items-center justify-center gap-2 py-4 text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? <><Loader2 size={18} className="animate-spin" /> Creating account...</> : 'Create Free Account'}
            </button>

            <p className="text-center text-xs text-slate-500 mt-4">
              By registering you agree to our{' '}
              <a href="#" className="text-[#1A56DB] hover:underline">Terms of Service</a>{' '}
              and{' '}
              <a href="#" className="text-[#1A56DB] hover:underline">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
