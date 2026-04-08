const express = require('express');
const router = express.Router();
const { searchHotels, getHotelById } = require('../controllers/hotelController');

router.get('/', searchHotels);
router.get('/:id', getHotelById);

module.exports = router;
