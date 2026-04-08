const Hotel = require('../models/Hotel');

// @desc  Search hotels
// @route GET /api/hotels?city=&checkIn=&checkOut=&guests=&maxPrice=&minPrice=&rating=&category=
const searchHotels = async (req, res) => {
  const { city, minPrice, maxPrice, rating, category, sort } = req.query;

  const query = {};
  if (city) query.city = { $regex: city, $options: 'i' };
  if (category) query.category = category;
  if (rating) query.rating = { $gte: Number(rating) };
  if (minPrice || maxPrice) {
    query.pricePerNight = {};
    if (minPrice) query.pricePerNight.$gte = Number(minPrice);
    if (maxPrice) query.pricePerNight.$lte = Number(maxPrice);
  }

  let sortObj = {};
  if (sort === 'price_asc') sortObj = { pricePerNight: 1 };
  else if (sort === 'price_desc') sortObj = { pricePerNight: -1 };
  else if (sort === 'rating') sortObj = { rating: -1 };

  const hotels = await Hotel.find(query).sort(sortObj).limit(50);
  res.json({ success: true, count: hotels.length, data: hotels });
};

// @desc  Get single hotel
// @route GET /api/hotels/:id
const getHotelById = async (req, res) => {
  const hotel = await Hotel.findById(req.params.id);
  if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });
  res.json({ success: true, data: hotel });
};

module.exports = { searchHotels, getHotelById };
