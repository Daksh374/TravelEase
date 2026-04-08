require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Flight = require('./models/Flight');
const Hotel = require('./models/Hotel');
const Bus = require('./models/Bus');

const generateSeats = (rows, cols, prefix = '') => {
  const seats = [];
  const colLetters = ['A', 'B', 'C', 'D', 'E', 'F'];
  for (let r = 1; r <= rows; r++) {
    for (let c = 0; c < cols; c++) {
      seats.push({
        seatNumber: `${prefix}${r}${colLetters[c]}`,
        isBooked: Math.random() < 0.2,
      });
    }
  }
  return seats;
};

const generateBusSeats = (total) => {
  const types = ['Window', 'Aisle', 'Middle'];
  return Array.from({ length: total }, (_, i) => ({
    seatNumber: `S${i + 1}`,
    isBooked: Math.random() < 0.3,
    type: types[i % 3],
  }));
};

const flights = [
  {
    airline: 'IndiGo', flightNumber: '6E-204', from: 'Mumbai', to: 'Delhi',
    fromCode: 'BOM', toCode: 'DEL', departureDate: '2026-05-10', departureTime: '06:00',
    arrivalTime: '08:10', duration: '2h 10m', stops: 0, price: 3499,
    class: 'Economy', logo: '', amenities: ['Wi-Fi', 'Snacks'], rating: 4.2,
    seats: generateSeats(10, 6),
  },
  {
    airline: 'Air India', flightNumber: 'AI-101', from: 'Delhi', to: 'Bangalore',
    fromCode: 'DEL', toCode: 'BLR', departureDate: '2026-05-10', departureTime: '10:30',
    arrivalTime: '13:00', duration: '2h 30m', stops: 0, price: 4200,
    class: 'Economy', logo: '', amenities: ['Meal', 'Wi-Fi', 'Extra Legroom'], rating: 4.5,
    seats: generateSeats(12, 6),
  },
  {
    airline: 'Vistara', flightNumber: 'UK-812', from: 'Bangalore', to: 'Kolkata',
    fromCode: 'BLR', toCode: 'CCU', departureDate: '2026-05-11', departureTime: '08:00',
    arrivalTime: '10:45', duration: '2h 45m', stops: 0, price: 5100,
    class: 'Business', logo: '', amenities: ['Meal', 'Wi-Fi', 'Priority Boarding'], rating: 4.7,
    seats: generateSeats(8, 4),
  },
  {
    airline: 'SpiceJet', flightNumber: 'SG-101', from: 'Mumbai', to: 'Chennai',
    fromCode: 'BOM', toCode: 'MAA', departureDate: '2026-05-12', departureTime: '14:00',
    arrivalTime: '16:10', duration: '2h 10m', stops: 0, price: 2899,
    class: 'Economy', logo: '', amenities: ['Snacks'], rating: 3.9,
    seats: generateSeats(10, 6),
  },
  {
    airline: 'GoAir', flightNumber: 'G8-201', from: 'Delhi', to: 'Mumbai',
    fromCode: 'DEL', toCode: 'BOM', departureDate: '2026-05-13', departureTime: '07:15',
    arrivalTime: '09:30', duration: '2h 15m', stops: 0, price: 3100,
    class: 'Economy', logo: '', amenities: ['Snacks', 'Wi-Fi'], rating: 4.0,
    seats: generateSeats(10, 6),
  },
  {
    airline: 'IndiGo', flightNumber: '6E-505', from: 'Chennai', to: 'Hyderabad',
    fromCode: 'MAA', toCode: 'HYD', departureDate: '2026-05-14', departureTime: '09:00',
    arrivalTime: '10:15', duration: '1h 15m', stops: 0, price: 1999,
    class: 'Economy', logo: '', amenities: ['Snacks'], rating: 4.1,
    seats: generateSeats(8, 6),
  },
];

