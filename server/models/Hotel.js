const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  type: { type: String, required: true }, // Standard, Deluxe, Suite
  price: { type: Number, required: true },
  capacity: { type: Number, default: 2 },
  available: { type: Number, required: true },
  amenities: [String],
  images: [String],
});

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    address: { type: String },
    rating: { type: Number, default: 4.0, min: 1, max: 5 },
    reviewCount: { type: Number, default: 0 },
    pricePerNight: { type: Number, required: true },
    description: { type: String },
    amenities: [String],
    images: [String],
    rooms: [roomSchema],
    category: { type: String, enum: ['Budget', 'Standard', 'Luxury', 'Resort'], default: 'Standard' },
    checkIn: { type: String, default: '12:00 PM' },
    checkOut: { type: String, default: '11:00 AM' },
    coordinates: {
      lat: Number,
      lng: Number,
    },
  },
  { timestamps: true }
);

hotelSchema.index({ city: 1, country: 1 });

module.exports = mongoose.model('Hotel', hotelSchema);
