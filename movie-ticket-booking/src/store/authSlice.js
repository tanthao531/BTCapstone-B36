import { createSlice } from '@reduxjs/toolkit';

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('movie_user') || 'null');
  } catch {
    return null;
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: getStoredUser(),
  },
  reducers: {
    loginSuccess(state, action) {
      state.user = action.payload;
      localStorage.setItem('movie_user', JSON.stringify(action.payload));
    },
    updateUser(state, action) {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('movie_user', JSON.stringify(state.user));
    },
    logout(state) {
      state.user = null;
      localStorage.removeItem('movie_user');
    },
  },
});

export const { loginSuccess, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
