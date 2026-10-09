import { getGeminiClient, getGeminiModel } from "../configs/gemini.js";
import { aiGeneratedEnvelopeSchema } from "../validators/aiCourseSchema.js";

/**
 * Builds the curriculum design prompt for Gemini.
 */
const buildPrompt = (prompt, preferences = {}) => {
  const targetDurationDays = preferences.targetDurationDays || null;
  const dailyAvailableMinutes = preferences.dailyAvailableMinutes || null;

  const targetDurationText = targetDurationDays
    ? `${targetDurationDays} days`
    : "Derive approximate duration in days based on the scope and complexity of the topic (e.g. 14, 30, 45, or 60 days)";
  const dailyMinutesText = dailyAvailableMinutes
    ? `${dailyAvailableMinutes} minutes`
    : "Derive realistic daily study time (e.g. 30, 45, or 60 minutes)";
  const preferredStudyTime = preferences.preferredStudyTime || "evening";
  const timezone = preferences.timezone || "UTC";

  return `You are an expert curriculum architect and pedagogy specialist for LearnFlow.
A student wants to achieve the following learning goal:
"${prompt}"

Student Preferences:
- Target Duration: ${targetDurationText}
- Daily Available Study Time: ${dailyMinutesText}
- Preferred Study Time: ${preferredStudyTime}
- Timezone: ${timezone}

TASK:
Design a comprehensive, realistic, and highly structured course with chapters and video lectures with youtube links tailored to this goal, along with separate scheduling metadata.

STRICT CONTRACT REQUIREMENTS:
You MUST respond with a single valid JSON object containing exactly two top-level keys: "course" and "schedule". Do not include Markdown fences (\`\`\`json), explanations, or preamble.

1. "course" object MUST match the exact canonical SkillChaser Course schema:
   - "courseTitle": (string) Compelling, professional title
   - "courseDescription": (string) Clear 2-3 line paragraph overview of what the student will master
   - "coursePrice": 0
   - "discount": 0
   - "courseContent": Array of chapter objects. Each chapter MUST have:
       * "chapterId": (string) e.g., "chapter_1", "chapter_2"
       * "chapterOrder": (number) 1, 2, 3...
       * "chapterTitle": (string) Descriptive chapter theme
       * "chapterContent": Array of lecture objects. Each lecture MUST have:
           - "lectureId": (string) e.g., "lecture_1_1", "lecture_1_2"
           - "lectureTitle": (string) Focused lecture topic
           - "lectureDuration": (number) Realistic study/video time in minutes (e.g., 20, 30, 45)
           - "lectureUrl": (string) valid Youtube video url (e.g., "https://www.youtube.com/watch?v=dQw4w9WgXcQ")
           - "lectureNotes": (string) Concise summary of core concepts and practice tasks
           - "isPreviewFree": "true"
           - "lectureOrder": (number) 1, 2, 3...

2. "schedule" object MUST contain separate scheduling metadata (kept strictly outside the course document):
   - "targetDurationDays": ${targetDurationDays ? targetDurationDays : '(number) Approximate total duration in days (e.g. 14, 30, 45, 60) derived from content and topic scope'}
   - "dailyAvailableMinutes": ${dailyAvailableMinutes ? dailyAvailableMinutes : '(number) Realistic daily study time in minutes (e.g. 30, 45, 60)'}
   - "preferredStudyTime": "${preferredStudyTime}"
   - "timezone": "${timezone}"
   - "chapterPlans": Array of objects mapping each chapter:
       * "chapterId": (string) MUST match the corresponding chapterId in the courseContent
       * "chapterTitle": (string) Chapter title matching the course
       * "estimatedMinutes": (number) Total minutes required for the chapter
       * "suggestedSessionCount": (number) Number of study sessions based on daily study time

Pedagogical Guidelines:
- Sequence topics logically from foundational concepts to advanced practical projects.
- Distribute realistic workload across 4-8 structured chapters with 3-6 actionable lectures per chapter.
- Ensure lecture durations fit comfortably within the student's daily study time constraint.`;
};

/**
 * Strips any residual markdown fences and parses JSON.
 */
