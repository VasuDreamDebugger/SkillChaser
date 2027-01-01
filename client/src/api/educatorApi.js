import { authApi } from "./client";

export const becomeEducator = () =>
  authApi.post("/api/educator/update-role", {});

export const fetchEducatorDashboard = () =>
  authApi.get("/api/educator/dashboard");

export const fetchEducatorCourses = () =>
  authApi.get("/api/educator/courses");

export const fetchEnrolledStudents = () =>
  authApi.get("/api/educator/enrolled-students");

export const addCourse = (formData) =>
  authApi.post("/api/educator/add-course", formData);

export const updateCourse = (courseId, formData) =>
  authApi.put(`/api/educator/course/${courseId}`, formData);
