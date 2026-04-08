import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedItem, toggleSeat, setTotalAmount } from '../store/bookingSlice';
import api from '../services/api';
import Loader from '../components/common/Loader';
import { PlaneTakeoff, Clock, Users, Star, Wifi, Coffee, Check, ArrowLeft, Zap, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

const SeatMap = ({ seats, selected, onToggle, price }) => {
  const rows = {};
  seats.forEach((s) => {
    const row = s.seatNumber.replace(/[A-Z]$/i, '');
    if (!rows[row]) rows[row] = [];
    rows[row].push(s);
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-4 justify-center text-xs flex-wrap">
        {[
          { color: 'bg-[#334155]', label: 'Available' },
          { color: 'bg-[#1A56DB]', label: 'Selected' },
          { color: 'bg-[#EF4444]/40', label: 'Booked' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`w-5 h-5 rounded-md ${color}`} />
            <span className="text-slate-400">{label}</span>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="flex items-center gap-1 mb-3 justify-center">
            <div className="w-20" />
            {['A', 'B', 'C', '', 'D', 'E', 'F'].map((l, i) => (
              <div key={i} className={`w-9 text-center text-xs text-slate-500 font-bold ${l === '' ? 'w-4' : ''}`}>{l}</div>
            ))}
          </div>
          {Object.entries(rows).map(([row, rowSeats]) => (
            <div key={row} className="flex items-center gap-1 mb-1 justify-center">
              <div className="w-20 text-right text-xs text-slate-500 pr-2 font-medium">Row {row}</div>
              {['A', 'B', 'C'].map((col) => {
                const seat = rowSeats.find((s) => s.seatNumber === `${row}${col}`);
                return seat ? (
                  <button
                    key={col}
                    disabled={seat.isBooked}
                    onClick={() => onToggle(seat.seatNumber)}
                    className={`w-9 h-9 rounded-lg text-xs font-bold transition-all border ${
                      seat.isBooked
                        ? 'bg-red-500/20 border-red-500/30 text-red-400 cursor-not-allowed'
                        : selected.includes(seat.seatNumber)
                        ? 'bg-[#1A56DB] border-[#1A56DB] text-white shadow-lg shadow-blue-500/30 scale-105'
                        : 'bg-[#334155] border-[#334155] text-slate-400 hover:bg-[#1A56DB]/30 hover:border-[#1A56DB]/60'
                    }`}
                  >
                    {col}
                  </button>
                ) : <div key={col} className="w-9 h-9" />;
              })}
              <div className="w-4" />
              {['D', 'E', 'F'].map((col) => {
                const seat = rowSeats.find((s) => s.seatNumber === `${row}${col}`);
                return seat ? (
                  <button
                    key={col}
                    disabled={seat.isBooked}
                    onClick={() => onToggle(seat.seatNumber)}
                    className={`w-9 h-9 rounded-lg text-xs font-bold transition-all border ${
                      seat.isBooked
                        ? 'bg-red-500/20 border-red-500/30 text-red-400 cursor-not-allowed'
                        : selected.includes(seat.seatNumber)
                        ? 'bg-[#1A56DB] border-[#1A56DB] text-white shadow-lg shadow-blue-500/30 scale-105'
                        : 'bg-[#334155] border-[#334155] text-slate-400 hover:bg-[#1A56DB]/30 hover:border-[#1A56DB]/60'
                    }`}
                  >
                    {col}
                  </button>
                ) : <div key={col} className="w-9 h-9" />;
              })}
            </div>
          ))}
        </div>
      </div>

      {selected.length > 0 && (
        <div className="mt-4 p-4 bg-[#1A56DB]/10 border border-[#1A56DB]/30 rounded-xl text-center">
          <p className="text-[#1A56DB] font-semibold">
            {selected.length} seat(s) selected — ₹{(selected.length * price).toLocaleString()}
          </p>
          <p className="text-xs text-slate-400 mt-1">Seats: {selected.join(', ')}</p>
        </div>
      )}
    </div>
  );
};

const FlightDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedSeats } = useSelector((s) => s.booking);
  const { user } = useSelector((s) => s.auth);
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/flights/${id}`)
      .then(({ data }) => { setFlight(data.data); dispatch(setSelectedItem(data.data)); })
      .catch(() => toast.error('Failed to load flight'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = () => {
    if (!user) { toast.error('Please login to book'); navigate('/login'); return; }
    if (selectedSeats.length === 0) { toast.error('Please select at least one seat'); return; }
    const total = selectedSeats.length * flight.price;
    dispatch(setTotalAmount(total));
    navigate('/checkout');
  };

  if (loading) return <Loader text="Loading flight details..." />;
  if (!flight) return <div className="text-center py-20 text-slate-400">Flight not found.</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft size={18} /> Back to results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="card p-6">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#1A56DB]/20 to-[#FF6B35]/20 rounded-2xl flex items-center justify-center border border-[#334155]">
                  <PlaneTakeoff size={28} className="text-[#1A56DB]" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">{flight.airline}</h1>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-slate-400 text-sm">{flight.flightNumber}</span>
                    <span className="text-slate-400 text-sm">·</span>
                    <span className="text-slate-400 text-sm">{flight.class}</span>
                    <div className="flex items-center gap-1">
                      <Star size={13} className="fill-amber-400 text-amber-400" />
                      <span className="text-amber-400 text-sm">{flight.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              <span className={`badge px-3 py-1.5 ${flight.refundable ? 'bg-emerald-400/10 text-emerald-400' : 'bg-slate-400/10 text-slate-400'}`}>
                {flight.refundable ? '✓ Refundable' : 'Non-Refundable'}
              </span>
            </div>

            {/* Route */}
            <div className="flex items-center justify-between py-6 border-y border-[#334155] mb-4">
              <div>
                <p className="text-4xl font-black text-white">{flight.departureTime}</p>
                <p className="text-2xl font-bold text-slate-300">{flight.fromCode}</p>
                <p className="text-sm text-slate-400 mt-1">{flight.from}</p>
                <p className="text-xs text-slate-500">{flight.departureDate}</p>
              </div>
              <div className="flex-1 px-6 text-center">
                <p className="text-sm text-slate-400 mb-2">{flight.duration}</p>
                <div className="relative flex items-center gap-1">
                  <div className="flex-1 h-px bg-gradient-to-r from-[#334155] to-[#1A56DB]" />
                  <PlaneTakeoff size={20} className="text-[#1A56DB]" />
                  <div className="flex-1 h-px bg-gradient-to-r from-[#1A56DB] to-[#334155]" />
                </div>
                <span className={`text-xs px-3 py-1 rounded-full mt-2 inline-block font-medium ${flight.stops === 0 ? 'bg-emerald-400/10 text-emerald-400' : 'bg-amber-400/10 text-amber-400'}`}>
                  {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop`}
                </span>
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-white">{flight.arrivalTime}</p>
                <p className="text-2xl font-bold text-slate-300">{flight.toCode}</p>
                <p className="text-sm text-slate-400 mt-1">{flight.to}</p>
              </div>
            </div>

            {/* Amenities */}
            {flight.amenities?.length > 0 && (
              <div className="flex gap-3 flex-wrap">
                {flight.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 px-4 py-2 bg-[#334155]/50 rounded-xl text-sm text-slate-300">
                    {a === 'Wi-Fi' ? <Wifi size={15} /> : a === 'Meal' ? <Coffee size={15} /> : <Zap size={15} />}
                    {a}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Seat Selection */}
          {flight.seats?.length > 0 && (
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-6">
                <Users size={20} className="text-[#1A56DB]" />
                <h2 className="text-xl font-bold text-white">Select Seats</h2>
                <span className="text-sm text-slate-400 ml-auto">
                  {flight.seats.filter(s => !s.isBooked).length} seats available
                </span>
              </div>
              <SeatMap
                seats={flight.seats}
                selected={selectedSeats}
                onToggle={(seat) => dispatch(toggleSeat(seat))}
                price={flight.price}
              />
            </div>
          )}
        </div>

        {/* Booking Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20 space-y-5">
            <h3 className="text-xl font-bold text-white">Booking Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Route</span>
                <span className="text-white font-medium">{flight.fromCode} → {flight.toCode}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Date</span>
                <span className="text-white">{flight.departureDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Class</span>
                <span className="text-white">{flight.class}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Base Price</span>
                <span className="text-white">₹{flight.price?.toLocaleString()}/seat</span>
              </div>
              {selectedSeats.length > 0 && (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Seats</span>
                    <span className="text-white">{selectedSeats.join(', ')}</span>
                  </div>
                  <div className="border-t border-[#334155] pt-3 flex justify-between">
                    <span className="font-semibold text-white">Total</span>
                    <span className="text-xl font-black text-[#FF6B35]">₹{(selectedSeats.length * flight.price)?.toLocaleString()}</span>
                  </div>
                </>
              )}
            </div>

            <button onClick={handleBook} className="btn-accent w-full flex items-center justify-center gap-2">
              <Check size={18} />
              {selectedSeats.length > 0 ? `Book ${selectedSeats.length} Seat(s)` : 'Select Seats First'}
            </button>

            <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
              <Shield size={13} className="text-emerald-400" />
              Secure payment via Razorpay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetail;
