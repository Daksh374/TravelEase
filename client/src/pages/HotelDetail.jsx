import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedItem, setSelectedRoom, setCheckIn, setCheckOut, setTotalAmount } from '../store/bookingSlice';
import api from '../services/api';
import Loader from '../components/common/Loader';
import { MapPin, Star, Wifi, Coffee, ParkingSquare, Waves, Dumbbell, ArrowLeft, Check, Shield, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const amenityIcon = (a) => {
  const icons = { 'Wi-Fi': <Wifi size={14} />, 'Pool': <Waves size={14} />, 'Gym': <Dumbbell size={14} />, 'Parking': <ParkingSquare size={14} />, 'Restaurant': <Coffee size={14} /> };
  return icons[a] || null;
};

const HotelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedRoom, checkIn, checkOut } = useSelector((s) => s.booking);
  const { user } = useSelector((s) => s.auth);
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/hotels/${id}`)
      .then(({ data }) => { setHotel(data.data); dispatch(setSelectedItem(data.data)); })
      .catch(() => toast.error('Failed to load hotel'))
      .finally(() => setLoading(false));
  }, [id]);

  const nights = checkIn && checkOut
    ? Math.max(1, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)))
    : 1;

  const selectedRoomData = hotel?.rooms?.find((r) => r.type === selectedRoom);
  const totalCost = selectedRoomData ? selectedRoomData.price * nights : 0;

  const handleBook = () => {
    if (!user) { toast.error('Please login to book'); navigate('/login'); return; }
    if (!selectedRoom) { toast.error('Please select a room type'); return; }
    if (!checkIn || !checkOut) { toast.error('Please select check-in and check-out dates'); return; }
    dispatch(setTotalAmount(totalCost));
    navigate('/checkout');
  };

  if (loading) return <Loader text="Loading hotel details..." />;
  if (!hotel) return <div className="text-center py-20 text-slate-400">Hotel not found.</div>;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft size={18} /> Back to results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Hotel Hero */}
          <div className="card overflow-hidden">
            <div className="h-64 bg-gradient-to-br from-[#1A56DB]/20 via-[#1E293B] to-[#FF6B35]/20 flex items-center justify-center">
              <div className="text-9xl">🏨</div>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className={`badge px-2.5 py-1 text-xs ${hotel.category === 'Luxury' ? 'bg-amber-400/15 text-amber-400' : 'bg-slate-400/15 text-slate-400'}`}>
                      {hotel.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-amber-400 text-amber-400" />
                      <span className="text-amber-400 font-semibold">{hotel.rating}</span>
                      <span className="text-slate-500 text-sm">({hotel.reviewCount} reviews)</span>
                    </div>
                  </div>
                  <h1 className="text-3xl font-black text-white">{hotel.name}</h1>
                  <div className="flex items-center gap-1 mt-2">
                    <MapPin size={15} className="text-slate-500" />
                    <p className="text-slate-400">{hotel.address || `${hotel.city}, ${hotel.country}`}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-white">₹{hotel.pricePerNight?.toLocaleString()}</p>
                  <p className="text-slate-400 text-sm">per night</p>
                </div>
              </div>

              {hotel.description && (
                <p className="text-slate-400 text-sm leading-relaxed mt-4 pt-4 border-t border-[#334155]">
                  {hotel.description}
                </p>
              )}
            </div>
          </div>

          {/* Amenities */}
          {hotel.amenities?.length > 0 && (
            <div className="card p-6">
              <h2 className="text-xl font-bold text-white mb-4">Hotel Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {hotel.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 p-3 bg-[#334155]/30 rounded-xl">
                    <div className="text-[#1A56DB]">{amenityIcon(a) || <Check size={14} />}</div>
                    <span className="text-slate-300 text-sm font-medium">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Room Selection */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-white mb-2">Choose Your Room</h2>
            <p className="text-slate-400 text-sm mb-5">All rooms include free breakfast. Free cancellation available.</p>
            <div className="space-y-4">
              {hotel.rooms?.map((room) => (
                <button
                  key={room.type}
                  onClick={() => dispatch(setSelectedRoom(selectedRoom === room.type ? null : room.type))}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all ${
                    selectedRoom === room.type
                      ? 'border-[#1A56DB] bg-[#1A56DB]/10 shadow-lg shadow-blue-500/20'
                      : 'border-[#334155] hover:border-[#1A56DB]/50 bg-[#334155]/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-bold text-white text-lg">{room.type} Room</h3>
                        <span className="badge bg-[#334155]/60 text-slate-400 text-xs">
                          Up to {room.capacity} guests
                        </span>
                        <span className={`badge text-xs ${room.available > 3 ? 'bg-emerald-400/10 text-emerald-400' : 'bg-amber-400/10 text-amber-400'}`}>
                          {room.available} left
                        </span>
                      </div>
                      {room.amenities?.length > 0 && (
                        <div className="flex gap-2 flex-wrap">
                          {room.amenities.map((a) => (
                            <span key={a} className="text-xs text-slate-500 flex items-center gap-1">
                              <Check size={10} className="text-emerald-400" /> {a}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-2xl font-black text-white">₹{room.price?.toLocaleString()}</p>
                      <p className="text-xs text-slate-500">per night</p>
                    </div>
                  </div>
                  {selectedRoom === room.type && (
                    <div className="mt-3 pt-3 border-t border-[#1A56DB]/30 flex items-center gap-2 text-[#1A56DB] text-sm font-semibold">
                      <Check size={16} /> Room selected
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Check-In/Out info */}
          <div className="card p-5">
            <div className="flex gap-6 flex-wrap">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Calendar size={16} className="text-[#1A56DB]" />
                <span>Check-in: <strong className="text-white">{hotel.checkIn}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Calendar size={16} className="text-[#FF6B35]" />
                <span>Check-out: <strong className="text-white">{hotel.checkOut}</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20 space-y-5">
            <h3 className="text-xl font-bold text-white">Booking Summary</h3>

            <div className="space-y-3">
              <div>
                <label className="label">Check-In Date</label>
                <input type="date" className="input-field" min={today}
                  value={checkIn} onChange={(e) => dispatch(setCheckIn(e.target.value))} />
              </div>
              <div>
                <label className="label">Check-Out Date</label>
                <input type="date" className="input-field" min={checkIn || today}
                  value={checkOut} onChange={(e) => dispatch(setCheckOut(e.target.value))} />
              </div>
            </div>

            {selectedRoomData && (
              <div className="space-y-3 pt-3 border-t border-[#334155]">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Room</span>
                  <span className="text-white">{selectedRoomData.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Nights</span>
                  <span className="text-white">{nights}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Rate</span>
                  <span className="text-white">₹{selectedRoomData.price?.toLocaleString()}/night</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#334155]">
                  <span className="font-semibold text-white">Total</span>
                  <span className="text-2xl font-black text-[#FF6B35]">₹{totalCost?.toLocaleString()}</span>
                </div>
              </div>
            )}

            <button onClick={handleBook} className="btn-accent w-full flex items-center justify-center gap-2">
              <Check size={18} />
              {selectedRoom ? 'Book Now' : 'Select a Room'}
            </button>

            <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
              <Shield size={13} className="text-emerald-400" />
              Free cancellation · Secure payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetail;
