import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/common/Loader';
import { CheckCircle, Download, Plane, Hotel, Bus, Calendar, Hash, ArrowRight } from 'lucide-react';

const typeConfig = {
  flight: { icon: <Plane size={20} />, color: 'text-[#1A56DB]', bg: 'bg-[#1A56DB]/10' },
  hotel: { icon: <Hotel size={20} />, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  bus: { icon: <Bus size={20} />, color: 'text-[#FF6B35]', bg: 'bg-[#FF6B35]/10' },
};

const BookingConfirmation = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/bookings/${id}`)
      .then(({ data }) => setBooking(data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader text="Loading booking details..." />;
  if (!booking) return <div className="text-center py-20 text-slate-400">Booking not found.</div>;

  const config = typeConfig[booking.type] || typeConfig.flight;
  const snap = booking.itemSnapshot || {};

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Success Animation */}
      <div className="text-center mb-10">
        <div className="relative inline-flex">
          <div className="w-28 h-28 bg-emerald-400/10 rounded-full flex items-center justify-center border-2 border-emerald-400/30 animate-pulse">
            <CheckCircle size={56} className="text-emerald-400" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-base animate-bounce">🎉</div>
        </div>
        <h1 className="text-4xl font-black text-white mt-6 mb-2">Booking Confirmed!</h1>
        <p className="text-slate-400 text-lg">Your trip is all set. Have a wonderful journey!</p>
      </div>

      {/* Booking Card */}
      <div className="card p-8 mb-6">
        {/* Ref + Status */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6 pb-6 border-b border-[#334155]">
          <div>
            <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider">Booking Reference</p>
            <div className="flex items-center gap-2">
              <Hash size={18} className="text-[#1A56DB]" />
              <p className="text-2xl font-black text-white font-mono">{booking.bookingRef}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`badge px-3 py-1.5 text-sm font-semibold ${
              booking.status === 'confirmed' ? 'bg-emerald-400/15 text-emerald-400' :
              booking.status === 'pending' ? 'bg-amber-400/15 text-amber-400' :
              'bg-red-400/15 text-red-400'
            }`}>
              {booking.status.toUpperCase()}
            </span>
            <span className={`badge px-3 py-1.5 text-sm font-semibold ${
              booking.paymentStatus === 'paid' ? 'bg-emerald-400/15 text-emerald-400' : 'bg-amber-400/15 text-amber-400'
            }`}>
              Payment: {booking.paymentStatus.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Trip Details */}
        <div className={`${config.bg} rounded-2xl p-5 mb-6`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`${config.color}`}>{config.icon}</div>
            <div>
              <p className={`font-bold ${config.color} capitalize`}>{booking.type} Booking</p>
              <p className="text-sm text-slate-400">
                {snap.airline || snap.name || snap.operator}
                {snap.flightNumber && ` · ${snap.flightNumber}`}
              </p>
            </div>
          </div>

          {booking.type !== 'hotel' && (
            <div className="flex items-center gap-4">
              <div>
                <p className="text-2xl font-black text-white">{snap.departureTime}</p>
                <p className="text-sm text-slate-400">{snap.from || snap.fromCode}</p>
              </div>
              <ArrowRight size={20} className="text-slate-500 flex-shrink-0" />
              <div>
                <p className="text-2xl font-black text-white">{snap.arrivalTime}</p>
                <p className="text-sm text-slate-400">{snap.to || snap.toCode}</p>
              </div>
            </div>
          )}

          {booking.type === 'hotel' && (
            <div>
              <p className="text-lg font-bold text-white">{snap.name}</p>
              <p className="text-sm text-slate-400 mt-1">{snap.city}, {snap.country}</p>
              {booking.selectedRoom && <p className="text-sm mt-2 text-slate-300">Room: {booking.selectedRoom}</p>}
            </div>
          )}
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { label: 'Travel Date', value: booking.travelDate || snap.departureDate || 'N/A', icon: Calendar },
            ...(booking.selectedSeats?.length > 0 ? [{ label: 'Seats', value: booking.selectedSeats.join(', '), icon: null }] : []),
            ...(booking.checkIn ? [{ label: 'Check-in', value: booking.checkIn, icon: Calendar }] : []),
            ...(booking.checkOut ? [{ label: 'Check-out', value: booking.checkOut, icon: Calendar }] : []),
            { label: 'Total Paid', value: `₹${booking.totalAmount?.toLocaleString()}`, icon: null, highlight: true },
          ].map((item, i) => (
            <div key={i} className="bg-[#334155]/30 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider">{item.label}</p>
              <p className={`font-bold text-sm ${item.highlight ? 'text-[#FF6B35] text-lg' : 'text-white'}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/dashboard" className="btn-primary flex-1 text-center flex items-center justify-center gap-2">
          View My Bookings
        </Link>
        <button
          onClick={() => window.print()}
          className="btn-outline flex-1 flex items-center justify-center gap-2"
        >
          <Download size={18} /> Download Ticket
        </button>
        <Link to="/" className="btn-outline flex-1 text-center flex items-center justify-center gap-2">
          Book Another Trip
        </Link>
      </div>

      {/* Email Note */}
      <p className="text-center text-slate-500 text-sm mt-6">
        A confirmation has been sent to your registered email address.
      </p>
    </div>
  );
};

export default BookingConfirmation;
