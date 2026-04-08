import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useEffect, useState } from 'react';
import { Plane, Hotel, Bus, User, LogOut, LayoutDashboard, Sparkles, Menu, X, ChevronDown, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') !== 'light';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/search?type=flights', label: 'Flights', icon: <Plane size={14} /> },
    { to: '/search?type=hotels', label: 'Hotels', icon: <Hotel size={14} /> },
    { to: '/search?type=buses', label: 'Buses', icon: <Bus size={14} /> },
    { to: '/trip-planner', label: 'AI Planner', icon: <Sparkles size={14} />, highlight: true },
  ];

  const checkActive = (to) => {
    if (to === '/') return location.pathname === '/';
    if (to.startsWith('/search?type=')) {
      const type = to.split('=')[1];
      const currentType = new URLSearchParams(location.search).get('type');
      return location.pathname === '/search' && currentType === type;
    }
    return location.pathname.startsWith(to.split('?')[0]);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0F172A]/95 backdrop-blur-xl border-b border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Plane size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold">
              <span className="text-white">Travel</span>
              <span className="text-[#FF6B35]">Ease</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={() => {
                  const isActive = checkActive(l.to);
                  return `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    l.highlight
                      ? 'bg-gradient-to-r from-[#1A56DB]/20 to-[#FF6B35]/20 text-[#FF6B35] border border-[#FF6B35]/30 hover:border-[#FF6B35]/60'
                      : isActive
                      ? 'bg-[#1A56DB]/20 text-[#1A56DB]'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`;
                }}
              >
                {l.icon}
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Auth & Theme Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors border border-transparent hover:border-[#334155]"
              title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1E293B] border border-[#334155] hover:border-[#1A56DB]/50 transition-all"
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-full flex items-center justify-center text-xs font-bold text-white">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-white max-w-24 truncate">{user.name}</span>
                  <ChevronDown size={14} className="text-slate-400" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-[#1E293B] border border-[#334155] rounded-2xl shadow-2xl overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-[#334155]">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-white truncate">{user.email}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <LayoutDashboard size={16} /> My Bookings
                    </Link>
                    <button
                      onClick={() => { dispatch(logout()); setProfileOpen(false); navigate('/'); }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors px-3 py-2">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu and theme toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-[#334155] space-y-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setMenuOpen(false)}
                className={() => {
                  const isActive = checkActive(l.to);
                  return `flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive ? 'bg-[#1A56DB]/20 text-[#1A56DB]' : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`;
                }}
              >
                {l.icon} {l.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-[#334155] mt-2">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm text-slate-300">
                    <LayoutDashboard size={16} /> My Bookings
                  </Link>
                  <button
                    onClick={() => { dispatch(logout()); setMenuOpen(false); navigate('/'); }}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-400"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </>
              ) : (
                <div className="flex gap-3 px-4">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-outline text-sm py-2 flex-1 text-center">Sign In</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary text-sm py-2 flex-1 text-center">Register</Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
