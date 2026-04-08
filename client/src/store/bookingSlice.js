import { createSlice } from '@reduxjs/toolkit';

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    selectedItem: null,
    selectedSeats: [],
    selectedRoom: null,
    travelers: 1,
    travelerDetails: [],
    checkIn: '',
    checkOut: '',
    totalAmount: 0,
    currentBooking: null,
    myBookings: [],
    loading: false,
  },
  reducers: {
    setSelectedItem: (state, action) => { state.selectedItem = action.payload; },
    setSelectedSeats: (state, action) => { state.selectedSeats = action.payload; },
    toggleSeat: (state, action) => {
      const seat = action.payload;
      const idx = state.selectedSeats.indexOf(seat);
      if (idx === -1) {
        state.selectedSeats.push(seat);
      } else {
        state.selectedSeats.splice(idx, 1);
      }
    },
    setSelectedRoom: (state, action) => { state.selectedRoom = action.payload; },
    setTravelers: (state, action) => { state.travelers = action.payload; },
    setTravelerDetails: (state, action) => { state.travelerDetails = action.payload; },
    setCheckIn: (state, action) => { state.checkIn = action.payload; },
    setCheckOut: (state, action) => { state.checkOut = action.payload; },
    setTotalAmount: (state, action) => { state.totalAmount = action.payload; },
    setCurrentBooking: (state, action) => { state.currentBooking = action.payload; },
    setMyBookings: (state, action) => { state.myBookings = action.payload; },
    setLoading: (state, action) => { state.loading = action.payload; },
    clearBooking: (state) => {
      state.selectedSeats = [];
      state.selectedRoom = null;
      state.totalAmount = 0;
      state.currentBooking = null;
    },
  },
});

export const {
  setSelectedItem, setSelectedSeats, toggleSeat, setSelectedRoom,
  setTravelers, setTravelerDetails, setCheckIn, setCheckOut,
  setTotalAmount, setCurrentBooking, setMyBookings, setLoading, clearBooking,
} = bookingSlice.actions;
export default bookingSlice.reducer;
