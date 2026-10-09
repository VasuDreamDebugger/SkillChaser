import React, { useState } from "react";
import humanizeDuration from "humanize-duration";
import StudyScheduleModal from "./StudyScheduleModal";

const CoursePreview = ({ course, schedule, onClose, onSave, isSaving }) => {
  const [expandedChapters, setExpandedChapters] = useState({ 0: true });
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  if (!course) return null;

  const totalLectures = course.courseContent?.reduce(
    (acc, chap) => acc + (chap.chapterContent?.length || 0),
    0
  );

  const totalMinutes = course.courseContent?.reduce(
    (acc, chap) =>
      acc +
      chap.chapterContent?.reduce(
        (lAcc, lec) => lAcc + (lec.lectureDuration || 0),
        0
      ),
    0
  );

  const formattedDuration = humanizeDuration(totalMinutes * 60 * 1000, {
    units: ["h", "m"],
    round: true,
  });

  const toggleChapter = (index) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Derive target duration label dynamically without static 60-day fallback
  const targetDurationLabel = schedule?.targetDurationDays
    ? `${schedule.targetDurationDays} Days`
    : "Flexible schedule";

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
        <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-gray-100 overflow-hidden">
          {/* Modal Top Header */}
          <div className="p-6 border-b border-gray-100 flex items-start justify-between bg-gradient-to-r from-blue-50/50 via-white to-indigo-50/30">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 mb-2">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                AI Generated Curriculum
              </div>
              <h2 className="text-2xl font-bold text-gray-900 leading-snug">
                {course.courseTitle}
              </h2>
              <p className="mt-1 text-sm text-gray-600 line-clamp-2 max-w-2xl">
                {course.courseDescription}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Quick Highlights / Metrics Bar */}
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-2 bg-white rounded-xl border border-gray-100 shadow-2xs">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">
                Chapters
              </span>
              <span className="text-lg font-bold text-gray-900">
                {course.courseContent?.length || 0}
              </span>
            </div>
            <div className="p-2 bg-white rounded-xl border border-gray-100 shadow-2xs">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">
                Lectures
              </span>
              <span className="text-lg font-bold text-gray-900">
                {totalLectures}
              </span>
            </div>
            <div className="p-2 bg-white rounded-xl border border-gray-100 shadow-2xs">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">
                Total Content
              </span>
              <span className="text-lg font-bold text-gray-900">
                {formattedDuration}
              </span>
            </div>
            <div className="p-2 bg-white rounded-xl border border-gray-100 shadow-2xs">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">
                Plan Target
              </span>
              <span className="text-lg font-bold text-blue-600">
                {targetDurationLabel}
              </span>
            </div>
          </div>

          {/* Schedule Banner with Clearly Visible "Show Schedule" Action */}
          <div className="px-6 py-3 bg-blue-50/70 border-b border-blue-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-blue-900">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              <span>
                <strong>Study Strategy:</strong>{" "}
                {schedule?.dailyAvailableMinutes
                  ? `${schedule.dailyAvailableMinutes} mins/day`
                  : "Self-paced"}
                {schedule?.preferredStudyTime
                  ? ` • Preferred: ${schedule.preferredStudyTime}`
                  : ""}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowScheduleModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-white hover:bg-blue-100/80 border border-blue-200 rounded-lg shadow-2xs transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Show Schedule
            </button>
          </div>

          {/* Scrollable Curriculum Structure */}
          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            <div className="space-y-3">
              {course.courseContent?.map((chapter, idx) => {
                const isExpanded = !!expandedChapters[idx];
                const plan = schedule?.chapterPlans?.find(
                  (p) => p.chapterId === chapter.chapterId
                );

                return (
                  <div
                    key={chapter.chapterId || idx}
                    className="border border-gray-200 rounded-xl overflow-hidden transition-all bg-white shadow-2xs"
                  >
                    <button
                      onClick={() => toggleChapter(idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50/80 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-base">
                            {chapter.chapterTitle}
                          </h4>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {chapter.chapterContent?.length || 0} lectures
                            {plan
                              ? ` • Est. ${plan.estimatedMinutes} mins (${plan.suggestedSessionCount} sessions)`
                              : ""}
                          </p>
                        </div>
                      </div>
                      <svg
                        className={`w-5 h-5 text-gray-400 transform transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-4 pt-1 border-t border-gray-100 bg-gray-50/40 space-y-2.5">
                        {chapter.chapterContent?.map((lec, lecIdx) => (
                          <div
                            key={lec.lectureId || lecIdx}
                            className="bg-white p-3 rounded-lg border border-gray-100 flex items-start justify-between gap-4"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono text-gray-400">
                                  {idx + 1}.{lecIdx + 1}
                                </span>
                                <span className="text-sm font-medium text-gray-800">
                                  {lec.lectureTitle}
                                </span>
                              </div>
                              {lec.lectureNotes && (
                                <p className="text-xs text-gray-500 pl-6 leading-relaxed">
                                  {lec.lectureNotes}
                                </p>
                              )}
                            </div>
                            <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded whitespace-nowrap">
                              {lec.lectureDuration}m
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Action Controls */}
          <div className="p-4 sm:p-6 border-t border-gray-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500 text-center sm:text-left">
              Save this structured path to your account to track progress and study
              sessions.
            </p>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                disabled={isSaving}
                className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer"
              >
                Modify Goal
              </button>
              <button
                onClick={onSave}
                disabled={isSaving}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl shadow-sm hover:shadow transition-all cursor-pointer"
              >
                {isSaving ? (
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
                    Saving Course...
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
                        d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                      />
                    </svg>
                    Save & Start Learning
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Nested Study Schedule View Modal */}
      {showScheduleModal && (
        <StudyScheduleModal
          course={course}
          schedule={schedule}
          isOpen={showScheduleModal}
          onClose={() => setShowScheduleModal(false)}
        />
      )}
    </>
  );
};

export default CoursePreview;
