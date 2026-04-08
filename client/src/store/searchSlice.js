import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    type: 'flights', // flights | hotels | buses
    query: {
      from: '',
      to: '',
      date: '',
      returnDate: '',
      guests: 1,
      rooms: 1,
      class: 'Economy',
    },
    results: [],
    loading: false,
    error: null,
    filters: {
      minPrice: 0,
      maxPrice: 100000,
      rating: 0,
      sort: 'price_asc',
    },
  },
  reducers: {
    setSearchType: (state, action) => { state.type = action.payload; },
    setQuery: (state, action) => { state.query = { ...state.query, ...action.payload }; },
    setResults: (state, action) => { state.results = action.payload; },
    setLoading: (state, action) => { state.loading = action.payload; },
    setError: (state, action) => { state.error = action.payload; },
    setFilters: (state, action) => { state.filters = { ...state.filters, ...action.payload }; },
    clearResults: (state) => { state.results = []; state.error = null; },
  },
});

export const { setSearchType, setQuery, setResults, setLoading, setError, setFilters, clearResults } = searchSlice.actions;
export default searchSlice.reducer;
