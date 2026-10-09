import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    // LearnFlow student profile preferences
    skillLevel: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    targetGoal: {
      type: String,
      default: "",
    },
    dailyAvailableHours: {
      type: Number,
      min: 0.5,
      max: 24,
      default: 2,
    },
    preferredStudyTime: {
      type: String,
      enum: ["Morning", "Evening", "Night"],
      default: "Evening",
    },
    timezone: {
      type: String,
      default: "UTC",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;

