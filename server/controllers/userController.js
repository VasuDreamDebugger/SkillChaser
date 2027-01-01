import User from "../models/User.js";
import Course from "../models/Course.js";
import Purchase from "../models/Purchase.js";
import Stripe from "stripe";
import "dotenv/config";
import CourseProgress from "../models/CourseProgress.js";

// Get User Profile Data
export const getUser = async (req, res) => {
  try {
    const auth = req.auth();
    const { userId } = auth;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update User Profile Preferences
export const updateUserProfile = async (req, res) => {
  try {
    const auth = req.auth();
    const { userId } = auth;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { skillLevel, targetGoal, dailyAvailableHours, preferredStudyTime, timezone } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (skillLevel !== undefined) user.skillLevel = skillLevel;
    if (targetGoal !== undefined) user.targetGoal = targetGoal;
    if (dailyAvailableHours !== undefined) user.dailyAvailableHours = dailyAvailableHours;
    if (preferredStudyTime !== undefined) user.preferredStudyTime = preferredStudyTime;
    if (timezone !== undefined) user.timezone = timezone;

    await user.save();
    return res.json({ success: true, message: "Profile updated successfully", user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get User Enrolled Courses
export const userEnrolledCourses = async (req, res) => {
  try {
    const auth = req.auth();
    const { userId } = auth;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const userData = await User.findById(userId).populate({
      path: "enrolledCourses",
    });

    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, enrolledCourses: userData.enrolledCourses || [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Purchase course controller
export const purchaseCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const auth = req.auth();
    const { userId } = auth;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (!courseId) {
      return res
        .status(400)
        .json({ success: false, message: "Course ID is required" });
    }

    const { origin } = req.headers;
    const courseData = await Course.findById(courseId);
    if (!courseData) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    const purchaseData = {
      courseId: courseData._id,
      userId,
      amount: (
        courseData.coursePrice -
        (courseData.discount * courseData.coursePrice) / 100
      ).toFixed(2),
    };

    const newPurchase = await Purchase.create(purchaseData);

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const currency = "usd";
    const line_items = [
      {
        price_data: {
          currency,
          product_data: {
            name: courseData.courseTitle,
          },
          unit_amount: Math.round(newPurchase.amount * 100),
        },
        quantity: 1,
      },
    ];
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${origin || "http://localhost:5173"}/loading/my-enrollments`,
      cancel_url: `${origin || "http://localhost:5173"}/`,
      metadata: { purchaseId: newPurchase._id.toString() },
    });
    res.json({ success: true, session_url: session.url });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update user course progress with enrollment check
export const updateUserCourseProgress = async (req, res) => {
  try {
    const { courseId, lectureId } = req.body;
    const auth = req.auth();
    const { userId } = auth;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    // Resource ownership / enrollment check
    const user = await User.findById(userId);
    if (!user || !user.enrolledCourses.includes(courseId)) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You are not enrolled in this course",
      });
    }

    let progressData = await CourseProgress.findOne({ userId, courseId });
    if (progressData) {
      if (progressData.lectureCompleted.includes(lectureId)) {
        return res.json({
          success: true,
          message: "Lecture Already Completed",
        });
      }
      progressData.lectureCompleted.push(lectureId);
      await progressData.save();
    } else {
      progressData = await CourseProgress.create({
        userId,
        courseId,
        lectureCompleted: [lectureId],
      });
    }
    res.json({ success: true, message: "Progress Updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user course progress with enrollment check
export const getUserCourseProgress = async (req, res) => {
  try {
    const { courseId } = req.body;
    const auth = req.auth();
    const { userId } = auth;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    // Resource ownership / enrollment check
    const user = await User.findById(userId);
    if (!user || !user.enrolledCourses.includes(courseId)) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: You are not enrolled in this course",
      });
    }

    const progressData = await CourseProgress.findOne({ userId, courseId });
    res.json({ success: true, progressData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get progress for multiple enrolled courses in one request
export const getUserCourseProgresses = async (req, res) => {
  try {
    const auth = req.auth();
    const { userId } = auth;
    const { courseIds } = req.body;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (!Array.isArray(courseIds) || courseIds.length === 0) {
      return res.json({ success: true, progress: {} });
    }

    const user = await User.findById(userId).select("enrolledCourses");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const enrolledIds = new Set(
      (user.enrolledCourses || []).map((courseId) => courseId.toString())
    );
    const allowedCourseIds = courseIds.filter((courseId) =>
      enrolledIds.has(courseId.toString())
    );

    if (allowedCourseIds.length === 0) {
      return res.json({ success: true, progress: {} });
    }

    const progressRows = await CourseProgress.find({
      userId,
      courseId: { $in: allowedCourseIds },
    });

    const progress = {};
    allowedCourseIds.forEach((courseId) => {
      const row = progressRows.find(
        (item) => item.courseId.toString() === courseId.toString()
      );
      progress[courseId.toString()] = row
        ? row.lectureCompleted
        : [];
    });

    return res.json({ success: true, progress });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Add user course rating with enrollment check
export const addUserRating = async (req, res) => {
  try {
    const { courseId, rating } = req.body;
    const auth = req.auth();
    const { userId } = auth;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (!courseId || !rating) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    const courseData = await Course.findById(courseId);
    if (!courseData) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }
    const user = await User.findById(userId);
    if (!user || !user.enrolledCourses.includes(courseId)) {
      return res
        .status(403)
        .json({ success: false, message: "User not enrolled in the course" });
    }

    const existingRatingIndex = courseData.courseRatings.findIndex(
      (r) => r.userId === userId
    );
    if (existingRatingIndex > -1) {
      courseData.courseRatings[existingRatingIndex].rating = rating;
    } else {
      courseData.courseRatings.push({ userId, rating });
    }
    await courseData.save();
    res.json({ success: true, message: "Rating added/updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
