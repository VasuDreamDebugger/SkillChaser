import { createSlice } from "@reduxjs/toolkit";

const sessionSlice = createSlice({
  name: "session",
  initialState: {
    isLoaded: false,
    isSignedIn: false,
    user: null,
    userData: null,
    isEducator: false,
  },
  reducers: {
    setClerkSession(state, action) {
      state.isLoaded = action.payload.isLoaded;
      state.isSignedIn = action.payload.isSignedIn;
      state.user = action.payload.user || null;
    },
    setUserData(state, action) {
      state.userData = action.payload;
    },
    setIsEducator(state, action) {
      state.isEducator = Boolean(action.payload);
    },
    clearSession(state) {
      state.isSignedIn = false;
      state.user = null;
      state.userData = null;
      state.isEducator = false;
    },
  },
});

export const {
  setClerkSession,
  setUserData,
  setIsEducator,
  clearSession,
} = sessionSlice.actions;
export default sessionSlice.reducer;
