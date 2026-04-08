const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['flight', 'hotel', 'bus'], required: true },
    itemId: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'itemModel' },
    itemModel: { type: String, enum: ['Flight', 'Hotel', 'Bus'] },
    // Snapshot of item details at booking time
    itemSnapshot: { type: mongoose.Schema.Types.Mixed },
    selectedSeats: [String],
    selectedRoom: { type: String },
    checkIn: String,
    checkOut: String,
    travelers: { type: Number, default: 1 },
    travelerDetails: [
      {
        name: String,
        age: Number,
        gender: String,
      },
    ],
    totalAmount: { type: Number, required: true },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
    razorpaySignature: { type: String },
    status: {
      type: String,
      enum: ['confirmed', 'cancelled', 'pending'],
      default: 'pending',
    },
    travelDate: { type: String },
    bookingRef: { type: String, unique: true },
  },
  { timestamps: true }
);

// Auto-generate booking reference
bookingSchema.pre('save', function (next) {
  if (!this.bookingRef) {
    this.bookingRef = 'TE-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
