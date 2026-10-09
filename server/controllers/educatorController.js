import { clerkClient } from "@clerk/express";
import Course from "../models/Course.js";
import Purchase from "../models/Purchase.js";
import { v2 as cloudinary } from "cloudinary";
import User from "../models/User.js";

export const updateRoleToEducator = async (req, res) => {
  try {
    console.log("Updating user role to educator");

    // Always call req.auth() as a function
    const auth = req.auth();
    console.log(auth);

    if (!auth.userId) {
      return res.status(401).json({ error: "Unauthorized: No userId found" });
    }

    const { userId } = auth;

    // Update Clerk metadata
    await clerkClient.users.updateUserMetadata(userId, {
      publicMetadata: { role: "educator" },
    });

    console.log(`User ${userId} role updated to educator`);
    res.status(200).json({ message: "Role updated to educator" });
  } catch (error) {
    console.error("Failed to update role:", error);
    res.status(500).json({ error: "Server error" });
  }
};

//Add New Course

export const addCourse = async (req, res) => {
  try {
    const { courseData } = req.body;
    const imageFile = req.file;
    const auth = req.auth();
    const { userId } = auth;

    if (!imageFile)
      return res.json({ success: false, message: "courseThumbnail not found" });

    const parsedCourseData = await JSON.parse(courseData);
    parsedCourseData.educator = userId;
    const newCourse = await Course.create(parsedCourseData);
    const imageUpload = await cloudinary.uploader.upload(imageFile.path);
    newCourse.courseThumbnail = imageUpload.secure_url;
    await newCourse.save();

    return res.json({ success: true, message: "Course Added" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Update existing course
export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { courseData } = req.body;
    const imageFile = req.file;
    const auth = req.auth();
    const { userId } = auth;

    const course = await Course.findById(id);
    if (!course) {
      return res.json({ success: false, message: "Course not found" });
    }

    if (course.educator !== userId) {
      return res.json({ success: false, message: "Unauthorized to update this course" });
    }

    const parsedCourseData = await JSON.parse(courseData);
    
    course.courseTitle = parsedCourseData.courseTitle || course.courseTitle;
    course.courseDescription = parsedCourseData.courseDescription || course.courseDescription;
    course.coursePrice = parsedCourseData.coursePrice !== undefined ? parsedCourseData.coursePrice : course.coursePrice;
    course.discount = parsedCourseData.discount !== undefined ? parsedCourseData.discount : course.discount;
    course.courseContent = parsedCourseData.courseContent || course.courseContent;

    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(imageFile.path);
      course.courseThumbnail = imageUpload.secure_url;
    }

    await course.save();

    return res.json({ success: true, message: "Course Updated Successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

//get Educator Courses
export const getEducatorCourses = async (req, res) => {
  try {
    const auth = req.auth();
    const { userId } = auth;
    const courses = await Course.find({ educator: userId });
    return res.json({ success: true, courses });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get Educator Dashboard Data
export const getEducatorDashboardData = async (req, res) => {
  try {
    const auth = req.auth();
    const { userId } = auth;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    // Fetch necessary data for the educator dashboard
    const courses = await Course.find({ educator: userId });
    const totalCourses = courses.length;
    const courseIds = courses.map((course) => course._id);

    const purchases = await Purchase.find({
      courseId: { $in: courseIds },
      status: "completed",
    });

    const totalEarnings = purchases.reduce((total, purchase) => {
      return total + purchase.amount;
    }, 0);
    //collect unique student ids with their course titles
    const enrolledStudentsData = [];
    for (const course of courses) {
      if (course.enrolledStudents && course.enrolledStudents.length > 0) {
        const students = await User.find(
          { _id: { $in: course.enrolledStudents } },
          "name imageUrl"
        );
        students.forEach((student) => {
          enrolledStudentsData.push({
            student,
            courseTitle: course.courseTitle,
          });
        });
      }
    }

    return res.json({
      success: true,
      dashboardData: {
        totalCourses,
        totalEarnings,
        enrolledStudentsData,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

//get enrolled students with purchase data

export const getEnrolledStudentsData = async (req, res) => {
  try {
    const auth = req.auth();
    const { userId } = auth;
    const courses = await Course.find({ educator: userId });
    const courseIds = courses.map((course) => course._id);
    const purchases = await Purchase.find({
      courseId: { $in: courseIds },
      status: "completed",
    })
      .populate("userId", "name imageUrl")
      .populate("courseId", "courseTitle");
    const enrolledStudents = purchases.map((purchase) => ({
      student: {
        name: purchase.userId,
        imageUrl: purchase.userId.imageUrl,
      },
      courseTitle: purchase.courseId.courseTitle,
      purchaseDate: purchase.createdAt,
    }));
    res.json({ success: true, enrolledStudents });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
