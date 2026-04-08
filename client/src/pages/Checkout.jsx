import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentBooking, clearBooking } from '../store/bookingSlice';
import api from '../services/api';
import toast from 'react-hot-toast';
import { CreditCard, Shield, User, Phone, Mail, Plane, Hotel, Bus, AlertCircle, Loader2 } from 'lucide-react';

const typeIcon = { flight: <Plane size={18} className="text-[#1A56DB]" />, hotel: <Hotel size={18} className="text-[#1A56DB]" />, bus: <Bus size={18} className="text-[#FF6B35]" /> };

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedItem, selectedSeats, selectedRoom, checkIn, checkOut, totalAmount, travelers } = useSelector((s) => s.booking);
  const { user } = useSelector((s) => s.auth);
  const [payLoading, setPayLoading] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '' });

  if (!selectedItem || totalAmount === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <AlertCircle size={56} className="text-slate-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-3">No booking in progress</h2>
        <p className="text-slate-400 mb-8">Please search and select a flight, hotel, or bus first.</p>
        <button onClick={() => navigate('/')} className="btn-primary">Back to Home</button>
      </div>
    );
  }

  const bookingType = selectedItem.flightNumber ? 'flight' : selectedItem.operator ? 'bus' : 'hotel';

  const handleRazorpay = async () => {
    if (!form.name || !form.email || !form.phone) {
      toast.error('Please fill in all traveler details');
      return;
    }
    setPayLoading(true);
    try {
      // 1. Create booking record
      const bookingPayload = {
        type: bookingType,
        itemId: selectedItem._id,
        selectedSeats,
        selectedRoom,
        checkIn,
        checkOut,
        travelers,
        totalAmount,
        travelDate: selectedItem.departureDate || checkIn,
      };
      const { data: bookingData } = await api.post('/bookings', bookingPayload);
      const booking = bookingData.data;
      dispatch(setCurrentBooking(booking));

      // 2. Create Razorpay order
      const { data: orderData } = await api.post('/payments/create-order', {
        amount: totalAmount,
        bookingId: booking._id,
      });

      if (!window.Razorpay) {
        // Simulate payment if Razorpay not loaded
        toast.loading('Processing payment...', { id: 'pay' });
        await new Promise(r => setTimeout(r, 1500));
        toast.dismiss('pay');
        await api.post('/payments/verify', {
          razorpay_order_id: orderData.order?.id || 'demo_order',
          razorpay_payment_id: 'demo_payment_' + Date.now(),
          razorpay_signature: 'demo',
          bookingId: booking._id,
        }).catch(() => {});
        toast.success('Booking confirmed! (Demo mode)');
        dispatch(clearBooking());
        navigate(`/booking-confirmation/${booking._id}`);
        return;
      }

      // 3. Open Razorpay checkout
      const rzpOptions = {
        key: orderData.key,
        amount: orderData.order.amount,
        currency: 'INR',
        name: 'TravelEase',
        description: `${bookingType.charAt(0).toUpperCase() + bookingType.slice(1)} Booking`,
        order_id: orderData.order.id,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#1A56DB' },
        handler: async (response) => {
          try {
            await api.post('/payments/verify', {
              ...response,
              bookingId: booking._id,
            });
            toast.success('Payment successful! 🎉');
            dispatch(clearBooking());
            navigate(`/booking-confirmation/${booking._id}`);
          } catch {
            toast.error('Payment verification failed');
          }
        },
        modal: { ondismiss: () => setPayLoading(false) },
      };

      const rzp = new window.Razorpay(rzpOptions);
      rzp.open();

    } catch (err) {
      const msg = err.response?.data?.message || 'Booking failed. Please try again.';
      if (msg.includes('not configured')) {
        toast.error('Payment gateway not configured. Check .env file.', { duration: 5000 });
      } else {
        toast.error(msg);
      }
    } finally {
      setPayLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-black text-white mb-8">Complete Your Booking</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Traveler Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-6">
              <User size={20} className="text-[#1A56DB]" />
              <h2 className="text-xl font-bold text-white">Traveler Details</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="label"><User size={12} className="inline" /> Full Name</label>
                <input className="input-field" placeholder="John Doe"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="label"><Mail size={12} className="inline" /> Email</label>
                <input type="email" className="input-field" placeholder="john@example.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="label"><Phone size={12} className="inline" /> Phone</label>
                <input type="tel" className="input-field" placeholder="+91 98765 43210"
                  value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard size={20} className="text-[#1A56DB]" />
              <h2 className="text-xl font-bold text-white">Payment</h2>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-xl mb-4">
              <Shield size={20} className="text-emerald-400 flex-shrink-0" />
              <p className="text-sm text-slate-400">
                Payments are securely processed via <strong className="text-white">Razorpay</strong>. Your card information is never stored.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {['💳 Credit/Debit', '📱 UPI', '🏦 Net Banking', '💰 Wallets'].map((m) => (
                <div key={m} className="px-4 py-2 bg-[#334155]/40 rounded-xl text-sm text-slate-400">{m}</div>
              ))}
            </div>
          </div>

          {/* Note about .env */}
          <div className="flex items-start gap-3 p-4 bg-amber-400/5 border border-amber-400/20 rounded-xl">
            <AlertCircle size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-200/80">
              <strong>Note:</strong> Razorpay requires live keys in <code className="text-amber-300 bg-black/20 px-1 rounded">server/.env</code>.
              In demo mode, payment is simulated and booking is confirmed automatically.
            </p>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20 space-y-5">
            <h3 className="text-xl font-bold text-white">Order Summary</h3>
            <div className="flex items-center gap-2 pb-4 border-b border-[#334155]">
              {typeIcon[bookingType]}
              <div>
                <p className="text-white font-semibold capitalize">{bookingType} Booking</p>
                <p className="text-xs text-slate-400">{selectedItem.airline || selectedItem.name || selectedItem.operator}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              {bookingType !== 'hotel' && selectedSeats.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Seats</span>
                  <span className="text-white">{selectedSeats.join(', ')}</span>
                </div>
              )}
              {bookingType === 'hotel' && selectedRoom && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Room</span>
                    <span className="text-white">{selectedRoom}</span>
                  </div>
                  {checkIn && <div className="flex justify-between"><span className="text-slate-400">Check-in</span><span className="text-white">{checkIn}</span></div>}
                  {checkOut && <div className="flex justify-between"><span className="text-slate-400">Check-out</span><span className="text-white">{checkOut}</span></div>}
                </>
              )}
              {selectedItem.departureDate && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Date</span>
                  <span className="text-white">{selectedItem.departureDate}</span>
                </div>
              )}
            </div>

            <div className="space-y-2 pt-4 border-t border-[#334155]">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Base Fare</span>
                <span className="text-white">₹{totalAmount?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Taxes & Fees</span>
                <span className="text-emerald-400">Included</span>
              </div>
              <div className="flex justify-between text-lg font-black pt-2 border-t border-[#334155]">
                <span className="text-white">Total</span>
                <span className="text-[#FF6B35]">₹{totalAmount?.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleRazorpay}
              disabled={payLoading}
              className="btn-accent w-full flex items-center justify-center gap-2 text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {payLoading ? (
                <><Loader2 size={18} className="animate-spin" /> Processing...</>
              ) : (
                <><CreditCard size={18} /> Pay ₹{totalAmount?.toLocaleString()}</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