const cleanAndParseJson = (text) => {
  if (!text || typeof text !== "string") {
    throw new Error("Empty model response received");
  }

  let cleaned = text.trim();
  // Strip ```json or ``` code fences if present
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  }

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Failed to parse AI output as JSON: ${err.message}`);
  }
};

/**
 * Normalizes and ensures stable unique IDs and field consistency.
 */
const normalizeEnvelope = (rawEnvelope, preferences = {}) => {
  const rawSchedule = rawEnvelope.schedule || {};

  const dailyAvailableMinutes =
    preferences.dailyAvailableMinutes ??
    (typeof rawSchedule.dailyAvailableMinutes === "number" &&
    rawSchedule.dailyAvailableMinutes > 0
      ? rawSchedule.dailyAvailableMinutes
      : 30);

  const preferredStudyTime =
    preferences.preferredStudyTime ||
    rawSchedule.preferredStudyTime ||
    "evening";
  const timezone = preferences.timezone || rawSchedule.timezone || "UTC";

  const course = rawEnvelope.course || {};
  const rawChapters = Array.isArray(course.courseContent)
    ? course.courseContent
    : [];

  const normalizedChapters = rawChapters.map((chap, chapIndex) => {
    const chapterOrder = chap.chapterOrder || chapIndex + 1;
    const chapterId = chap.chapterId || `chapter_${chapterOrder}`;
    const rawLectures = Array.isArray(chap.chapterContent)
      ? chap.chapterContent
      : [];

    const normalizedLectures = rawLectures.map((lec, lecIndex) => {
      const lectureOrder = lec.lectureOrder || lecIndex + 1;
      const lectureId =
        lec.lectureId || `lecture_${chapterOrder}_${lectureOrder}`;
      const lectureDuration =
        typeof lec.lectureDuration === "number" && lec.lectureDuration > 0
          ? lec.lectureDuration
          : 30;

      return {
        lectureId: String(lectureId),
        lectureTitle: String(lec.lectureTitle || `Lecture ${lectureOrder}`),
        lectureDuration,
        lectureUrl:
          lec.lectureUrl || `https://learnflow.study/resources/${lectureId}`,
        lectureNotes: String(lec.lectureNotes || ""),
        isPreviewFree: String(lec.isPreviewFree ?? "true"),
        lectureOrder,
      };
    });

    return {
      chapterId: String(chapterId),
      chapterOrder,
      chapterTitle: String(chap.chapterTitle || `Chapter ${chapterOrder}`),
      chapterContent: normalizedLectures,
    };
  });

  // Calculate chapter plans for schedule
  const sessionTarget = dailyAvailableMinutes || 30;
  let totalEstimatedMinutes = 0;
  const chapterPlans = normalizedChapters.map((chap) => {
    const totalMinutes = chap.chapterContent.reduce(
      (sum, l) => sum + (l.lectureDuration || 30),
      0,
    );
    totalEstimatedMinutes += totalMinutes;
    const suggestedSessions = Math.max(
      1,
      Math.ceil(totalMinutes / sessionTarget),
    );

    return {
      chapterId: chap.chapterId,
      chapterTitle: chap.chapterTitle,
      estimatedMinutes: totalMinutes,
      suggestedSessionCount: suggestedSessions,
    };
  });

  // Approximate target duration in days:
  // 1. From student preference if provided
  // 2. From AI response schedule.targetDurationDays if valid number > 0
  // 3. Fallback: derived from total sessions or content length
  const totalSuggestedSessions = chapterPlans.reduce(
    (sum, cp) => sum + (cp.suggestedSessionCount || 1),
    0
  );

  const rawAiTargetDuration =
    typeof rawSchedule.targetDurationDays === "number" &&
    rawSchedule.targetDurationDays > 0
      ? Math.round(rawSchedule.targetDurationDays)
      : null;

  const targetDurationDays =
    preferences.targetDurationDays ??
    rawAiTargetDuration ??
    Math.max(7, Math.min(180, totalSuggestedSessions || 30));

  return {
    course: {
      courseTitle: String(course.courseTitle || "Personalized Learning Course"),
      courseDescription: String(
        course.courseDescription ||
          "A structured AI-generated course designed for your specific learning goals.",
      ),
      courseThumbnail: String(course.courseThumbnail || ""),
      coursePrice: 0,
      discount: 0,
      courseContent: normalizedChapters,
      courseRatings: [],
    },
    schedule: {
      targetDurationDays,
      dailyAvailableMinutes,
      preferredStudyTime,
      timezone,
      chapterPlans,
    },
  };
};

/**
 * Generates and validates an AI course using Gemini.
 */
export const generateCourseWithGemini = async (
  prompt,
  preferences = {},
  geminiClient = null,
) => {
  const client = geminiClient || getGeminiClient();
  const model = getGeminiModel();
  const contents = buildPrompt(prompt, preferences);

  let rawResponseText = null;

  try {
    const result = await client.models.generateContent({
      model,
      contents,
      config: {
        responseMimeType: "application/json",
      },
    });

    rawResponseText = result.text;
  } catch (error) {
    // Sanitize API provider errors
    const errorMsg = error.message || "";
    if (errorMsg.includes("429") || errorMsg.toLowerCase().includes("quota")) {
      const err = new Error(
        "Gemini rate limit exceeded. Please wait a moment and try again.",
      );
      err.statusCode = 429;
      throw err;
    }
    if (errorMsg.includes("503") || errorMsg.includes("UNAVAILABLE")) {
      const err = new Error(
        "Gemini service is temporarily unavailable. Please try again shortly.",
      );
      err.statusCode = 503;
      throw err;
    }
    const err = new Error(
      "Unable to generate course at this time. Please check server AI configuration.",
    );
    err.statusCode = 502;
    throw err;
  }

  // Parse and normalize output
  const parsed = cleanAndParseJson(rawResponseText);
  const normalized = normalizeEnvelope(parsed, preferences);

  // Validate strictly against canonical Zod schemas
  const validationResult = aiGeneratedEnvelopeSchema.safeParse(normalized);
  if (!validationResult.success) {
    const errorIssues = validationResult.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join(", ");
    const err = new Error(
      `Generated course failed schema validation: ${errorIssues}`,
    );
    err.statusCode = 422;
    throw err;
  }

  return validationResult.data;
};
