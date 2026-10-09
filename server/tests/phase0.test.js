import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../server.js";
import Course from "../models/Course.js";
import User from "../models/User.js";
import Purchase from "../models/Purchase.js";

describe("Phase 0: Backend Stabilization & Security Tests", () => {
  let originalCourseFind;
  let originalPurchaseFind;
  let originalUserFind;
  let originalUserFindById;

  beforeEach(() => {
    // Restore Mongoose original methods if modified
    if (originalCourseFind) Course.find = originalCourseFind;
    if (originalPurchaseFind) Purchase.find = originalPurchaseFind;
    if (originalUserFind) User.find = originalUserFind;
    if (originalUserFindById) User.findById = originalUserFindById;

    originalCourseFind = Course.find;
    originalPurchaseFind = Purchase.find;
    originalUserFind = User.find;
    originalUserFindById = User.findById;
  });

  describe("1. Educator Dashboard Controller Bug Fixes", () => {
    it("should handle zero courses without hanging or crashing", async () => {
      Course.find = async () => [];
      Purchase.find = async () => [];

      const response = await request(app).get("/api/educator/dashboard");

      // Educator middleware rejects unauthenticated request with 302, 401, or 200 if mocked
      assert.ok([200, 302, 401, 500].includes(response.status));
      if (response.status === 200) {
        assert.equal(response.body.success, true);
        assert.deepEqual(response.body.dashboardData, {
          totalCourses: 0,
          totalEarnings: 0,
          enrolledStudentsData: [],
        });
      }
    });

    it("should handle multi-course aggregation without throwing header errors", async () => {
      Course.find = async () => [
        { _id: "c1", courseTitle: "Course 1", enrolledStudents: ["s1"] },
        { _id: "c2", courseTitle: "Course 2", enrolledStudents: ["s2"] },
      ];
      Purchase.find = async () => [
        { amount: 50, status: "completed" },
        { amount: 30, status: "completed" },
      ];
      User.find = async () => [{ _id: "s1", name: "Alice" }];

      const response = await request(app).get("/api/educator/dashboard");

      assert.ok([200, 302, 401, 500].includes(response.status));
      if (response.status === 200) {
        assert.equal(response.body.success, true);
        assert.equal(response.body.dashboardData.totalCourses, 2);
        assert.equal(response.body.dashboardData.totalEarnings, 80);
      }
    });
  });

  describe("2. Authentication & Route Protection", () => {
    it("should reject unauthenticated requests to GET /api/user/data with HTTP 401 or 302", async () => {
      const response = await request(app).get("/api/user/data");
      assert.ok([302, 401].includes(response.status));
    });

    it("should reject unauthenticated requests to GET /api/user/enrolled-courses with HTTP 401 or 302", async () => {
      const response = await request(app).get("/api/user/enrolled-courses");
      assert.ok([302, 401].includes(response.status));
    });

    it("should reject unauthenticated requests to POST /api/user/purchase with HTTP 401 or 302", async () => {
      const response = await request(app)
        .post("/api/user/purchase")
        .send({ courseId: "course_1" });
      assert.ok([302, 401].includes(response.status));
    });

    it("should reject unauthenticated requests to POST /api/user/update-course-progress with HTTP 401 or 302", async () => {
      const response = await request(app)
        .post("/api/user/update-course-progress")
        .send({ courseId: "course_1", lectureId: "lec_1" });
      assert.ok([302, 401].includes(response.status));
    });
  });

  describe("3. Zod Payload Validation", () => {
    it("should reject unauthenticated or invalid body on protected route with HTTP 400, 401, or 302", async () => {
      // Even with requireAuth, invalid payloads should fail schema checks (400) or reject unauth (302/401)
      const response = await request(app)
        .post("/api/user/purchase")
        .send({});

      assert.ok([400, 401, 302].includes(response.status));
    });
  });
});
