const Flight = require('../models/Flight');

// @desc  Search flights
// @route GET /api/flights?from=&to=&date=&class=&maxPrice=&minPrice=
const searchFlights = async (req, res) => {
  const { from, to, date, class: flightClass, minPrice, maxPrice, sort, stops } = req.query;

  const query = {};
  if (from) query.from = { $regex: from, $options: 'i' };
  if (to) query.to = { $regex: to, $options: 'i' };
  if (date) query.departureDate = date;
  if (flightClass) query.class = flightClass;
  if (stops !== undefined && stops !== '') query.stops = Number(stops);
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  let sortObj = {};
  if (sort === 'price_asc') sortObj = { price: 1 };
  else if (sort === 'price_desc') sortObj = { price: -1 };
  else if (sort === 'duration') sortObj = { duration: 1 };
  else if (sort === 'rating') sortObj = { rating: -1 };

  const flights = await Flight.find(query).sort(sortObj).limit(50);
  res.json({ success: true, count: flights.length, data: flights });
};

// @desc  Get single flight
// @route GET /api/flights/:id
const getFlightById = async (req, res) => {
  const flight = await Flight.findById(req.params.id);
  if (!flight) return res.status(404).json({ success: false, message: 'Flight not found' });
  res.json({ success: true, data: flight });
};

module.exports = { searchFlights, getFlightById };
