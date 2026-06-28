import { createSlice } from '@reduxjs/toolkit';

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    selectedSeats: [],
  },
  reducers: {
    toggleSeat(state, action) {
      const seat = action.payload;
      const exists = state.selectedSeats.find((item) => item.maGhe === seat.maGhe);
      if (exists) {
        state.selectedSeats = state.selectedSeats.filter((item) => item.maGhe !== seat.maGhe);
      } else {
        state.selectedSeats.push(seat);
      }
    },
    clearSeats(state) {
      state.selectedSeats = [];
    },
  },
});

export const { toggleSeat, clearSeats } = bookingSlice.actions;
export default bookingSlice.reducer;
