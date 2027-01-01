import { authApi, publicApi } from "./client";

export const generateCourse = (prompt, preferences, signal) =>
  publicApi.post(
    "/api/ai-courses/generate",
    { prompt, preferences },
    { signal }
  );

export const saveGeneratedCourse = (course, schedule) =>
  authApi.post("/api/ai-courses/save", { course, schedule });

export const fetchCourseSchedule = (courseId, signal) =>
  publicApi.get(`/api/ai-courses/${courseId}/schedule`, { signal });
