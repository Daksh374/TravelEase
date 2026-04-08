import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';
import Loader from '../components/common/Loader';
import toast from 'react-hot-toast';
import { Plane, Hotel, Bus, CalendarDays, Hash, XCircle, CheckCircle2, Clock, ChevronRight, LayoutDashboard } from 'lucide-react';

const typeIcon = {
  flight: <Plane size={20} className="text-[#1A56DB]" />,
  hotel: <Hotel size={20} className="text-purple-400" />,
  bus: <Bus size={20} className="text-[#FF6B35]" />,
};

const statusConfig = {
  confirmed: { label: 'Confirmed', icon: CheckCircle2, cls: 'text-emerald-400 bg-emerald-400/10' },
  pending: { label: 'Pending', icon: Clock, cls: 'text-amber-400 bg-amber-400/10' },
  cancelled: { label: 'Cancelled', icon: XCircle, cls: 'text-red-400 bg-red-400/10' },
};

const BookingCard = ({ booking, onCancel }) => {
  const sc = statusConfig[booking.status] || statusConfig.pending;
  const StatusIcon = sc.icon;
  const snap = booking.itemSnapshot || {};

  return (
    <div className={`card p-5 transition-all ${booking.status === 'cancelled' ? 'opacity-60' : 'hover:border-[#1A56DB]/30'}`}>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Type icon + info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 bg-[#334155]/50 rounded-xl flex items-center justify-center flex-shrink-0">
            {typeIcon[booking.type]}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className={`badge text-xs px-2 py-0.5 font-semibold ${sc.cls}`}>
                <StatusIcon size={10} className="inline mr-1" />{sc.label}
              </span>
              <span className="text-xs text-slate-500 capitalize">{booking.type}</span>
            </div>
            <p className="font-bold text-white truncate">
              {snap.airline || snap.name || snap.operator || 'N/A'}
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
              {snap.from && snap.to && (
                <span className="flex items-center gap-1">
                  <Plane size={10} /> {snap.from} → {snap.to}
                </span>
              )}
              {snap.city && <span className="flex items-center gap-1"><Hotel size={10} /> {snap.city}</span>}
              <span className="flex items-center gap-1">
                <CalendarDays size={10} /> {booking.travelDate || 'N/A'}
              </span>
            </div>
          </div>
        </div>

        {/* Ref + Amount */}
        <div className="flex items-center sm:items-end gap-4 justify-between sm:flex-col">
          <div className="text-right">
            <p className="text-xl font-black text-white">₹{booking.totalAmount?.toLocaleString()}</p>
            <p className={`text-xs font-medium ${booking.paymentStatus === 'paid' ? 'text-emerald-400' : 'text-amber-400'}`}>
              {booking.paymentStatus}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link to={`/booking-confirmation/${booking._id}`}
              className="flex items-center gap-1 text-xs text-[#1A56DB] hover:underline">
              <Hash size={11} />{booking.bookingRef}
            </Link>
          </div>
        </div>

        {/* Cancel */}
        {booking.status !== 'cancelled' && (
          <button
            onClick={() => onCancel(booking._id)}
            className="text-xs text-red-400 hover:text-red-300 border border-red-400/30 hover:border-red-400/60 px-3 py-2 rounded-lg transition-all flex-shrink-0"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useSelector((s) => s.auth);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    api.get('/bookings/my')
      .then(({ data }) => setBookings(data.data))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await api.put(`/bookings/${id}/cancel`);
      setBookings((prev) => prev.map((b) => b._id === id ? { ...b, status: 'cancelled' } : b));
      toast.success('Booking cancelled');
    } catch {
      toast.error('Failed to cancel booking');
    }
  };

  const filtered = bookings.filter((b) => {
    if (tab === 'all') return true;
    if (tab === 'upcoming') return b.status === 'confirmed';
    if (tab === 'cancelled') return b.status === 'cancelled';
    return true;
  });

  const tabs = [
    { id: 'all', label: 'All', count: bookings.length },
    { id: 'upcoming', label: 'Confirmed', count: bookings.filter(b => b.status === 'confirmed').length },
    { id: 'cancelled', label: 'Cancelled', count: bookings.filter(b => b.status === 'cancelled').length },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-2xl flex items-center justify-center text-2xl font-black text-white flex-shrink-0">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <h1 className="text-3xl font-black text-white">My Dashboard</h1>
          <p className="text-slate-400">{user?.email}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Bookings', value: bookings.length, icon: LayoutDashboard, color: 'text-[#1A56DB]', bg: 'bg-[#1A56DB]/10' },
          { label: 'Confirmed', value: bookings.filter(b => b.status === 'confirmed').length, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
          { label: 'Total Spent', value: `₹${bookings.filter(b => b.paymentStatus === 'paid').reduce((s, b) => s + b.totalAmount, 0).toLocaleString()}`, icon: Hash, color: 'text-[#FF6B35]', bg: 'bg-[#FF6B35]/10' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="card p-5">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <p className="text-2xl font-black text-white">{value}</p>
            <p className="text-xs text-slate-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-[#334155] pb-1">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg transition-all border-b-2 -mb-px ${
              tab === t.id ? 'border-[#1A56DB] text-[#1A56DB]' : 'border-transparent text-slate-400 hover:text-white'
            }`}>
            {t.label}
            <span className={`badge text-xs px-2 ${tab === t.id ? 'bg-[#1A56DB]/20 text-[#1A56DB]' : 'bg-[#334155] text-slate-400'}`}>
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* Bookings */}
      {loading ? (
        <Loader text="Loading your bookings..." />
      ) : filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <LayoutDashboard size={48} className="text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No bookings found</h3>
          <p className="text-slate-400 mb-6">Ready to start your next adventure?</p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            Explore Trips <ChevronRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((b) => <BookingCard key={b._id} booking={b} onCancel={handleCancel} />)}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
