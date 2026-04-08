const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const Hotel = require('../models/Hotel');
const Bus = require('../models/Bus');

const modelMap = { flight: Flight, hotel: Hotel, bus: Bus };
const modelNameMap = { flight: 'Flight', hotel: 'Hotel', bus: 'Bus' };

// @desc  Create a booking
// @route POST /api/bookings
const createBooking = async (req, res) => {
  const {
    type,
    itemId,
    selectedSeats,
    selectedRoom,
    checkIn,
    checkOut,
    travelers,
    travelerDetails,
    totalAmount,
    travelDate,
  } = req.body;

  if (!type || !itemId || !totalAmount) {
    return res.status(400).json({ success: false, message: 'Missing required booking fields' });
  }

  const Model = modelMap[type];
  if (!Model) return res.status(400).json({ success: false, message: 'Invalid booking type' });

  const item = await Model.findById(itemId);
  if (!item) return res.status(404).json({ success: false, message: `${type} not found` });

  const booking = await Booking.create({
    user: req.user._id,
    type,
    itemId,
    itemModel: modelNameMap[type],
    itemSnapshot: item.toObject(),
    selectedSeats: selectedSeats || [],
    selectedRoom,
    checkIn,
    checkOut,
    travelers: travelers || 1,
    travelerDetails: travelerDetails || [],
    totalAmount,
    travelDate,
    status: 'pending',
    paymentStatus: 'pending',
  });

  res.status(201).json({ success: true, data: booking });
};

// @desc  Get logged-in user bookings
// @route GET /api/bookings/my
const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: bookings });
};

// @desc  Get single booking
// @route GET /api/bookings/:id
const getBookingById = async (req, res) => {
  const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
  res.json({ success: true, data: booking });
};

// @desc  Cancel booking
// @route PUT /api/bookings/:id/cancel
const cancelBooking = async (req, res) => {
  const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

  if (booking.status === 'cancelled') {
    return res.status(400).json({ success: false, message: 'Booking already cancelled' });
  }

  booking.status = 'cancelled';
  booking.paymentStatus = booking.paymentStatus === 'paid' ? 'refunded' : booking.paymentStatus;
  await booking.save();

  res.json({ success: true, message: 'Booking cancelled successfully', data: booking });
};

module.exports = { createBooking, getMyBookings, getBookingById, cancelBooking };
