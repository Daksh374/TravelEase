import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchType, setQuery } from '../../store/searchSlice';
import { Plane, Hotel, Bus, ArrowLeftRight, Search, Calendar, Users } from 'lucide-react';

const tabs = [
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'hotels', label: 'Hotels', icon: Hotel },
  { id: 'buses', label: 'Buses', icon: Bus },
];

const SearchBar = ({ compact = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { type, query } = useSelector((s) => s.search);
  const [swapped, setSwapped] = useState(false);

  const handleSwap = () => {
    dispatch(setQuery({ from: query.to, to: query.from }));
    setSwapped(!swapped);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ type, ...query });
    navigate(`/search?${params.toString()}`);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className={`${compact ? '' : 'glass p-6 md:p-8'} w-full max-w-5xl mx-auto`}>
      {/* Tabs */}
      {!compact && (
        <div className="flex gap-2 mb-6">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => dispatch(setSearchType(id))}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                type === id
                  ? 'bg-gradient-to-r from-[#1A56DB] to-[#1447B8] text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Search Form */}
      <form onSubmit={handleSearch}>
        {type === 'hotels' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-1">
              <label className="label">Destination</label>
              <div className="relative">
                <Hotel size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  className="input-field pl-9"
                  placeholder="City or Hotel name"
                  value={query.to}
                  onChange={(e) => dispatch(setQuery({ to: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <label className="label">Check-In</label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type="date" className="input-field pl-9" min={today}
                  value={query.date} onChange={(e) => dispatch(setQuery({ date: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <label className="label">Check-Out</label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type="date" className="input-field pl-9" min={today}
                  value={query.returnDate} onChange={(e) => dispatch(setQuery({ returnDate: e.target.value }))}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <label className="label">From</label>
              <div className="relative">
                <Plane size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  className="input-field pl-9"
                  placeholder={type === 'buses' ? 'Departure city' : 'DEL, Mumbai...'}
                  value={query.from}
                  onChange={(e) => dispatch(setQuery({ from: e.target.value }))}
                />
              </div>
            </div>

            {/* Swap button */}
            <div className="relative">
              <label className="label">To</label>
              <div className="relative">
                <Plane size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 rotate-90" />
                <input
                  className="input-field pl-9 pr-10"
                  placeholder={type === 'buses' ? 'Arrival city' : 'BOM, Bangalore...'}
                  value={query.to}
                  onChange={(e) => dispatch(setQuery({ to: e.target.value }))}
                />
                <button type="button" onClick={handleSwap}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-[#1A56DB]/20 hover:bg-[#1A56DB]/40 rounded-lg flex items-center justify-center transition-all">
                  <ArrowLeftRight size={13} className="text-[#1A56DB]" />
                </button>
              </div>
            </div>

            <div>
              <label className="label">Date</label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type="date" className="input-field pl-9" min={today}
                  value={query.date} onChange={(e) => dispatch(setQuery({ date: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label className="label">Travelers</label>
              <div className="relative">
                <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <select className="input-field pl-9 appearance-none"
                  value={query.guests} onChange={(e) => dispatch(setQuery({ guests: e.target.value }))}>
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n===1?'Traveler':'Travelers'}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 flex justify-center md:justify-end">
          <button type="submit" className="btn-primary flex items-center gap-2 px-8 w-full md:w-auto justify-center">
            <Search size={18} />
            <span>Search {tabs.find(t=>t.id===type)?.label}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
