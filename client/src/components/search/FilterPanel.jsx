import { useDispatch, useSelector } from 'react-redux';
import { setFilters } from '../../store/searchSlice';
import { SlidersHorizontal, Star } from 'lucide-react';

const FilterPanel = ({ type }) => {
  const dispatch = useDispatch();
  const { filters } = useSelector((s) => s.search);

  const busTypes = ['Sleeper', 'Semi-Sleeper', 'Seater', 'AC', 'Non-AC'];
  const flightClasses = ['Economy', 'Business', 'First'];
  const hotelCategories = ['Budget', 'Standard', 'Luxury', 'Resort'];

  return (
    <div className="card p-5 sticky top-20 space-y-6">
      <div className="flex items-center gap-2">
        <SlidersHorizontal size={18} className="text-[#1A56DB]" />
        <h3 className="font-semibold text-white">Filters</h3>
      </div>

      {/* Price Range */}
      <div>
        <label className="label">Price Range</label>
        <div className="flex gap-2 mb-2">
          <input type="number" className="input-field text-sm" placeholder="Min"
            value={filters.minPrice || ''} onChange={(e) => dispatch(setFilters({ minPrice: e.target.value }))}
          />
          <input type="number" className="input-field text-sm" placeholder="Max"
            value={filters.maxPrice || ''} onChange={(e) => dispatch(setFilters({ maxPrice: e.target.value }))}
          />
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="label">Sort By</label>
        <select className="input-field text-sm"
          value={filters.sort} onChange={(e) => dispatch(setFilters({ sort: e.target.value }))}>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Best Rating</option>
          {type === 'flights' && <option value="duration">Shortest Duration</option>}
        </select>
      </div>

      {/* Rating */}
      <div>
        <label className="label">Min Rating</label>
        <div className="flex gap-2 flex-wrap">
          {[0, 3, 3.5, 4, 4.5].map((r) => (
            <button key={r} onClick={() => dispatch(setFilters({ rating: r }))}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                filters.rating === r ? 'bg-[#1A56DB]/20 border-[#1A56DB]/60 text-[#1A56DB]' : 'border-[#334155] text-slate-400 hover:border-[#334155]/80'
              }`}>
              <Star size={11} className={filters.rating === r ? 'fill-[#1A56DB]' : ''} />
              {r === 0 ? 'Any' : `${r}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Type-specific filters */}
      {type === 'flights' && (
        <div>
          <label className="label">Stops</label>
          {[{ val: '', label: 'Any' }, { val: '0', label: 'Non-stop' }, { val: '1', label: '1 Stop' }].map(({ val, label }) => (
            <label key={label} className="flex items-center gap-2 py-1.5 cursor-pointer">
              <input type="radio" name="stops" className="accent-[#1A56DB]"
                checked={filters.stops === val} onChange={() => dispatch(setFilters({ stops: val }))} />
              <span className="text-sm text-slate-400">{label}</span>
            </label>
          ))}
        </div>
      )}

      {type === 'flights' && (
        <div>
          <label className="label">Class</label>
          {flightClasses.map((c) => (
            <label key={c} className="flex items-center gap-2 py-1.5 cursor-pointer">
              <input type="radio" name="class" className="accent-[#1A56DB]"
                checked={filters.class === c} onChange={() => dispatch(setFilters({ class: c }))} />
              <span className="text-sm text-slate-400">{c}</span>
            </label>
          ))}
        </div>
      )}

      {type === 'buses' && (
        <div>
          <label className="label">Bus Type</label>
          <div className="flex flex-wrap gap-2">
            {busTypes.map((bt) => (
              <button key={bt} onClick={() => dispatch(setFilters({ busType: filters.busType === bt ? '' : bt }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  filters.busType === bt ? 'bg-[#1A56DB]/20 border-[#1A56DB]/60 text-[#1A56DB]' : 'border-[#334155] text-slate-400 hover:border-[#334155]/80'
                }`}>
                {bt}
              </button>
            ))}
          </div>
        </div>
      )}

      {type === 'hotels' && (
        <div>
          <label className="label">Category</label>
          <div className="flex flex-wrap gap-2">
            {hotelCategories.map((cat) => (
              <button key={cat} onClick={() => dispatch(setFilters({ category: filters.category === cat ? '' : cat }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  filters.category === cat ? 'bg-[#1A56DB]/20 border-[#1A56DB]/60 text-[#1A56DB]' : 'border-[#334155] text-slate-400 hover:border-[#334155]/80'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => dispatch(setFilters({ minPrice: 0, maxPrice: 100000, rating: 0, sort: 'price_asc', stops: '', class: '', busType: '', category: '' }))}
        className="btn-outline text-sm py-2 w-full"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterPanel;
