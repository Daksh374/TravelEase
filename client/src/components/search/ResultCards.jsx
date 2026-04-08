import { Link } from 'react-router-dom';
import { Star, Clock, Wifi, Coffee, Zap, ArrowRight, MapPin, PlaneTakeoff, Bus } from 'lucide-react';

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    <Star size={12} className="fill-amber-400 text-amber-400" />
    <span className="text-xs font-medium text-amber-400">{rating?.toFixed(1)}</span>
  </div>
);

export const FlightCard = ({ flight }) => (
  <Link to={`/flights/${flight._id}`} className="card-hover block p-5 cursor-pointer">
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      {/* Airline */}
      <div className="flex items-center gap-3 min-w-0 sm:w-48">
        <div className="w-12 h-12 bg-gradient-to-br from-[#1A56DB]/20 to-[#FF6B35]/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#334155]">
          <PlaneTakeoff size={20} className="text-[#1A56DB]" />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-white text-sm truncate">{flight.airline}</p>
          <p className="text-xs text-slate-500">{flight.flightNumber}</p>
          <StarRating rating={flight.rating} />
        </div>
      </div>

      {/* Route */}
      <div className="flex-1 flex items-center justify-center gap-3">
        <div className="text-center">
          <p className="text-xl font-bold text-white">{flight.departureTime}</p>
          <p className="text-xs text-slate-400">{flight.fromCode}</p>
          <p className="text-xs text-slate-500 truncate max-w-20">{flight.from}</p>
        </div>
        <div className="flex-1 flex flex-col items-center gap-1 px-2">
          <p className="text-xs text-slate-500">{flight.duration}</p>
          <div className="relative w-full flex items-center">
            <div className="flex-1 h-px bg-[#334155]" />
            <div className="w-2 h-2 rounded-full bg-[#1A56DB] mx-1 flex-shrink-0" />
            <PlaneTakeoff size={14} className="text-[#1A56DB] flex-shrink-0" />
            <div className="flex-1 h-px bg-[#334155]" />
          </div>
          <span className={`text-xs px-2 py-0.5 rounded-full ${flight.stops === 0 ? 'text-emerald-400 bg-emerald-400/10' : 'text-amber-400 bg-amber-400/10'}`}>
            {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop`}
          </span>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-white">{flight.arrivalTime}</p>
          <p className="text-xs text-slate-400">{flight.toCode}</p>
          <p className="text-xs text-slate-500 truncate max-w-20">{flight.to}</p>
        </div>
      </div>

      {/* Price + CTA */}
      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 sm:gap-2 w-full sm:w-auto">
        <div className="text-right">
          <p className="text-2xl font-bold text-white">₹{flight.price?.toLocaleString()}</p>
          <p className="text-xs text-slate-500">per person · {flight.class}</p>
          {flight.refundable && <span className="text-xs text-emerald-400">Refundable</span>}
        </div>
        <div className="flex items-center gap-2 text-[#1A56DB] text-sm font-semibold group">
          Select <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>

    {/* Amenities */}
    {flight.amenities?.length > 0 && (
      <div className="flex gap-2 mt-4 pt-4 border-t border-[#334155] flex-wrap">
        {flight.amenities.map((a) => (
          <span key={a} className="badge bg-[#334155]/50 text-slate-400 text-xs">
            {a === 'Wi-Fi' ? <Wifi size={10} /> : a === 'Meal' ? <Coffee size={10} /> : <Zap size={10} />}
            {a}
          </span>
        ))}
      </div>
    )}
  </Link>
);

export const HotelCard = ({ hotel }) => (
  <Link to={`/hotels/${hotel._id}`} className="card-hover block cursor-pointer">
    <div className="flex flex-col sm:flex-row">
      <div className="w-full sm:w-48 h-40 sm:h-auto bg-gradient-to-br from-[#1A56DB]/20 to-[#FF6B35]/20 flex items-center justify-center flex-shrink-0">
        <div className="text-6xl">🏨</div>
      </div>
      <div className="flex-1 p-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className={`badge text-xs px-2 py-0.5 ${hotel.category === 'Luxury' ? 'bg-amber-400/15 text-amber-400' : hotel.category === 'Resort' ? 'bg-emerald-400/15 text-emerald-400' : 'bg-slate-400/15 text-slate-400'}`}>
                {hotel.category}
              </span>
              <StarRating rating={hotel.rating} />
              <span className="text-xs text-slate-500">({hotel.reviewCount} reviews)</span>
            </div>
            <h3 className="font-bold text-white text-lg truncate">{hotel.name}</h3>
            <div className="flex items-center gap-1 mt-1">
              <MapPin size={13} className="text-slate-500 flex-shrink-0" />
              <p className="text-sm text-slate-400 truncate">{hotel.address || `${hotel.city}, ${hotel.country}`}</p>
            </div>
            {hotel.amenities?.length > 0 && (
              <div className="flex gap-2 mt-3 flex-wrap">
                {hotel.amenities.slice(0, 4).map((a) => (
                  <span key={a} className="badge bg-[#334155]/50 text-slate-400 text-xs">{a}</span>
                ))}
                {hotel.amenities.length > 4 && (
                  <span className="badge bg-[#334155]/50 text-slate-400 text-xs">+{hotel.amenities.length - 4}</span>
                )}
              </div>
            )}
          </div>
          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-3">
            <div className="text-right">
              <p className="text-2xl font-bold text-white">₹{hotel.pricePerNight?.toLocaleString()}</p>
              <p className="text-xs text-slate-500">per night</p>
            </div>
            <div className="flex items-center gap-1.5 text-[#1A56DB] text-sm font-semibold group">
              View Rooms <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Link>
);

export const BusCard = ({ bus }) => (
  <Link to={`/buses/${bus._id}`} className="card-hover block p-5 cursor-pointer">
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      {/* Operator */}
      <div className="flex items-center gap-3 min-w-0 sm:w-44">
        <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B35]/20 to-[#1A56DB]/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#334155]">
          <Bus size={20} className="text-[#FF6B35]" />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-white text-sm truncate">{bus.operator}</p>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            bus.busType === 'Sleeper' ? 'bg-purple-400/10 text-purple-400' :
            bus.busType === 'AC' ? 'bg-blue-400/10 text-blue-400' :
            'bg-slate-400/10 text-slate-400'
          }`}>{bus.busType}</span>
          <StarRating rating={bus.rating} />
        </div>
      </div>

      {/* Route & Time */}
      <div className="flex-1 flex items-center justify-center gap-3">
        <div className="text-center">
          <p className="text-xl font-bold text-white">{bus.departureTime}</p>
          <p className="text-xs text-slate-500">{bus.from}</p>
        </div>
        <div className="flex-1 flex flex-col items-center gap-1">
          <p className="text-xs text-slate-500">{bus.duration}</p>
          <div className="flex items-center w-full gap-1">
            <div className="flex-1 h-px bg-[#334155]" />
            <Bus size={14} className="text-[#FF6B35]" />
            <div className="flex-1 h-px bg-[#334155]" />
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Clock size={10} />
            {bus.departureDate}
          </div>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-white">{bus.arrivalTime}</p>
          <p className="text-xs text-slate-500">{bus.to}</p>
        </div>
      </div>

      {/* Seats + Price */}
      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3">
        <div className="text-right">
          <p className="text-2xl font-bold text-white">₹{bus.price?.toLocaleString()}</p>
          <p className="text-xs text-slate-500 flex items-center gap-1 justify-end">
            <span className="text-emerald-400">{bus.seats?.filter(s=>!s.isBooked).length}</span>
            seats left
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-[#1A56DB] text-sm font-semibold group">
          Select <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>

    {bus.amenities?.length > 0 && (
      <div className="flex gap-2 mt-4 pt-4 border-t border-[#334155] flex-wrap">
        {bus.amenities.map((a) => (
          <span key={a} className="badge bg-[#334155]/50 text-slate-400 text-xs">{a}</span>
        ))}
      </div>
    )}
  </Link>
);

export default { FlightCard, HotelCard, BusCard };
