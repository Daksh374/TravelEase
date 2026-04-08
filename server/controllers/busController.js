const Bus = require('../models/Bus');

// @desc  Search buses
// @route GET /api/buses?from=&to=&date=&busType=&minPrice=&maxPrice=
const searchBuses = async (req, res) => {
  const { from, to, date, busType, minPrice, maxPrice, sort } = req.query;

  const query = {};
  if (from) query.from = { $regex: from, $options: 'i' };
  if (to) query.to = { $regex: to, $options: 'i' };
  if (date) query.departureDate = date;
  if (busType) query.busType = busType;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  let sortObj = {};
  if (sort === 'price_asc') sortObj = { price: 1 };
  else if (sort === 'price_desc') sortObj = { price: -1 };
  else if (sort === 'rating') sortObj = { rating: -1 };

  const buses = await Bus.find(query).sort(sortObj).limit(50);
  res.json({ success: true, count: buses.length, data: buses });
};

// @desc  Get single bus
// @route GET /api/buses/:id
const getBusById = async (req, res) => {
  const bus = await Bus.findById(req.params.id);
  if (!bus) return res.status(404).json({ success: false, message: 'Bus not found' });
  res.json({ success: true, data: bus });
};

module.exports = { searchBuses, getBusById };
