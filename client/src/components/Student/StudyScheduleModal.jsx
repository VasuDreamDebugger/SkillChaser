import React, { useEffect } from "react";
import humanizeDuration from "humanize-duration";

/**
 * Reusable Study Schedule Modal for LearnFlow.
 * Maps canonical chapters and lectures to planned study sessions using schedule metadata.
 */
const StudyScheduleModal = ({
  course,
  schedule,
  isOpen,
  onClose,
  completedLectures = [],
}) => {
  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !course) return null;

  // Build mapped study sessions from canonical chapters and schedule chapter plans
  const buildSessions = () => {
    if (!course.courseContent || course.courseContent.length === 0) return [];

    const sessions = [];
    let globalSessionIndex = 1;

    course.courseContent.forEach((chapter, chapIdx) => {
      const plan = schedule?.chapterPlans?.find(
        (p) => p.chapterId === chapter.chapterId,
      );

      const chapterLectures = chapter.chapterContent || [];
      const suggestedSessions = Math.max(1, plan?.suggestedSessionCount || 1);

      if (chapterLectures.length === 0) {
        sessions.push({
          sessionNumber: globalSessionIndex++,
          chapterTitle: chapter.chapterTitle,
          chapterOrder: chapter.chapterOrder || chapIdx + 1,
          chapterId: chapter.chapterId,
          lectures: [],
          estimatedMinutes: plan?.estimatedMinutes || 0,
        });
        return;
      }

      // Distribute lectures across the suggested session count for this chapter
      const lecturesPerSession = Math.ceil(
        chapterLectures.length / suggestedSessions,
      );

      for (let s = 0; s < suggestedSessions; s++) {
        const startIdx = s * lecturesPerSession;
        const sessionLectures = chapterLectures.slice(
          startIdx,
          startIdx + lecturesPerSession,
        );

        if (sessionLectures.length > 0) {
          const estimatedMinutes = sessionLectures.reduce(
            (sum, lec) => sum + (lec.lectureDuration || 0),
            0,
          );

          sessions.push({
            sessionNumber: globalSessionIndex++,
            chapterTitle: chapter.chapterTitle,
            chapterOrder: chapter.chapterOrder || chapIdx + 1,
            chapterId: chapter.chapterId,
            lectures: sessionLectures,
            estimatedMinutes,
          });
        }
      }
    });

    return sessions;
  };

  const sessions = buildSessions();
  const totalLecturesCount = course.courseContent?.reduce(
    (sum, ch) => sum + (ch.chapterContent?.length || 0),
    0,
  );
  const completedCount = completedLectures.length;
  const progressPercent = totalLecturesCount
    ? Math.round((completedCount / totalLecturesCount) * 100)
    : 0;

  // Derive duration display text without any hardcoded 60-day fallback
  const getDurationDisplay = () => {
    if (schedule?.targetDurationDays) {
      return `${schedule.targetDurationDays} Days`;
    }
    return "Flexible schedule";
  };

  const getDailyTimeDisplay = () => {
    if (schedule?.dailyAvailableMinutes) {
      return `${schedule.dailyAvailableMinutes} mins / day`;
    }
    return "Self-paced";
  };

  const getPreferredTimeDisplay = () => {
    if (schedule?.preferredStudyTime) {
      return (
        schedule.preferredStudyTime.charAt(0).toUpperCase() +
        schedule.preferredStudyTime.slice(1)
      );
    }
    return "Flexible";
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-gray-100 overflow-hidden animate-fade-in">
        {/* Modal Top Header */}
        <div className="p-5 sm:p-6 border-b border-gray-100 flex items-start justify-between bg-gradient-to-r from-blue-50/70 via-indigo-50/30 to-white">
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
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Personalized Study Schedule
            </div>
            <h2
              id="schedule-modal-title"
              className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight"
            >
              {course.courseTitle}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Structured study plan organized by sessions matching your learning
              goals.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Close schedule modal"
          >
            <svg
              className="w-5 h-5"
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

        {/* Schedule Highlights Summary Bar */}
        <div className="px-5 py-3.5 bg-gray-50/80 border-b border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-2.5 bg-white rounded-xl border border-gray-100 shadow-2xs">
            <span className="text-[11px] text-gray-500 uppercase tracking-wider block">
              Target Duration
            </span>
            <span className="text-base sm:text-lg font-bold text-blue-600">
              {getDurationDisplay()}
            </span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-gray-100 shadow-2xs">
            <span className="text-[11px] text-gray-500 uppercase tracking-wider block">
              Daily Target
            </span>
            <span className="text-base sm:text-lg font-bold text-gray-800">
              {getDailyTimeDisplay()}
            </span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-gray-100 shadow-2xs">
            <span className="text-[11px] text-gray-500 uppercase tracking-wider block">
              Preferred Time
            </span>
            <span className="text-base sm:text-lg font-bold text-gray-800">
              {getPreferredTimeDisplay()}
            </span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-gray-100 shadow-2xs">
            <span className="text-[11px] text-gray-500 uppercase tracking-wider block">
              Planned Sessions
            </span>
            <span className="text-base sm:text-lg font-bold text-gray-800">
              {sessions.length || 0}
            </span>
          </div>
        </div>

        {/* Progress Tracker (when completedLectures data exists) */}
        {completedLectures.length > 0 && (
          <div className="px-6 py-3 bg-blue-50/50 border-b border-blue-100/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-blue-900 font-medium">
              <span>Course Progress:</span>
              <span>
                {completedCount} of {totalLecturesCount} lectures completed (
                {progressPercent}%)
              </span>
            </div>
            <div className="w-full sm:w-48 bg-blue-200/80 rounded-full h-2 overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Scrollable Sessions List */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
          {sessions.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-gray-800">
                Flexible Self-Paced Schedule
              </h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                No structured session breakdown was generated for this course.
                You can advance through lectures at your preferred pace.
              </p>
            </div>
          ) : (
            sessions.map((session) => {
              // Determine completion state of this session
              const sessionLectureIds = session.lectures.map(
                (l) => l.lectureId,
              );
              const completedInSession = sessionLectureIds.filter((id) =>
                completedLectures.includes(id),
              );
              const isFullyCompleted =
                sessionLectureIds.length > 0 &&
                completedInSession.length === sessionLectureIds.length;
              const isPartiallyCompleted =
                completedInSession.length > 0 && !isFullyCompleted;

              return (
                <div
                  key={session.sessionNumber}
                  className={`border rounded-xl p-4 sm:p-5 transition-all ${
                    isFullyCompleted
                      ? "border-emerald-200 bg-emerald-50/20"
                      : isPartiallyCompleted
                        ? "border-blue-200 bg-blue-50/20"
                        : "border-gray-200/90 bg-white shadow-2xs"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center ${
                          isFullyCompleted
                            ? "bg-emerald-100 text-emerald-800"
                            : isPartiallyCompleted
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {session.sessionNumber}
                      </span>
                      <div>
                        <h4 className="font-semibold text-sm sm:text-base text-gray-900">
                          Study Session {session.sessionNumber}
                        </h4>
                        <p className="text-xs text-gray-500">
                          Chapter {session.chapterOrder}: {session.chapterTitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
                        Est. {session.estimatedMinutes} mins
                      </span>

                      {completedLectures.length > 0 && (
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            isFullyCompleted
                              ? "bg-emerald-100 text-emerald-700"
                              : isPartiallyCompleted
                                ? "bg-amber-100 text-amber-700"
                                : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {isFullyCompleted
                            ? "Completed"
                            : isPartiallyCompleted
                              ? "In Progress"
                              : "Upcoming"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Planned Lectures in this session */}
                  <div className="mt-3 space-y-2">
                    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                      Planned Topics:
                    </span>
                    <ul className="space-y-1.5">
                      {session.lectures.map((lec) => {
                        const isDone = completedLectures.includes(
                          lec.lectureId,
                        );

                        return (
                          <li
                            key={lec.lectureId}
                            className="flex items-center justify-between gap-3 text-xs bg-gray-50/70 hover:bg-gray-50 px-3 py-2 rounded-lg border border-gray-100/80"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                                  isDone
                                    ? "bg-emerald-500 text-white"
                                    : "border border-gray-300 text-gray-400"
                                }`}
                              >
                                {isDone ? "✓" : "•"}
                              </span>
                              <span
                                className={`truncate font-medium ${
                                  isDone
                                    ? "text-gray-400 line-through"
                                    : "text-gray-800"
                                }`}
                              >
                                {lec.lectureTitle}
                              </span>
                            </div>
                            <span className="text-gray-400 shrink-0 font-mono text-[11px]">
                              {lec.lectureDuration}m
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-gray-100 bg-gray-50/70 flex items-center justify-between text-xs text-gray-500">
          <span>
            {schedule?.timezone
              ? `Timezone: ${schedule.timezone}`
              : "Self-paced study sequence"}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-100 border border-gray-200 rounded-xl shadow-2xs transition-colors cursor-pointer"
          >
            Close Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudyScheduleModal;
