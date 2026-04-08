const mongoose = require('mongoose');

const busSeatSchema = new mongoose.Schema({
  seatNumber: String,
  isBooked: { type: Boolean, default: false },
  type: { type: String, enum: ['Window', 'Aisle', 'Middle'], default: 'Aisle' },
});

const busSchema = new mongoose.Schema(
  {
    operator: { type: String, required: true },
    busNumber: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    departureDate: { type: String, required: true },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    busType: { type: String, enum: ['Sleeper', 'Semi-Sleeper', 'Seater', 'AC', 'Non-AC'], default: 'Seater' },
    seats: [busSeatSchema],
    amenities: [String],
    rating: { type: Number, default: 4.0, min: 1, max: 5 },
    totalSeats: { type: Number, default: 40 },
  },
  { timestamps: true }
);

busSchema.index({ from: 1, to: 1, departureDate: 1 });

module.exports = mongoose.model('Bus', busSchema);
