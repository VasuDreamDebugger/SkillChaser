import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import CourseCard from "./CourseCard";
import { useDispatch, useSelector } from "react-redux";
import { loadAllCourses } from "../../store/slices/catalogSlice";

const CoursesSection = () => {
  const dispatch = useDispatch();
  const sectionRef = useRef(null);
  const allCourses = useSelector((state) => state.catalog.courses);
  const catalogStatus = useSelector((state) => state.catalog.status);

  useEffect(() => {
    if (catalogStatus !== "idle" || !sectionRef.current) return undefined;
    if (!("IntersectionObserver" in window)) {
      dispatch(loadAllCourses());
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          dispatch(loadAllCourses());
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [catalogStatus, dispatch]);

  return (
    <div ref={sectionRef} className="mt-10">
      <h2 className="text-3xl font-medium text-gray-800">
        Learn from the <span className="text-green-600">Best..</span>
      </h2>
      <p className="text-sm md:text-base text-gray-500 mt-3">
        Discover our top-rated courses across various categories.From coding and
        design to Business Development
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 px-4 md:px-20 md:mt-10 mt-6 gap-6">
        {catalogStatus === "loading" && (
          <p className="col-span-full text-center text-gray-500" role="status">
            Loading courses...
          </p>
        )}
        {catalogStatus === "failed" && (
          <div className="col-span-full text-center text-red-700" role="alert">
            <p>Courses could not be loaded.</p>
            <button
              type="button"
              onClick={() => dispatch(loadAllCourses())}
              className="mt-2 underline focus-visible:outline focus-visible:outline-2"
            >
              Try again
            </button>
          </div>
        )}
        {catalogStatus === "succeeded" && allCourses.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            No courses are available yet.
          </p>
        )}
        {allCourses.slice(0, 4).map((course) => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>
      <Link
        to={"/course-list"}
        className="text-blue-600 px-10 py-1 my-3 rounded flex items-center justify-center"
        onClick={() => {
          scrollTo(0, 0);
        }}
      >
        Show all courses
      </Link>
    </div>
  );
};

export default CoursesSection;
