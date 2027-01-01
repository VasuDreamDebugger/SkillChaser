import express from "express";
import { requireAuth } from "@clerk/express";
import { z } from "zod";
import {
  getUser,
  updateUserProfile,
  userEnrolledCourses,
  updateUserCourseProgress,
  getUserCourseProgress,
  getUserCourseProgresses,
  addUserRating,
  purchaseCourse,
} from "../controllers/userController.js";
import { validateRequest } from "../middlewares/validateMiddleware.js";

const userRouter = express.Router();

// Zod Request Schemas
const purchaseSchema = {
  body: z.object({
    courseId: z.string({ required_error: "Course ID is required" }).min(1, "Course ID cannot be empty"),
  }),
};

const updateProgressSchema = {
  body: z.object({
    courseId: z.string({ required_error: "Course ID is required" }).min(1, "Course ID cannot be empty"),
    lectureId: z.string({ required_error: "Lecture ID is required" }).min(1, "Lecture ID cannot be empty"),
  }),
};

const getProgressSchema = {
  body: z.object({
    courseId: z.string({ required_error: "Course ID is required" }).min(1, "Course ID cannot be empty"),
  }),
};

const getProgressesSchema = {
  body: z.object({
    courseIds: z
      .array(z.string({ required_error: "Course ID is required" }).min(1))
      .max(100),
  }),
};

const addRatingSchema = {
  body: z.object({
    courseId: z.string({ required_error: "Course ID is required" }).min(1, "Course ID cannot be empty"),
    rating: z
      .number({ required_error: "Rating is required" })
      .min(1, "Rating must be at least 1")
      .max(5, "Rating cannot exceed 5"),
  }),
};

const updateProfileSchema = {
  body: z.object({
    skillLevel: z.enum(["Beginner", "Intermediate", "Advanced"]).optional(),
    targetGoal: z.string().optional(),
    dailyAvailableHours: z.number().min(0.5).max(24).optional(),
    preferredStudyTime: z.enum(["Morning", "Evening", "Night"]).optional(),
    timezone: z.string().optional(),
  }),
};

// All user routes protected with Clerk authentication and input validation
userRouter.get("/data", requireAuth(), getUser);
userRouter.put("/profile", requireAuth(), validateRequest(updateProfileSchema), updateUserProfile);
userRouter.get("/enrolled-courses", requireAuth(), userEnrolledCourses);
userRouter.post("/purchase", requireAuth(), validateRequest(purchaseSchema), purchaseCourse);
userRouter.post("/update-course-progress", requireAuth(), validateRequest(updateProgressSchema), updateUserCourseProgress);
userRouter.post("/get-course-progress", requireAuth(), validateRequest(getProgressSchema), getUserCourseProgress);
userRouter.post("/course-progress", requireAuth(), validateRequest(getProgressesSchema), getUserCourseProgresses);
userRouter.post("/add-rating", requireAuth(), validateRequest(addRatingSchema), addUserRating);

export default userRouter;
