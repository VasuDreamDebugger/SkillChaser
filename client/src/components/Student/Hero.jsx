import React, { useState, useEffect, useContext, useRef } from "react";
import { toast } from "react-hot-toast";
import { useClerk, useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext.js";
import CoursePreview from "./CoursePreview.jsx";
import { generateCourse, saveGeneratedCourse } from "../../api/aiCourseApi";

const EXAMPLE_PROMPTS = [
  "Learn JavaScript from beginner to advanced",
  "Prepare for DSA interviews in 12 weeks",
  "Build full-stack applications with MERN",
  "Learn Python and solve coding problems",
];

const LOADING_STATUS_MESSAGES = [
  "Understanding your learning goal...",
  "Designing your course structure...",
  "Organizing chapters and lectures...",
  "Preparing your learning schedule...",
];

const Hero = () => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [generatedData, setGeneratedData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const generationControllerRef = useRef(null);

  const { fetchEnrolledCourses } = useContext(AppContext);
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const navigate = useNavigate();

  // Rotate loading status messages while generating
  useEffect(() => {
    let interval;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % LOADING_STATUS_MESSAGES.length);
      }, 2400);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  useEffect(
    () => () => generationControllerRef.current?.abort(),
    []
  );

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    if (isGenerating) return;
    const trimmed = prompt.trim();

    if (!trimmed) {
      toast.error("Please enter what you would like to learn.");
      return;
    }

    setIsGenerating(true);
    setErrorMessage("");

    try {
      generationControllerRef.current?.abort();
      generationControllerRef.current = new AbortController();
      const response = await generateCourse(
        trimmed,
        undefined,
        generationControllerRef.current.signal
      );

      if (response.data?.success) {
        setGeneratedData({
          course: response.data.course,
          schedule: response.data.schedule,
        });
        toast.success("Course generated successfully!");
      } else {
        const msg = response.data?.message || "Failed to generate course";
        setErrorMessage(msg);
        toast.error(msg);
      }
    } catch (error) {
      if (error.code === "ERR_CANCELED") return;
      console.error("Course Generation Error:", error);
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Unable to generate course. Please try again.";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveCourse = async () => {
    if (!generatedData?.course) return;

    if (!user) {
      toast("Please sign in to save this course to your account", {
        icon: "🔒",
      });
      openSignIn();
      return;
    }

    setIsSaving(true);
    try {
      const response = await saveGeneratedCourse(
        generatedData.course,
        generatedData.schedule
      );

      if (response.data?.success) {
        toast.success("Course saved to your enrollments!");
        if (fetchEnrolledCourses) {
          await fetchEnrolledCourses();
        }
        setGeneratedData(null);
        navigate("/my-enrollments");
      } else {
        toast.error(response.data?.message || "Failed to save course");
      }
    } catch (error) {
      console.error("Save Course Error:", error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to save course"
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="relative w-full pt-16 pb-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-gradient-to-b from-blue-50/70 via-indigo-50/30 to-transparent pointer-events-none -z-10 rounded-full blur-3xl opacity-70" />

      {/* Eyebrow badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100/80 mb-6 shadow-2xs">
        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
        YOUR PERSONAL AI LEARNING COMPANION
      </div>

      {/* Hero Headline */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight max-w-3xl leading-[1.15]">
        What do you want to learn{" "}
        <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          today?
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mt-5 text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
        Turn your curiosity into a personalized learning path. Get a structured
        course, learn at your pace, and build skills one session at a time.
      </p>

      {/* Central Learning Goal Box */}
      <div id="learning-input" className="w-full max-w-2xl mt-10 text-left">
        <form
          onSubmit={handleGenerate}
          className="relative bg-white border border-gray-200/90 rounded-2xl p-2.5 sm:p-3 shadow-lg shadow-blue-500/5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all"
        >
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isGenerating}
            rows={3}
            placeholder="e.g., I want to become a MERN stack developer in 4 months. I know JavaScript basics and can study 2 hours daily."
            className="w-full resize-none p-2.5 text-sm sm:text-base text-gray-800 placeholder-gray-400 border-none outline-none focus:ring-0 bg-transparent"
          />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-gray-100 px-1">
            <span className="text-xs text-gray-400 hidden sm:inline">
              Enter your skill, current level, or available hours
            </span>

            <button
              type="submit"
              disabled={isGenerating}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl shadow-sm hover:shadow transition-all cursor-pointer whitespace-nowrap self-end sm:self-auto"
            >
              {isGenerating ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  <span>Generate Course</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Loading Indicator State */}
        {isGenerating && (
          <div className="mt-4 p-4 rounded-xl bg-blue-50/70 border border-blue-100 flex items-center gap-3 animate-pulse">
            <div className="w-5 h-5 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></div>
            <p className="text-xs sm:text-sm font-medium text-blue-800">
              {LOADING_STATUS_MESSAGES[loadingStep]}
            </p>
          </div>
        )}

        {/* Error Alert with Retry */}
        {errorMessage && !isGenerating && (
          <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 flex items-start justify-between gap-3 text-left">
            <div className="flex items-start gap-2.5">
              <svg
                className="w-5 h-5 text-red-500 mt-0.5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="text-xs sm:text-sm text-red-800 font-medium">
                  {errorMessage}
                </p>
                <p className="text-xs text-red-600 mt-0.5">
                  Your prompt has been preserved. Feel free to adjust and try again.
                </p>
              </div>
            </div>
            <button
              onClick={handleGenerate}
              className="text-xs font-semibold text-red-700 hover:text-red-900 bg-red-100 hover:bg-red-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* Prompt suggestion chips */}
        <div className="mt-5">
          <p className="text-xs font-medium text-gray-500 mb-2.5 text-center sm:text-left">
            Or try one of these suggestions:
          </p>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {EXAMPLE_PROMPTS.map((example, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPrompt(example)}
                className="text-xs text-gray-600 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 border border-gray-200/80 hover:border-blue-200 px-3 py-1.5 rounded-full transition-all cursor-pointer text-left"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Course Preview Modal */}
      {generatedData && (
        <CoursePreview
          course={generatedData.course}
          schedule={generatedData.schedule}
          onClose={() => setGeneratedData(null)}
          onSave={handleSaveCourse}
          isSaving={isSaving}
        />
      )}
    </section>
  );
};

export default Hero;
