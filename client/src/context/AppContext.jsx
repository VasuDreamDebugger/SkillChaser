import { useCallback, useEffect, useLayoutEffect, useMemo } from "react";
import humanizeDuration from "humanize-duration";
import { AppContext } from "./AppContext";
import { useAuth, useUser } from "@clerk/clerk-react";
import { useDispatch, useSelector } from "react-redux";
import { setAuthTokenProvider } from "../api/client";
import { useLocation } from "react-router-dom";
import {
  clearEnrollments,
  loadEnrolledCourses,
} from "../store/slices/enrollmentSlice";
import {
  clearSession,
  setClerkSession,
  setIsEducator,
  setUserData,
} from "../store/slices/sessionSlice";

export const AppContextProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { getToken } = useAuth();
  const { isLoaded: clerkLoaded, isSignedIn, user } = useUser();
  const location = useLocation();

  const enrolledCourses = useSelector((state) => state.enrollment.courses);
  const enrollmentStatus = useSelector((state) => state.enrollment.status);
  const userData = useSelector((state) => state.session.userData);
  const isEducator = useSelector((state) => state.session.isEducator);

  const currency = import.meta.env.VITE_CURRENCY;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const fetchEnrolledCourses = useCallback(
    () => dispatch(loadEnrolledCourses()).unwrap(),
    [dispatch]
  );

  const calculateAvgRating = useCallback((course) => {
    const ratings = course?.courseRatings || [];
    if (ratings.length === 0) return 0;
    const total = ratings.reduce((sum, rating) => sum + rating.rating, 0);
    return total / ratings.length;
  }, []);

  const calculateChapterTime = useCallback((chapter) => {
    const minutes = (chapter?.chapterContent || []).reduce(
      (total, lecture) => total + Number(lecture.lectureDuration || 0),
      0
    );
    return humanizeDuration(minutes * 60 * 1000, {
      units: ["h", "m"],
      language: "en",
    });
  }, []);

  const calculateCourseDuration = useCallback((course) => {
    const minutes = (course?.courseContent || []).reduce(
      (courseTotal, chapter) =>
        courseTotal +
        (chapter.chapterContent || []).reduce(
          (chapterTotal, lecture) =>
            chapterTotal + Number(lecture.lectureDuration || 0),
          0
        ),
      0
    );
    return humanizeDuration(minutes * 60 * 1000, {
      units: ["h", "m"],
    });
  }, []);

  const calculateNoOflectures = useCallback((course) => {
    return (course?.courseContent || []).reduce(
      (total, chapter) =>
        total + (Array.isArray(chapter.chapterContent)
          ? chapter.chapterContent.length
          : 0),
      0
    );
  }, []);

  const setEducator = useCallback(
    (value) => dispatch(setIsEducator(value)),
    [dispatch]
  );

  useLayoutEffect(() => {
    setAuthTokenProvider(getToken);
  }, [getToken]);

  useEffect(() => {
    dispatch(
      setClerkSession({
        isLoaded: clerkLoaded,
        isSignedIn: Boolean(isSignedIn),
        user: user ? { id: user.id } : null,
      })
    );
    if (clerkLoaded && isSignedIn && user) {
      dispatch(setUserData({ _id: user.id }));
      dispatch(setIsEducator(user.publicMetadata?.role === "educator"));
    }
  }, [clerkLoaded, isSignedIn, user, dispatch]);

  useEffect(() => {
    const needsEnrollments =
      location.pathname === "/my-enrollments" ||
      location.pathname.startsWith("/player/");
    if (
      clerkLoaded &&
      isSignedIn &&
      needsEnrollments &&
      enrollmentStatus === "idle"
    ) {
      fetchEnrolledCourses().catch(() => {});
    } else if (clerkLoaded && !isSignedIn) {
      dispatch(clearSession());
      dispatch(clearEnrollments());
    }
  }, [
    clerkLoaded,
    isSignedIn,
    location.pathname,
    enrollmentStatus,
    dispatch,
    fetchEnrolledCourses,
  ]);

  const value = useMemo(
    () => ({
      currency,
      backendUrl,
      enrolledCourses,
      userData,
      isEducator,
      setIsEducator: setEducator,
      calculateAvgRating,
      calculateChapterTime,
      calculateCourseDuration,
      calculateNoOflectures,
      fetchEnrolledCourses,
      fetchEnrolledCourse: fetchEnrolledCourses,
      getToken,
    }),
    [
      currency,
      backendUrl,
      enrolledCourses,
      userData,
      isEducator,
      setEducator,
      calculateAvgRating,
      calculateChapterTime,
      calculateCourseDuration,
      calculateNoOflectures,
      fetchEnrolledCourses,
      getToken,
    ]
  );

  return (
    <AppContext.Provider value={value}>{children}</AppContext.Provider>
  );
};
