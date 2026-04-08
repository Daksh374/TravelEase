import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedItem, toggleSeat, setTotalAmount } from '../store/bookingSlice';
import api from '../services/api';
import Loader from '../components/common/Loader';
import { Bus, Clock, Star, ArrowLeft, Check, Shield, Wifi, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const BusSeatMap = ({ seats, selected, onToggle }) => {
  const rows = [];
  for (let i = 0; i < seats.length; i += 4) rows.push(seats.slice(i, i + 4));

  return (
    <div className="space-y-4">
      <div className="flex gap-4 justify-center text-xs flex-wrap">
        {[
          { color: 'bg-[#334155]', label: 'Available' },
          { color: 'bg-[#FF6B35]', label: 'Selected' },
          { color: 'bg-red-500/30', label: 'Booked' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`w-5 h-5 rounded-md ${color}`} />
            <span className="text-slate-400">{label}</span>
          </div>
        ))}
      </div>

      {/* Driver area */}
      <div className="flex justify-end mb-2">
        <div className="px-4 py-2 bg-[#334155]/50 rounded-xl text-xs text-slate-400">🚌 Driver</div>
      </div>

      <div className="space-y-2 max-w-xs mx-auto">
        {rows.map((row, ri) => (
          <div key={ri} className="flex items-center gap-2">
            {row.slice(0, 2).map((seat) => (
              <button key={seat.seatNumber}
                disabled={seat.isBooked}
                onClick={() => onToggle(seat.seatNumber)}
                className={`flex-1 h-10 rounded-xl text-xs font-bold border transition-all ${
                  seat.isBooked
                    ? 'bg-red-500/20 border-red-500/30 text-red-400 cursor-not-allowed'
                    : selected.includes(seat.seatNumber)
                    ? 'bg-[#FF6B35] border-[#FF6B35] text-white shadow-lg shadow-orange-500/30'
                    : 'bg-[#334155] border-[#334155] text-slate-400 hover:bg-[#FF6B35]/30 hover:border-[#FF6B35]/50'
                }`}>
                {seat.seatNumber}
              </button>
            ))}
            <div className="w-6 border-l border-[#334155] h-10 flex items-center justify-center">
              <div className="w-px h-4 bg-[#334155]" />
            </div>
            {row.slice(2, 4).map((seat) => (
              <button key={seat.seatNumber}
                disabled={seat.isBooked}
                onClick={() => onToggle(seat.seatNumber)}
                className={`flex-1 h-10 rounded-xl text-xs font-bold border transition-all ${
                  seat.isBooked
                    ? 'bg-red-500/20 border-red-500/30 text-red-400 cursor-not-allowed'
                    : selected.includes(seat.seatNumber)
                    ? 'bg-[#FF6B35] border-[#FF6B35] text-white shadow-lg shadow-orange-500/30'
                    : 'bg-[#334155] border-[#334155] text-slate-400 hover:bg-[#FF6B35]/30 hover:border-[#FF6B35]/50'
                }`}>
                {seat.seatNumber}
              </button>
            ))}
          </div>
        ))}
      </div>

      {selected.length > 0 && (
        <div className="mt-4 p-4 bg-[#FF6B35]/10 border border-[#FF6B35]/30 rounded-xl text-center">
          <p className="text-[#FF6B35] font-semibold">
            {selected.length} seat(s) selected — Seats: {selected.join(', ')}
          </p>
        </div>
      )}
    </div>
  );
};

const BusDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedSeats } = useSelector((s) => s.booking);
  const { user } = useSelector((s) => s.auth);
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/buses/${id}`)
      .then(({ data }) => { setBus(data.data); dispatch(setSelectedItem(data.data)); })
      .catch(() => toast.error('Failed to load bus'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = () => {
    if (!user) { toast.error('Please login to book'); navigate('/login'); return; }
    if (selectedSeats.length === 0) { toast.error('Please select at least one seat'); return; }
    dispatch(setTotalAmount(selectedSeats.length * bus.price));
    navigate('/checkout');
  };

  if (loading) return <Loader text="Loading bus details..." />;
  if (!bus) return <div className="text-center py-20 text-slate-400">Bus not found.</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft size={18} /> Back to results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="card p-6">
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF6B35]/20 to-[#1A56DB]/20 rounded-2xl flex items-center justify-center border border-[#334155]">
                <Bus size={28} className="text-[#FF6B35]" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-white">{bus.operator}</h1>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className={`badge px-3 py-1 text-xs font-medium ${
                    bus.busType === 'Sleeper' ? 'bg-purple-400/10 text-purple-400' : 'bg-blue-400/10 text-blue-400'
                  }`}>{bus.busType}</span>
                  <span className="text-slate-400 text-sm">{bus.busNumber}</span>
                  <div className="flex items-center gap-1">
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    <span className="text-amber-400 text-sm">{bus.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Route */}
            <div className="flex items-center justify-between py-6 border-y border-[#334155] mb-4">
              <div>
                <p className="text-4xl font-black text-white">{bus.departureTime}</p>
                <p className="text-slate-400 mt-1">{bus.from}</p>
                <p className="text-xs text-slate-500">{bus.departureDate}</p>
              </div>
              <div className="flex-1 px-6 text-center">
                <p className="text-sm text-slate-400 mb-2">{bus.duration}</p>
                <div className="flex items-center gap-1">
                  <div className="flex-1 h-px bg-gradient-to-r from-[#334155] to-[#FF6B35]" />
                  <Bus size={18} className="text-[#FF6B35]" />
                  <div className="flex-1 h-px bg-gradient-to-r from-[#FF6B35] to-[#334155]" />
                </div>
                <div className="flex items-center gap-1 justify-center mt-2 text-xs text-slate-500">
                  <Clock size={11} />
                  {bus.duration}
                </div>
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-white">{bus.arrivalTime}</p>
                <p className="text-slate-400 mt-1">{bus.to}</p>
              </div>
            </div>

            {bus.amenities?.length > 0 && (
              <div className="flex gap-3 flex-wrap">
                {bus.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 px-4 py-2 bg-[#334155]/50 rounded-xl text-sm text-slate-300">
                    {a === 'Wifi' ? <Wifi size={14} /> : <Zap size={14} />}
                    {a}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Seat Map */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Bus size={20} className="text-[#FF6B35]" />
                <h2 className="text-xl font-bold text-white">Select Seats</h2>
              </div>
              <span className="text-sm text-slate-400">
                {bus.seats?.filter(s => !s.isBooked).length} available
              </span>
            </div>
            <BusSeatMap
              seats={bus.seats || []}
              selected={selectedSeats}
              onToggle={(s) => dispatch(toggleSeat(s))}
            />
          </div>
        </div>

        {/* Booking Sidebar */}
        <div>
          <div className="card p-6 sticky top-20 space-y-4">
            <h3 className="text-xl font-bold text-white">Booking Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Route</span>
                <span className="text-white">{bus.from} → {bus.to}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Date</span>
                <span className="text-white">{bus.departureDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Bus Type</span>
                <span className="text-white">{bus.busType}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Price/Seat</span>
                <span className="text-white">₹{bus.price?.toLocaleString()}</span>
              </div>
              {selectedSeats.length > 0 && (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Seats</span>
                    <span className="text-white">{selectedSeats.join(', ')}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#334155]">
                    <span className="font-semibold text-white">Total</span>
                    <span className="text-2xl font-black text-[#FF6B35]">₹{(selectedSeats.length * bus.price)?.toLocaleString()}</span>
                  </div>
                </>
              )}
            </div>

            <button onClick={handleBook} className="btn-accent w-full flex items-center justify-center gap-2">
              <Check size={18} />
              {selectedSeats.length > 0 ? `Book ${selectedSeats.length} Seat(s)` : 'Select Seats First'}
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
              <Shield size={13} className="text-emerald-400" /> Secure Razorpay payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusDetail;
