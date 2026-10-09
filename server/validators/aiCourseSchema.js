import { z } from "zod";

// Request schema for generating a course
export const generateCourseRequestSchema = {
  body: z.object({
    prompt: z.string().optional().default("Complete structured learning roadmap"),
    preferences: z
      .object({
        targetDurationDays: z.number().int().min(1).max(365).optional().nullable(),
        dailyAvailableMinutes: z.number().int().min(15).max(720).optional().nullable(),
        preferredStudyTime: z
          .enum(["morning", "afternoon", "evening", "night"])
          .optional()
          .nullable(),
        timezone: z.string().trim().max(100).optional().nullable(),
      })
      .optional(),
  }),
};

// Canonical Lecture schema strictly matching Course.js lectureSchema
export const canonicalLectureSchema = z.object({
  lectureId: z.string().min(1, "lectureId is required"),
  lectureTitle: z.string().min(1, "lectureTitle is required"),
  lectureDuration: z
    .number()
    .positive("lectureDuration must be positive")
    .default(30),
  lectureUrl: z.string().min(1, "lectureUrl is required"),
  lectureNotes: z.string().optional().default(""),
  isPreviewFree: z.string().optional().default("true"),
  lectureOrder: z.number().int().min(1, "lectureOrder must be >= 1"),
});

// Canonical Chapter schema strictly matching Course.js chapterSchema
export const canonicalChapterSchema = z.object({
  chapterId: z.string().min(1, "chapterId is required"),
  chapterOrder: z.number().int().min(1, "chapterOrder must be >= 1"),
  chapterTitle: z.string().min(1, "chapterTitle is required"),
  chapterContent: z
    .array(canonicalLectureSchema)
    .min(1, "Each chapter must contain at least one lecture"),
});

// Canonical Course schema strictly matching Course.js courseSchema
export const canonicalCourseSchema = z.object({
  courseTitle: z.string().min(1, "courseTitle is required"),
  courseDescription: z.string().min(1, "courseDescription is required"),
  courseThumbnail: z.string().optional().default(""),
  coursePrice: z.number().min(0).default(0),
  discount: z.number().min(0).max(100).default(0),
  courseContent: z
    .array(canonicalChapterSchema)
    .min(1, "Course must have at least one chapter"),
  courseRatings: z
    .array(
      z.object({
        userId: z.string(),
        rating: z.number().min(1).max(5),
      })
    )
    .optional()
    .default([]),
});

// Scheduling metadata kept strictly isolated from the canonical Course document
export const chapterPlanSchema = z.object({
  chapterId: z.string().min(1),
  chapterTitle: z.string().optional(),
  estimatedMinutes: z.number().positive(),
  suggestedSessionCount: z.number().int().min(1),
});

export const aiScheduleSchema = z.object({
  targetDurationDays: z.number().int().min(1).max(365).optional().nullable(),
  dailyAvailableMinutes: z.number().int().min(15).max(720).optional().nullable(),
  preferredStudyTime: z
    .enum(["morning", "afternoon", "evening", "night"])
    .optional()
    .nullable()
    .default("evening"),
  timezone: z.string().optional().default("UTC"),
  chapterPlans: z.array(chapterPlanSchema).min(1),
});

// Complete AI Response envelope matching PART 7 & 8 specification
export const aiGeneratedEnvelopeSchema = z.object({
  course: canonicalCourseSchema,
  schedule: aiScheduleSchema,
});

// Request schema for saving a generated course
export const saveCourseRequestSchema = {
  body: z.object({
    course: canonicalCourseSchema,
    schedule: aiScheduleSchema.optional(),
  }),
};
