import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setResults, setLoading, setError, setSearchType, setQuery } from '../store/searchSlice';
import api from '../services/api';
import FilterPanel from '../components/search/FilterPanel';
import { FlightCard, HotelCard, BusCard } from '../components/search/ResultCards';
import { SkeletonCard } from '../components/common/Loader';
import SearchBar from '../components/search/SearchBar';
import { SlidersHorizontal, Plane, Hotel, Bus, Search } from 'lucide-react';

const SearchResults = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { type, results, loading, error, filters, query } = useSelector((s) => s.search);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    const t = searchParams.get('type') || 'flights';
    const from = searchParams.get('from') || '';
    const to = searchParams.get('to') || '';
    const date = searchParams.get('date') || '';
    dispatch(setSearchType(t));
    dispatch(setQuery({ from, to, date }));
    fetchResults({ searchType: t, from, to, date });
  }, [searchParams.get('type'), searchParams.get('from'), searchParams.get('to'), searchParams.get('date')]);

  useEffect(() => {
    if (type) {
      fetchResults({ searchType: type, from: query.from, to: query.to, date: query.date });
    }
  }, [filters]);

  const fetchResults = async ({ searchType, from, to, date } = {}) => {
    const t = searchType || type;
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const params = { from, to, date, ...filters };
      Object.keys(params).forEach((k) => { if (!params[k] && params[k] !== 0) delete params[k]; });

      const endpoint = t === 'flights' ? '/flights' : t === 'hotels' ? '/hotels' : '/buses';
      const { data } = await api.get(endpoint, { params });
      dispatch(setResults(data.data));
    } catch (err) {
      dispatch(setError('Failed to load results. Please try again.'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const typeIcon = type === 'flights' ? <Plane size={18} /> : type === 'hotels' ? <Hotel size={18} /> : <Bus size={18} />;

  return (
    <div className="min-h-screen bg-[#0F172A]">
      {/* Search header */}
      <div className="bg-[#0A1628] border-b border-[#334155] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar compact={false} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <div className={`lg:w-72 lg:flex-shrink-0 ${showFilter ? 'block' : 'hidden lg:block'}`}>
            <FilterPanel type={type} />
          </div>

          {/* Results */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-white font-semibold">
                  {typeIcon}
                  <span>{results.length} {type.charAt(0).toUpperCase() + type.slice(1)} Found</span>
                </div>
                {(query.from || query.to) && (
                  <span className="text-slate-500 text-sm">
                    {query.from && query.to ? `${query.from} → ${query.to}` : query.to || query.from}
                    {query.date && ` · ${query.date}`}
                  </span>
                )}
              </div>
              <button
                onClick={() => setShowFilter(!showFilter)}
                className="lg:hidden flex items-center gap-2 btn-outline text-sm py-2"
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>
            </div>

            {loading ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : error ? (
              <div className="card p-12 text-center">
                <p className="text-red-400 mb-4">{error}</p>
                <button onClick={fetchResults} className="btn-primary">Retry</button>
              </div>
            ) : results.length === 0 ? (
              <div className="card p-16 text-center">
                <Search size={48} className="text-slate-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
                <p className="text-slate-400 mb-6">Try adjusting your search criteria or removing filters.</p>
                <button onClick={() => { dispatch(setQuery({ from: '', to: '', date: '' })); fetchResults(); }} className="btn-outline">
                  Clear Search
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {type === 'flights' && results.map((f) => <FlightCard key={f._id} flight={f} />)}
                {type === 'hotels' && results.map((h) => <HotelCard key={h._id} hotel={h} />)}
                {type === 'buses' && results.map((b) => <BusCard key={b._id} bus={b} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