const hotels = [
  {
    name: 'The Taj Mahal Palace', city: 'Mumbai', country: 'India',
    address: 'Apollo Bunder, Colaba, Mumbai', rating: 4.9, reviewCount: 3240,
    pricePerNight: 15000, category: 'Luxury',
    description: 'An iconic landmark hotel offering world-class luxury with stunning harbor views.',
    amenities: ['Pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Wi-Fi', 'Valet Parking', 'Concierge'],
    images: [],
    rooms: [
      { type: 'Standard', price: 15000, capacity: 2, available: 5, amenities: ['AC', 'TV', 'Mini Bar'], images: [] },
      { type: 'Deluxe', price: 22000, capacity: 2, available: 3, amenities: ['AC', 'TV', 'Mini Bar', 'Sea View'], images: [] },
      { type: 'Suite', price: 45000, capacity: 4, available: 2, amenities: ['AC', 'TV', 'minibar', 'Private Pool'], images: [] },
    ],
  },
  {
    name: 'ITC Maurya', city: 'Delhi', country: 'India',
    address: 'Sardar Patel Marg, New Delhi', rating: 4.8, reviewCount: 2100,
    pricePerNight: 12000, category: 'Luxury',
    description: 'A premium luxury hotel with exceptional dining and impeccable service.',
    amenities: ['Pool', 'Spa', 'Multiple Restaurants', 'Gym', 'Wi-Fi', 'Business Center'],
    images: [],
    rooms: [
      { type: 'Standard', price: 12000, capacity: 2, available: 8, amenities: ['AC', 'TV'], images: [] },
      { type: 'Deluxe', price: 18000, capacity: 2, available: 4, amenities: ['AC', 'TV', 'City View'], images: [] },
      { type: 'Suite', price: 38000, capacity: 4, available: 2, amenities: ['AC', 'TV', 'jacuzzi', 'Lounge'], images: [] },
    ],
  },
  {
    name: 'Leela Palace', city: 'Bangalore', country: 'India',
    address: '23, Old Airport Road, Bangalore', rating: 4.7, reviewCount: 1870,
    pricePerNight: 10000, category: 'Luxury',
    description: 'A palace-inspired luxury hotel blending heritage with modern comforts.',
    amenities: ['Pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Wi-Fi'],
    images: [],
    rooms: [
      { type: 'Standard', price: 10000, capacity: 2, available: 10, amenities: ['AC', 'TV'], images: [] },
      { type: 'Deluxe', price: 15000, capacity: 2, available: 5, amenities: ['AC', 'TV', 'Garden View'], images: [] },
    ],
  },
  {
    name: 'FabHotel Prime', city: 'Mumbai', country: 'India',
    address: 'Andheri West, Mumbai', rating: 3.8, reviewCount: 890,
    pricePerNight: 2500, category: 'Budget',
    description: 'Comfortable and affordable hotel with all essential amenities.',
    amenities: ['Wi-Fi', 'Restaurant', 'AC', '24hr Reception'],
    images: [],
    rooms: [
      { type: 'Standard', price: 2500, capacity: 2, available: 12, amenities: ['AC', 'TV', 'Wi-Fi'], images: [] },
      { type: 'Deluxe', price: 3500, capacity: 2, available: 6, amenities: ['AC', 'TV', 'Wi-Fi', 'Work Desk'], images: [] },
    ],
  },
  {
    name: 'Goa Marriott Resort', city: 'Goa', country: 'India',
    address: 'Miramar, Panaji, Goa', rating: 4.6, reviewCount: 2560,
    pricePerNight: 8500, category: 'Resort',
    description: 'A beachfront resort offering breathtaking views and tropical luxury.',
    amenities: ['Beach Access', 'Pool', 'Spa', 'Water Sports', 'Restaurant', 'Bar', 'Wi-Fi'],
    images: [],
    rooms: [
      { type: 'Standard', price: 8500, capacity: 2, available: 15, amenities: ['AC', 'TV', 'Pool View'], images: [] },
      { type: 'Deluxe', price: 12000, capacity: 2, available: 8, amenities: ['AC', 'TV', 'Sea View', 'Balcony'], images: [] },
      { type: 'Suite', price: 25000, capacity: 4, available: 3, amenities: ['AC', 'TV', 'Private Pool', 'Jacuzzi'], images: [] },
    ],
  },
];

const buses = [
  {
    operator: 'RedBus Express', busNumber: 'RB-101', from: 'Mumbai', to: 'Pune',
    departureDate: '2026-05-10', departureTime: '07:00', arrivalTime: '10:30',
    duration: '3h 30m', price: 350, busType: 'AC',
    amenities: ['AC', 'Charging Point', 'Water Bottle', 'Blanket'],
    rating: 4.3, totalSeats: 40, seats: generateBusSeats(40),
  },
  {
    operator: 'VRL Travels', busNumber: 'VRL-202', from: 'Bangalore', to: 'Mumbai',
    departureDate: '2026-05-10', departureTime: '18:00', arrivalTime: '08:00',
    duration: '14h', price: 1200, busType: 'Sleeper',
    amenities: ['AC', 'Charging Point', 'Blanket', 'Pillow', 'Water Bottle'],
    rating: 4.5, totalSeats: 36, seats: generateBusSeats(36),
  },
  {
    operator: 'KSRTC', busNumber: 'KA-303', from: 'Bangalore', to: 'Chennai',
    departureDate: '2026-05-11', departureTime: '22:00', arrivalTime: '05:00',
    duration: '7h', price: 650, busType: 'Semi-Sleeper',
    amenities: ['AC', 'Charging Point', 'Water Bottle'],
    rating: 4.0, totalSeats: 45, seats: generateBusSeats(45),
  },
  {
    operator: 'Orange Travels', busNumber: 'OT-404', from: 'Delhi', to: 'Jaipur',
    departureDate: '2026-05-12', departureTime: '06:00', arrivalTime: '10:30',
    duration: '4h 30m', price: 450, busType: 'AC',
    amenities: ['AC', 'Charging Point', 'Snacks'],
    rating: 4.2, totalSeats: 40, seats: generateBusSeats(40),
  },
  {
    operator: 'SRS Travels', busNumber: 'SRS-505', from: 'Hyderabad', to: 'Bangalore',
    departureDate: '2026-05-13', departureTime: '21:00', arrivalTime: '07:00',
    duration: '10h', price: 900, busType: 'Sleeper',
    amenities: ['AC', 'Charging Point', 'Blanket', 'Pillow'],
    rating: 4.4, totalSeats: 36, seats: generateBusSeats(36),
  },
];

const seedDB = async () => {
  await connectDB();
  console.log('🌱 Seeding database...');

  await Flight.deleteMany({});
  await Hotel.deleteMany({});
  await Bus.deleteMany({});

  await Flight.insertMany(flights);
  await Hotel.insertMany(hotels);
  await Bus.insertMany(buses);

  console.log('✅ Seed data inserted successfully!');
  console.log(`   📋 Flights: ${flights.length}`);
  console.log(`   🏨 Hotels: ${hotels.length}`);
  console.log(`   🚌 Buses: ${buses.length}`);
  process.exit(0);
};

seedDB().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
