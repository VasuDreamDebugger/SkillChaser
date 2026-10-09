import Course from "../models/Course.js";
import User from "../models/User.js";
import { generateCourseWithGemini } from "../services/courseGenerationService.js";

/**
 * Controller to generate a course with Gemini AI
 * POST /api/ai-courses/generate
 */
export const generateCourse = async (req, res) => {
  try {
    const { prompt, preferences } = req.body || {};

    const effectivePrompt =
      typeof prompt === "string" && prompt.trim()
        ? prompt.trim()
        : "Complete structured learning roadmap";

    const { course, schedule } = await generateCourseWithGemini(
      effectivePrompt,
      preferences
    );

    return res.status(200).json({
      success: true,
      course,
      schedule,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    console.error("AI Course Generation Error:", error.message);

    return res.status(statusCode).json({
      success: false,
      message:
        error.message ||
        "An unexpected error occurred during course generation. Please try again.",
    });
  }
};

/**
 * Controller to persist a generated course for the authenticated student
 * POST /api/ai-courses/save
 */
export const saveGeneratedCourse = async (req, res) => {
  try {
    const auth = req.auth();
    const { userId } = auth;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "You must be signed in to save your personalized course.",
      });
    }

    const { course } = req.body;

    if (!course || !course.courseTitle || !Array.isArray(course.courseContent)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course data provided.",
      });
    }

    // Assign student as educator (owner), save schedule metadata, and enroll them immediately
    const coursePayload = {
      ...course,
      educator: userId,
      enrolledStudents: [userId],
      coursePrice: course.coursePrice ?? 0,
      discount: course.discount ?? 0,
      schedule: req.body.schedule || null,
    };

    const createdCourse = await Course.create(coursePayload);

    // Add to student's enrolled courses list in User model
    await User.findByIdAndUpdate(userId, {
      $addToSet: { enrolledCourses: createdCourse._id },
    });

    return res.status(201).json({
      success: true,
      message: "Course successfully saved and enrolled!",
      courseId: createdCourse._id,
      course: createdCourse,
    });
  } catch (error) {
    console.error("Save Generated Course Error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to save generated course.",
    });
  }
};

/**
 * Controller to fetch schedule metadata for a specific course
 * GET /api/ai-courses/:courseId/schedule
 */
export const getCourseSchedule = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).select(
      "courseTitle schedule",
    );

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      courseTitle: course.courseTitle,
      schedule: course.schedule || null,
    });
  } catch (error) {
    console.error("Fetch Course Schedule Error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch course schedule.",
    });
  }
};
