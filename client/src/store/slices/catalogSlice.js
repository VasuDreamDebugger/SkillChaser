import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchAllCourses } from "../../api/courseApi";
import { normalizeApiError } from "../../api/client";

export const loadAllCourses = createAsyncThunk(
  "catalog/loadAllCourses",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await fetchAllCourses();
      if (!data.success) throw new Error(data.message);
      return data.courses;
    } catch (error) {
      return rejectWithValue(normalizeApiError(error));
    }
  }
);

const catalogSlice = createSlice({
  name: "catalog",
  initialState: {
    courses: [],
    status: "idle",
    error: null,
  },
  reducers: {
    clearCatalogError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadAllCourses.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadAllCourses.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.courses = action.payload;
      })
      .addCase(loadAllCourses.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Unable to load courses.";
      });
  },
});

export const { clearCatalogError } = catalogSlice.actions;
export default catalogSlice.reducer;
