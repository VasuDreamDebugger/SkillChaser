import { authApi, publicApi } from "./client";

export const fetchAllCourses = (signal) =>
  publicApi.get("/api/course/all", { signal });

export const fetchCourseById = (courseId, signal) =>
  publicApi.get(`/api/course/${courseId}`, { signal });

export const fetchCourseSchedule = (courseId, signal) =>
  publicApi.get(`/api/ai-courses/${courseId}/schedule`, { signal });

export const enrollInCourse = (courseId) =>
  authApi.post("/api/user/purchase", { courseId });

export const fetchEnrolledCourses = (signal) =>
  authApi.get("/api/user/enrolled-courses", { signal });

export const fetchCourseProgress = (courseId, signal) =>
  authApi.post(
    "/api/user/get-course-progress",
    { courseId },
    { signal }
  );

export const fetchCourseProgresses = (courseIds, signal) =>
  authApi.post(
    "/api/user/course-progress",
    { courseIds },
    { signal }
  );

export const updateCourseProgress = (courseId, lectureId) =>
  authApi.post("/api/user/update-course-progress", {
    courseId,
    lectureId,
  });

export const rateCourse = (courseId, rating) =>
  authApi.post("/api/user/add-rating", { courseId, rating });
