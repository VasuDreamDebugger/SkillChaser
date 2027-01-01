import React, { useCallback, useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { Link, Navigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { assets } from "../../assets/assets";
import humanizeDuration from "humanize-duration";

import Footer from "../../components/Student/Footer";
import Rating from "../../components/Student/Rating";
import { toast } from "react-hot-toast";
import { PlayerLoading } from "../../components/Student/LoadingEffects";
import StudyScheduleModal from "../../components/Student/StudyScheduleModal";
import {
  fetchCourseProgress,
  fetchCourseSchedule,
  updateCourseProgress,
  rateCourse,
} from "../../api/courseApi";

// Helper function to extract YouTube video ID from any full URL
function getYouTubeVideoId(url) {
  // Handles youtube.com, youtu.be, shorts, and playlist formats
  const regex =
    /(?:youtube\.com\/(?:.*v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

const Player = () => {
  const {
    enrolledCourses,
    calculateChapterTime,
    userData,
    fetchEnrolledCourses,
  } = useContext(AppContext);
  const { courseId } = useParams();
  const enrollmentStatus = useSelector(
    (state) => state.enrollment.status
  );
  const [courseData, setCourseData] = useState(null);
  const [playerData, setPlayerData] = useState(null);
  const [openSection, setOpenSection] = useState({});
  const [progressData, setProgressData] = useState(null);
  const [initialRating, setInitialRating] = useState(0);
  const [openNotes, setOpenNotes] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleData, setScheduleData] = useState(null);

  const getCourseData = useCallback(() => {
    const course = enrolledCourses.find((item) => item._id === courseId);
    setCourseData(course || null);
    if (!course) {
      setIsLoading(false);
      return;
    }

    if (course.schedule) {
      setScheduleData(course.schedule);
    } else {
      fetchCourseSchedule(courseId)
        .then((res) => {
          if (res.data?.success && res.data.schedule) {
            setScheduleData(res.data.schedule);
          }
        })
        .catch(() => {});
    }
    const userRating = (course.courseRatings || []).find(
      (item) => userData && item.userId === userData._id
    );
    if (userRating) setInitialRating(userRating.rating);
    setIsLoading(false);
  }, [enrolledCourses, courseId, userData]);

  const toggleSection = (index) => {
    setOpenSection((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  useEffect(() => {
    if (enrollmentStatus !== "succeeded") return;
    if (enrolledCourses.length > 0) {
      getCourseData();
    } else {
      setIsLoading(false);
    }
  }, [getCourseData, enrolledCourses.length, enrollmentStatus]);

  const markLectureAsCompleted = async (lectureId) => {
    try {
      const { data } = await updateCourseProgress(courseId, lectureId);

      if (data.success) {
        toast.success(data.message);
        getCourseProgress();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getCourseProgress = useCallback(async () => {
    try {
      const { data } = await fetchCourseProgress(courseId);
      if (data.success) {
        setProgressData(data.progressData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }, [courseId]);

  const handleRate = async (rating) => {
    try {
      const { data } = await rateCourse(courseId, rating);

      if (data.success) {
        toast.success(data.message);
        fetchEnrolledCourses();
      }
    } catch (error) {
      toast.error(error.normalizedMessage || "Unable to submit rating.");
    }
  };

  useEffect(() => {
    if (courseData) getCourseProgress();
  }, [courseData, getCourseProgress]);

  useEffect(() => {
    if (!courseData || !progressData || playerData) return;
    const completed = progressData.lectureCompleted || [];

    for (
      let chapterIndex = 0;
      chapterIndex < courseData.courseContent.length;
      chapterIndex += 1
    ) {
      const chapter = courseData.courseContent[chapterIndex];
      for (
        let lectureIndex = 0;
        lectureIndex < chapter.chapterContent.length;
        lectureIndex += 1
      ) {
        const lecture = chapter.chapterContent[lectureIndex];
        if (!completed.includes(lecture.lectureId)) {
          setPlayerData({
            ...lecture,
            chapter: chapterIndex + 1,
            lecture: lectureIndex + 1,
          });
          setOpenSection({ [chapterIndex]: true });
          return;
        }
      }
    }
  }, [courseData, progressData, playerData]);

  if (
    enrollmentStatus === "idle" ||
    enrollmentStatus === "loading" ||
    (isLoading && enrollmentStatus !== "failed")
  ) {
    return <PlayerLoading />;
  }

  if (enrollmentStatus === "failed") {
    return (
      <main className="mx-auto max-w-xl p-8 text-center" role="alert">
        <p className="text-gray-700">
          Your enrolled courses could not be loaded.
        </p>
        <Link
          to="/my-enrollments"
          className="mt-3 inline-block text-blue-600 underline"
        >
          Return to My Enrollments
        </Link>
      </main>
    );
  }

  if (enrollmentStatus === "succeeded" && !courseData) {
    return <Navigate to="/my-enrollments" replace />;
  }

  return courseData ? (
    <>
      <div className="p-4 sm:p-10 flex flex-col-reverse md:grid md:grid-cols-2 gap-10 md:px-10">
        {/* Left section */}
        <div className="text-gray-800">
          <div className="flex items-center justify-between pb-1">
            <h1 className="text-xl font-semibold">Course Structure</h1>
            <button
              type="button"
              onClick={() => setShowScheduleModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100/80 border border-blue-200 rounded-lg shadow-2xs transition-colors cursor-pointer"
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
          <div className="pt-4">
            {courseData &&
              courseData.courseContent.map((chapter, index) => (
                <div
                  key={index}
                  className="border border-gray-300 bg-white/70 mb-2 rounded hover:scale-100"
                >
                  <div
                    className="flex items-center justify-between px-4 py-3 cursor-pointer select-none "
                    onClick={() => toggleSection(index)}
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={assets.down_arrow_icon}
                        alt="arrow"
                        className={`transform transition-transform ${
                          openSection[index] ? "rotate-180" : ""
                        }`}
                      />
                      <p className="font-medium md:text-base text-sm">
                        {chapter.chapterTitle}
                      </p>
                    </div>
                    <p className="text-md md:text-[14px]">
                      {chapter.chapterContent.length} lectures -{" "}
                      {calculateChapterTime(chapter)}
                    </p>
                  </div>

                  {/* lectures section */}
                  <div
                    className={`overflow-hidden transition-all duration-700   ${
                      openSection[index] ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    <ul className="list-disc md:pl-10 pl-4 pr-4 py-2 text-gray-600 border-t border-gray-300">
                      {chapter.chapterContent.map((lecture, i) => (
                        <li key={i} className="flex items-center gap-2 py-1 ">
                          <img
                            src={
                              progressData &&
                              progressData.lectureCompleted.includes(
                                lecture.lectureId,
                              )
                                ? assets.blue_tick_icon
                                : assets.play_icon
                            }
                            alt="play"
                            className="w-4 h-4 mt-1 cursor-pointer"
                            onClick={() => {
                              setPlayerData({
                                ...lecture,
                                chapter: index + 1,
                                lecture: i + 1,
                              });
                            }}
                          />
                          <div className="flex items-center justify-between w-full text-gray-800 text-xs md:text-[13px]">
                            <p>{lecture.lectureTitle}</p>
                            <div className="flex gap-2">
                              {lecture.lectureUrl && (
                                <p
                                  className="text-blue-500 cursor-pointer"
                                  onClick={() => {
                                    setPlayerData({
                                      ...lecture,
                                      chapter: index + 1,
                                      lecture: i + 1,
                                    });
                                  }}
                                >
                                  watch
                                </p>
                              )}
                              <p>
                                {humanizeDuration(
                                  lecture.lectureDuration * 60 * 1000,
                                  { units: ["h", "m"] },
                                )}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
          </div>
          <div className="flex items-center gap-2 py-3 mt-10">
            <h1>Rate this Course :</h1>
            <Rating initialRating={initialRating} onRate={handleRate} />
          </div>
          <div
            className="flex items-center gap-2 cursor-pointer mt-4"
            onClick={() => setOpenNotes(!openNotes)}
          >
            <img
              src={assets.down_arrow_icon}
              alt="arrow"
              className={`transform transition-transform ${
                openNotes ? "rotate-180" : ""
              }`}
            />
            <p className="font-medium md:text-xl text-lg">Read Notes</p>
          </div>
          <div
            className={`mt-2 text-gray-700 text-md overflow-auto transition-all duration-700 ${
              openNotes ? "max-h-96" : "max-h-0"
            }`}
          >
            {playerData && playerData.lectureNotes ? (
              <div className="bg-gray-50 p-4 rounded border border-gray-200">
                <p className="text-sm md:text-base whitespace-pre-wrap">
                  {playerData.lectureNotes}
                </p>
              </div>
            ) : (
              <p className="text-gray-500 italic">
                No notes available for this lecture
              </p>
            )}
          </div>
        </div>

        {/* Right section */}
        <div>
          {playerData ? (
            <div>
              {(() => {
                const videoId = getYouTubeVideoId(playerData.lectureUrl);

                if (!videoId) {
                  console.error("Invalid YouTube URL:", playerData.lectureUrl);
                  return (
                    <div className="w-full aspect-video bg-gray-200 flex items-center justify-center rounded">
                      <p className="text-gray-600">Invalid video URL</p>
                    </div>
                  );
                }

                return (
                  <iframe
                    className="w-full aspect-video rounded"
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                );
              })()}
              <div className="flex justify-between items-center mt-2">
                <p className="text-[14px]">
                  {playerData.chapter}.{playerData.lecture}{" "}
                  {playerData.lectureTitle}
                </p>
                <button
                  onClick={() => markLectureAsCompleted(playerData.lectureId)}
                  className="text-blue-500"
                >
                  {progressData &&
                  progressData.lectureCompleted.includes(playerData.lectureId)
                    ? "Completed"
                    : "Mark as completed"}
                </button>
              </div>
            </div>
          ) : (
            <img src={courseData ? courseData.courseThumbnail : ""} />
          )}
        </div>
      </div>
      {showScheduleModal && (
        <StudyScheduleModal
          course={courseData}
          schedule={courseData?.schedule || scheduleData}
          isOpen={showScheduleModal}
          onClose={() => setShowScheduleModal(false)}
          completedLectures={progressData?.lectureCompleted || []}
        />
      )}
    </>
  ) : (
    <PlayerLoading />
  );
};

export default Player;
