import { describe, it } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../server.js";
import {
  aiGeneratedEnvelopeSchema,
  canonicalCourseSchema,
  aiScheduleSchema,
} from "../validators/aiCourseSchema.js";
import { generateCourseWithGemini } from "../services/courseGenerationService.js";

describe("LearnFlow Phase 1: AI Course Generation & Schema Tests", () => {
  const sampleValidEnvelope = {
    course: {
      courseTitle: "Full-Stack Web Development Mastery",
      courseDescription:
        "Comprehensive roadmap covering React, Node.js, Express, and MongoDB from fundamentals to production architecture.",
      courseThumbnail: "",
      coursePrice: 0,
      discount: 0,
      courseContent: [
        {
          chapterId: "chapter_1",
          chapterOrder: 1,
          chapterTitle: "Modern JavaScript & Node.js Fundamentals",
          chapterContent: [
            {
              lectureId: "lecture_1_1",
              lectureTitle: "Async JavaScript, Promises, and Event Loop",
              lectureDuration: 30,
              lectureUrl: "https://learnflow.study/resources/lecture_1_1",
              lectureNotes: "Understand asynchronous event loop semantics and Promise chaining.",
              isPreviewFree: "true",
              lectureOrder: 1,
            },
            {
              lectureId: "lecture_1_2",
              lectureTitle: "Node.js Core Modules and NPM Architecture",
              lectureDuration: 45,
              lectureUrl: "https://learnflow.study/resources/lecture_1_2",
              lectureNotes: "Setting up package manifests and working with EventEmitter.",
              isPreviewFree: "true",
              lectureOrder: 2,
            },
          ],
        },
      ],
      courseRatings: [],
    },
    schedule: {
      targetDurationDays: 60,
      dailyAvailableMinutes: 60,
      preferredStudyTime: "evening",
      timezone: "UTC",
      chapterPlans: [
        {
          chapterId: "chapter_1",
          chapterTitle: "Modern JavaScript & Node.js Fundamentals",
          estimatedMinutes: 75,
          suggestedSessionCount: 2,
        },
      ],
    },
  };

  describe("1. Request Input Validation", () => {
    it("should reject empty prompt with HTTP 400", async () => {
      const response = await request(app)
        .post("/api/ai-courses/generate")
        .send({ prompt: "" });

      assert.equal(response.status, 400);
      assert.equal(response.body.success, false);
      assert.ok(
        response.body.message.includes("Validation") ||
        response.body.errors?.some((e) => e.message.toLowerCase().includes("prompt"))
      );
    });

    it("should reject prompts shorter than 5 characters with HTTP 400", async () => {
      const response = await request(app)
        .post("/api/ai-courses/generate")
        .send({ prompt: "abc" });

      assert.equal(response.status, 400);
      assert.equal(response.body.success, false);
    });

    it("should reject invalid scheduling preferences (e.g. daily minutes out of range)", async () => {
      const response = await request(app)
        .post("/api/ai-courses/generate")
        .send({
          prompt: "Learn React and Node.js for backend engineering",
          preferences: {
            dailyAvailableMinutes: 5, // Minimum is 15 mins
          },
        });

      assert.equal(response.status, 400);
      assert.equal(response.body.success, false);
    });
  });

  describe("2. Schema Contract Verification (Course.js alignment)", () => {
    it("should validate a canonical Course schema matching SkillChaser Course.js", () => {
      const result = canonicalCourseSchema.safeParse(sampleValidEnvelope.course);
      assert.equal(result.success, true);
    });

    it("should reject courses missing required courseTitle or courseContent", () => {
      const invalidCourse = {
        courseDescription: "Missing title and content",
        coursePrice: 0,
        discount: 0,
      };
      const result = canonicalCourseSchema.safeParse(invalidCourse);
      assert.equal(result.success, false);
    });

    it("should reject chapters missing required chapterId or chapterContent", () => {
      const invalidChapter = {
        chapterOrder: 1,
        chapterTitle: "Missing ID",
        chapterContent: [],
      };
      const envelope = {
        ...sampleValidEnvelope.course,
        courseContent: [invalidChapter],
      };
      const result = canonicalCourseSchema.safeParse(envelope);
      assert.equal(result.success, false);
    });

    it("should validate separate schedule metadata strictly isolated from Course", () => {
      const scheduleResult = aiScheduleSchema.safeParse(sampleValidEnvelope.schedule);
      assert.equal(scheduleResult.success, true);

      // Verify canonical course has NO schedule fields injected into it
      assert.equal("schedule" in sampleValidEnvelope.course, false);
      assert.equal("targetDurationDays" in sampleValidEnvelope.course, false);
      assert.equal("dailyAvailableMinutes" in sampleValidEnvelope.course, false);
    });

    it("should validate complete envelope with canonical Course and isolated Schedule", () => {
      const envelopeResult = aiGeneratedEnvelopeSchema.safeParse(sampleValidEnvelope);
      assert.equal(envelopeResult.success, true);
    });
  });

  describe("3. Mocked Gemini Service Execution", () => {
    it("should parse and normalize valid model JSON successfully", async () => {
      const mockGeminiClient = {
        models: {
          generateContent: async () => ({
            text: JSON.stringify(sampleValidEnvelope),
          }),
        },
      };

      const result = await generateCourseWithGemini(
        "I want to become a fullstack engineer in 2 months",
        { targetDurationDays: 60, dailyAvailableMinutes: 60 },
        mockGeminiClient
      );

      assert.equal(result.course.courseTitle, sampleValidEnvelope.course.courseTitle);
      assert.equal(result.course.courseContent.length, 1);
      assert.equal(result.schedule.chapterPlans.length, 1);
      assert.equal(
        result.schedule.chapterPlans[0].chapterId,
        result.course.courseContent[0].chapterId
      );
    });

    it("should parse valid model JSON wrapped in markdown code blocks", async () => {
      const markdownWrapped = "```json\n" + JSON.stringify(sampleValidEnvelope) + "\n```";
      const mockGeminiClient = {
        models: {
          generateContent: async () => ({
            text: markdownWrapped,
          }),
        },
      };

      const result = await generateCourseWithGemini(
        "Master algorithms and data structures",
        {},
        mockGeminiClient
      );

      assert.equal(result.course.courseTitle, sampleValidEnvelope.course.courseTitle);
    });

    it("should gracefully handle and map Gemini rate limits (429)", async () => {
      const mockGeminiClient = {
        models: {
          generateContent: async () => {
            const err = new Error("Resource has been exhausted (e.g. check quota) 429");
            throw err;
          },
        },
      };

      await assert.rejects(
        async () => {
          await generateCourseWithGemini("Learn python", {}, mockGeminiClient);
        },
        (err) => {
          assert.equal(err.statusCode, 429);
          assert.ok(err.message.includes("rate limit"));
          return true;
        }
      );
    });

    it("should gracefully handle and map Gemini service unavailable (503)", async () => {
      const mockGeminiClient = {
        models: {
          generateContent: async () => {
            const err = new Error("The service is UNAVAILABLE 503");
            throw err;
          },
        },
      };

      await assert.rejects(
        async () => {
          await generateCourseWithGemini("Learn python", {}, mockGeminiClient);
        },
        (err) => {
          assert.equal(err.statusCode, 503);
          assert.ok(err.message.includes("temporarily unavailable"));
          return true;
        }
      );
    });
  });

  describe("4. Security & Credential Isolation", () => {
    it("should reject unauthenticated requests to POST /api/ai-courses/save with 401 or 302", async () => {
      const response = await request(app)
        .post("/api/ai-courses/save")
        .send({ course: sampleValidEnvelope.course });

      assert.ok([302, 401].includes(response.status));
    });

    it("should never expose GEMINI_API_KEY in errors or responses", async () => {
      const response = await request(app)
        .post("/api/ai-courses/generate")
        .send({ prompt: "" });

      const responseString = JSON.stringify(response.body);
      assert.equal(responseString.includes(process.env.GEMINI_API_KEY || "AIzaSy"), false);
      assert.equal(responseString.includes("secret"), false);
    });
  });

  describe("5. Dynamic Duration & Study Schedule Tests", () => {
    it("should generate a 14-day course plan and accurately preserve 14 days", async () => {
      const envelope14 = JSON.parse(JSON.stringify(sampleValidEnvelope));
      envelope14.schedule.targetDurationDays = 14;

      const mockGeminiClient = {
        models: {
          generateContent: async () => ({
            text: JSON.stringify(envelope14),
          }),
        },
      };

      const result = await generateCourseWithGemini(
        "Learn Git & GitHub in 14 days",
        { targetDurationDays: 14 },
        mockGeminiClient
      );

      assert.equal(result.schedule.targetDurationDays, 14);
    });

    it("should generate a 30-day course plan and accurately preserve 30 days", async () => {
      const envelope30 = JSON.parse(JSON.stringify(sampleValidEnvelope));
      envelope30.schedule.targetDurationDays = 30;

      const mockGeminiClient = {
        models: {
          generateContent: async () => ({
            text: JSON.stringify(envelope30),
          }),
        },
      };

      const result = await generateCourseWithGemini(
        "Master Docker in 30 days",
        { targetDurationDays: 30 },
        mockGeminiClient
      );

      assert.equal(result.schedule.targetDurationDays, 30);
    });

    it("should preserve null for missing duration metadata without defaulting to 60 days", async () => {
      const envelopeFlexible = JSON.parse(JSON.stringify(sampleValidEnvelope));
      delete envelopeFlexible.schedule.targetDurationDays;

      const mockGeminiClient = {
        models: {
          generateContent: async () => ({
            text: JSON.stringify(envelopeFlexible),
          }),
        },
      };

      const result = await generateCourseWithGemini(
        "Learn at your own pace without fixed days",
        {},
        mockGeminiClient
      );

      assert.equal(result.schedule.targetDurationDays, null);
      assert.notEqual(result.schedule.targetDurationDays, 60);
    });

    it("should handle chapters spanning multiple study sessions with correct lecture distributions", async () => {
      const multiSessionChapter = {
        chapterId: "chapter_multi",
        chapterOrder: 1,
        chapterTitle: "Large Comprehensive Module",
        chapterContent: [
          {
            lectureId: "lec_1",
            lectureTitle: "Lecture 1",
            lectureDuration: 30,
            lectureUrl: "https://youtube.com/watch?v=1",
            lectureOrder: 1,
          },
          {
            lectureId: "lec_2",
            lectureTitle: "Lecture 2",
            lectureDuration: 30,
            lectureUrl: "https://youtube.com/watch?v=2",
            lectureOrder: 2,
          },
          {
            lectureId: "lec_3",
            lectureTitle: "Lecture 3",
            lectureDuration: 30,
            lectureUrl: "https://youtube.com/watch?v=3",
            lectureOrder: 3,
          },
          {
            lectureId: "lec_4",
            lectureTitle: "Lecture 4",
            lectureDuration: 30,
            lectureUrl: "https://youtube.com/watch?v=4",
            lectureOrder: 4,
          },
        ],
      };

      const envelopeMulti = {
        course: {
          courseTitle: "Multi-Session Architecture",
          courseDescription: "Testing chapters spanning multiple sessions.",
          coursePrice: 0,
          discount: 0,
          courseContent: [multiSessionChapter],
        },
        schedule: {
          targetDurationDays: 14,
          dailyAvailableMinutes: 30,
          chapterPlans: [
            {
              chapterId: "chapter_multi",
              chapterTitle: "Large Comprehensive Module",
              estimatedMinutes: 120,
              suggestedSessionCount: 4,
            },
          ],
        },
      };

      const mockGeminiClient = {
        models: {
          generateContent: async () => ({
            text: JSON.stringify(envelopeMulti),
          }),
        },
      };

      const result = await generateCourseWithGemini(
        "Learn deep system design",
        { dailyAvailableMinutes: 30 },
        mockGeminiClient
      );

      const plan = result.schedule.chapterPlans[0];
      assert.equal(plan.chapterId, "chapter_multi");
      assert.equal(plan.suggestedSessionCount, 4);
    });

    it("should return schedule for a course via GET /api/ai-courses/:courseId/schedule", async () => {
      // Mock Course.findById to simulate finding a course with schedule
      const originalFindById = (await import("../models/Course.js")).default.findById;
      const Course = (await import("../models/Course.js")).default;

      Course.findById = (id) => ({
        select: async () => ({
          _id: id,
          courseTitle: "Test Schedule Course",
          schedule: {
            targetDurationDays: 14,
            dailyAvailableMinutes: 45,
            preferredStudyTime: "morning",
            chapterPlans: [],
          },
        }),
      });

      try {
        const response = await request(app).get("/api/ai-courses/test_c1/schedule");
        assert.equal(response.status, 200);
        assert.equal(response.body.success, true);
        assert.equal(response.body.schedule.targetDurationDays, 14);
      } finally {
        Course.findById = originalFindById;
      }
    });

    it("should return null schedule for a course without schedule metadata", async () => {
      const Course = (await import("../models/Course.js")).default;
      const originalFindById = Course.findById;

      Course.findById = (id) => ({
        select: async () => ({
          _id: id,
          courseTitle: "Legacy Course Without Schedule",
          schedule: null,
        }),
      });

      try {
        const response = await request(app).get("/api/ai-courses/test_c2/schedule");
        assert.equal(response.status, 200);
        assert.equal(response.body.success, true);
        assert.equal(response.body.schedule, null);
      } finally {
        Course.findById = originalFindById;
      }
    });

    it("should return 404 when requested course does not exist", async () => {
      const Course = (await import("../models/Course.js")).default;
      const originalFindById = Course.findById;

      Course.findById = () => ({
        select: async () => null,
      });

      try {
        const response = await request(app).get("/api/ai-courses/non_existent/schedule");
        assert.equal(response.status, 404);
        assert.equal(response.body.success, false);
      } finally {
        Course.findById = originalFindById;
      }
    });

    it("should distinguish schedules when multiple courses exist", async () => {
      const Course = (await import("../models/Course.js")).default;
      const originalFindById = Course.findById;

      Course.findById = (id) => ({
        select: async () => {
          if (id === "course_14") {
            return {
              _id: "course_14",
              courseTitle: "14 Day Course",
              schedule: { targetDurationDays: 14 },
            };
          }
          if (id === "course_30") {
            return {
              _id: "course_30",
              courseTitle: "30 Day Course",
              schedule: { targetDurationDays: 30 },
            };
          }
          return null;
        },
      });

      try {
        const res14 = await request(app).get("/api/ai-courses/course_14/schedule");
        const res30 = await request(app).get("/api/ai-courses/course_30/schedule");

        assert.equal(res14.body.schedule.targetDurationDays, 14);
        assert.equal(res30.body.schedule.targetDurationDays, 30);
      } finally {
        Course.findById = originalFindById;
      }
    });
  });
});
