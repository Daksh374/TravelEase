const Razorpay = require('razorpay');
const crypto = require('crypto');
const Booking = require('../models/Booking');

const getRazorpay = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return null;
  }
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

// @desc  Create Razorpay order
// @route POST /api/payments/create-order
const createOrder = async (req, res) => {
  const razorpay = getRazorpay();
  if (!razorpay) {
    return res.status(503).json({ success: false, message: 'Payment service not configured. Add RAZORPAY keys to .env' });
  }

  const { amount, bookingId } = req.body;

  const options = {
    amount: Math.round(amount * 100), // paise
    currency: 'INR',
    receipt: `booking_${bookingId || Date.now()}`,
  };

  const order = await razorpay.orders.create(options);

  if (bookingId) {
    await Booking.findByIdAndUpdate(bookingId, { razorpayOrderId: order.id });
  }

  res.json({
    success: true,
    order,
    key: process.env.RAZORPAY_KEY_ID,
  });
};

// @desc  Verify payment & confirm booking
// @route POST /api/payments/verify
const verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

  const body = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSig = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  if (expectedSig !== razorpay_signature) {
    return res.status(400).json({ success: false, message: 'Payment verification failed' });
  }

  const booking = await Booking.findByIdAndUpdate(
    bookingId,
    {
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      paymentStatus: 'paid',
      status: 'confirmed',
    },
    { new: true }
  );

  res.json({ success: true, message: 'Payment verified', data: booking });
};

module.exports = { createOrder, verifyPayment };
