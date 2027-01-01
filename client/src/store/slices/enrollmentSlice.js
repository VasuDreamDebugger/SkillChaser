import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchEnrolledCourses,
  fetchCourseProgresses,
} from "../../api/courseApi";
import { normalizeApiError } from "../../api/client";

export const loadEnrolledCourses = createAsyncThunk(
  "enrollment/loadEnrolledCourses",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await fetchEnrolledCourses();
      if (!data.success) throw new Error(data.message);
      return data.enrolledCourses || [];
    } catch (error) {
      return rejectWithValue(normalizeApiError(error));
    }
  }
);

export const loadCourseProgresses = createAsyncThunk(
  "enrollment/loadCourseProgresses",
  async (courseIds, { rejectWithValue }) => {
    try {
      const { data } = await fetchCourseProgresses(courseIds);
      if (!data.success) throw new Error(data.message);
      return data.progress || {};
    } catch (error) {
      return rejectWithValue(normalizeApiError(error));
    }
  }
);

const enrollmentSlice = createSlice({
  name: "enrollment",
  initialState: {
    courses: [],
    progressByCourseId: {},
    status: "idle",
    progressStatus: "idle",
    error: null,
  },
  reducers: {
    clearEnrollments(state) {
      state.courses = [];
      state.progressByCourseId = {};
      state.status = "idle";
      state.progressStatus = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadEnrolledCourses.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadEnrolledCourses.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.courses = action.payload;
      })
      .addCase(loadEnrolledCourses.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Unable to load enrollments.";
      })
      .addCase(loadCourseProgresses.pending, (state) => {
        state.progressStatus = "loading";
      })
      .addCase(loadCourseProgresses.fulfilled, (state, action) => {
        state.progressStatus = "succeeded";
        state.progressByCourseId = action.payload;
      })
      .addCase(loadCourseProgresses.rejected, (state, action) => {
        state.progressStatus = "failed";
        state.error = action.payload || "Unable to load progress.";
      });
  },
});

export const { clearEnrollments } = enrollmentSlice.actions;
export default enrollmentSlice.reducer;
