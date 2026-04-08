const express = require('express');
const router = express.Router();
const { generateItinerary, chatbot } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/trip-planner', protect, generateItinerary);
router.post('/chat', protect, chatbot);

module.exports = router;
