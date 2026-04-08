const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  seatNumber: String,
  class: { type: String, enum: ['Economy', 'Business', 'First'], default: 'Economy' },
  isBooked: { type: Boolean, default: false },
});

const flightSchema = new mongoose.Schema(
  {
    airline: { type: String, required: true },
    flightNumber: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    fromCode: { type: String, required: true },
    toCode: { type: String, required: true },
    departureDate: { type: String, required: true },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    duration: { type: String, required: true },
    stops: { type: Number, default: 0 },
    price: { type: Number, required: true },
    class: { type: String, enum: ['Economy', 'Business', 'First'], default: 'Economy' },
    seats: [seatSchema],
    logo: { type: String, default: '' },
    amenities: [String],
    rating: { type: Number, default: 4.0, min: 1, max: 5 },
    refundable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

flightSchema.index({ from: 1, to: 1, departureDate: 1 });

module.exports = mongoose.model('Flight', flightSchema);
