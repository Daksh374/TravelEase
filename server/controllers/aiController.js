const asyncHandler = require('express-async-handler');
const Groq = require('groq-sdk');

const getClient = () => {
  if (!process.env.GROQ_API_KEY) return null;
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
};

// @desc  Generate travel itinerary
// @route POST /api/ai/trip-planner
const generateItinerary = asyncHandler(async (req, res) => {
  const client = getClient();
  if (!client) {
    return res.status(503).json({
      success: false,
      message: 'AI service not configured. Add GROQ_API_KEY to .env',
    });
  }

  const { destination, days, budget, interests, travelStyle } = req.body;

  if (!destination || !days) {
    return res.status(400).json({ success: false, message: 'Destination and days are required' });
  }

  const prompt = `You are an expert travel planner. Create a detailed ${days}-day travel itinerary for ${destination}.
Budget: ${budget || 'moderate'} (per person)
Interests: ${interests || 'sightseeing, food, culture'}
Travel Style: ${travelStyle || 'balanced'}

Return ONLY a valid JSON object with NO markdown, NO code fences, NO extra text. Use this exact structure:
{
  "destination": "${destination}",
  "totalDays": ${days},
  "estimatedBudget": "string",
  "bestTimeToVisit": "string",
  "highlights": ["string"],
  "days": [
    {
      "day": 1,
      "theme": "string",
      "morning": { "activity": "string", "location": "string", "duration": "string", "tips": "string" },
      "afternoon": { "activity": "string", "location": "string", "duration": "string", "tips": "string" },
      "evening": { "activity": "string", "location": "string", "duration": "string", "tips": "string" },
      "meals": { "breakfast": "string", "lunch": "string", "dinner": "string" },
      "estimatedCost": "string"
    }
  ],
  "packingList": ["string"],
  "localTips": ["string"]
}`;

  try {
    const completion = await client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const text = completion.choices[0].message.content.trim();
    const itinerary = JSON.parse(text);
    res.json({ success: true, data: itinerary });
  } catch (err) {
    console.error('Groq trip-planner error:', err.message || err);
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to generate itinerary',
    });
  }
});

// @desc  Travel chatbot
// @route POST /api/ai/chat
const chatbot = asyncHandler(async (req, res) => {
  const client = getClient();
  if (!client) {
    return res.status(503).json({
      success: false,
      message: 'AI service not configured. Add GROQ_API_KEY to .env',
    });
  }

  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  const systemPrompt = `You are TravelBot, a friendly and knowledgeable AI travel assistant for TravelEase — a travel booking platform.
Help users with:
- Travel recommendations and tips
- Flight, hotel, and bus booking guidance
- Visa and documentation queries
- Budget planning
- Packing advice
- Local customs and culture
Keep responses concise, friendly, and helpful. If asked about bookings or payments, guide them to use the TravelEase platform.`;

  try {
    const messages = [
      { role: 'system', content: systemPrompt },
      ...(history || []).slice(-10).map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      })),
      { role: 'user', content: message },
    ];

    const completion = await client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages,
      temperature: 0.8,
      max_tokens: 500,
    });

    const reply = completion.choices[0].message.content;
    res.json({ success: true, reply });
  } catch (err) {
    console.error('Groq chat error:', err.message || err);
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to process chat message',
    });
  }
});

module.exports = { generateItinerary, chatbot };
