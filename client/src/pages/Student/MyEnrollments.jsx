import React, { useContext, useEffect, useMemo } from "react";
import { AppContext } from "../../context/AppContext";
import EnrollmentCard from "../../components/Student/EnrollmentCard";
import Footer from "../../components/Student/Footer";
import { MyEnrollmentsLoading } from "../../components/Student/LoadingEffects";
import { useDispatch, useSelector } from "react-redux";
import { loadCourseProgresses } from "../../store/slices/enrollmentSlice";

const MyEnrollments = () => {
  const {
    enrolledCourses,
    calculateNoOflectures,
  } = useContext(AppContext);
  const dispatch = useDispatch();
  const enrollmentStatus = useSelector((state) => state.enrollment.status);
  const progressStatus = useSelector(
    (state) => state.enrollment.progressStatus
  );
  const progressByCourseId = useSelector(
    (state) => state.enrollment.progressByCourseId
  );

  useEffect(() => {
    if (enrolledCourses.length > 0) {
      dispatch(
        loadCourseProgresses(
          enrolledCourses.map((course) => course._id)
        )
      );
    }
  }, [enrolledCourses, dispatch]);

  const progressArray = useMemo(
    () =>
      enrolledCourses.map((course) => ({
        totalLectures: calculateNoOflectures(course),
        lecturesCompleted:
          progressByCourseId[course._id]?.length || 0,
      })),
    [enrolledCourses, calculateNoOflectures, progressByCourseId]
  );

  if (
    (enrollmentStatus === "loading" ||
      (enrolledCourses.length > 0 && progressStatus === "loading"))
  ) {
    return <MyEnrollmentsLoading />;
  }

  return (
    <>
      <div className="md:px-36 px-8 pt-10 mb-50">
        <h1 className="text-2xl font-semibold"> My Enrollments</h1>
        {enrolledCourses.length === 0 && enrollmentStatus === "succeeded" && (
          <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-10 text-center text-gray-600">
            You are not enrolled in any courses yet.
          </div>
        )}
        {enrolledCourses.length > 0 && (
        <table className="md:table-[500px] p-10 table-fixed w-full overflow-hidden border mt-10">
          <thead className="text-gray-900 border-b border-gray-500/2 text-sm text-left max-sm:hidden">
            <tr>
              <th className="px-4 py-3 font-semibold text-lg truncate">
                Course
              </th>
              <th className="px-4 py-3 font-semibold text-lg truncate">
                Duration
              </th>
              <th className="px-4 py-3 font-semibold text-lg truncate">
                Completed
              </th>
              <th className="px-4 py-3 font-semibold text-lg truncate">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-700  gap-3 transform transition-all ease-in-out p-4">
            {enrolledCourses.map((course, index) => (
              <EnrollmentCard
                key={course._id}
                progressObj={
                  progressArray[index] || {
                    totalLectures: 0,
                    lecturesCompleted: 0,
                  }
                }
                course={course}
              />
            ))}
          </tbody>
        </table>
        )}
      </div>
      <Footer />
    </>
  );
};

export default MyEnrollments;
