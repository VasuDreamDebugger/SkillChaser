import express from "express";
import { requireAuth } from "@clerk/express";
import {
  generateCourse,
  saveGeneratedCourse,
  getCourseSchedule,
} from "../controllers/aiCourseController.js";
import { validateRequest } from "../middlewares/validateMiddleware.js";
import {
  generateCourseRequestSchema,
  saveCourseRequestSchema,
} from "../validators/aiCourseSchema.js";

const aiCourseRouter = express.Router();

// Public endpoint for students to generate personalized course previews
aiCourseRouter.post(
  "/generate",
  validateRequest(generateCourseRequestSchema),
  generateCourse,
);

// Protected endpoint to save and enroll in the generated course
aiCourseRouter.post(
  "/save",
  requireAuth(),
  validateRequest(saveCourseRequestSchema),
  saveGeneratedCourse,
);

// Public/student endpoint to fetch course study schedule
aiCourseRouter.get("/:courseId/schedule", getCourseSchedule);

export default aiCourseRouter;
