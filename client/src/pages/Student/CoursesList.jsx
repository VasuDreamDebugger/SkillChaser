import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loadAllCourses } from "../../store/slices/catalogSlice";
import CourseCard from "../../components/Student/CourseCard";
import { assets } from "../../assets/assets";
import Footer from "../../components/Student/Footer";

// Skeleton loader component
const SkeletonCard = () => (
  <div className="border border-gray-500/30 pb-6 overflow-hidden rounded-lg animate-pulse">
    <div className="bg-gray-300 w-full h-40" /> {/* Thumbnail placeholder */}
    <div className="p-3 text-left space-y-2">
      <div className="h-5 bg-gray-300 rounded w-3/4" /> {/* Title */}
      <div className="h-4 bg-gray-200 rounded w-1/2" /> {/* Educator name */}
      <div className="flex items-center space-x-2">
        <div className="h-4 bg-gray-300 rounded w-6" /> {/* Rating number */}
        {/* <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-3.5 h-3.5 bg-gray-300 rounded" />
          ))}
        </div> */}
        <div className="h-4 bg-gray-200 rounded w-6" /> {/* Rating count */}
      </div>
      <div className="h-5 bg-gray-300 rounded w-1/3" /> {/* Price */}
    </div>
  </div>
);

const CoursesList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [courseInput, setCourseInput] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const allCourses = useSelector((state) => state.catalog.courses);
  const catalogStatus = useSelector((state) => state.catalog.status);
  const catalogError = useSelector((state) => state.catalog.error);
  const dispatch = useDispatch();

  useEffect(() => {
    if (catalogStatus === "idle") {
      dispatch(loadAllCourses());
    }
  }, [catalogStatus, dispatch]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(courseInput);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [courseInput]);

  useEffect(() => {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      if (debouncedSearch) {
        nextParams.set("search", debouncedSearch);
      } else {
        nextParams.delete("search");
      }
      return nextParams;
    }, { replace: true });
  }, [debouncedSearch, setSearchParams]);

  const filteredCourses = useMemo(() => {
    const search = debouncedSearch.trim().toLowerCase();
    if (!search) return allCourses;
    return allCourses.filter((course) =>
      course.courseTitle?.toLowerCase().includes(search)
    );
  }, [allCourses, debouncedSearch]);

  const courseInputHandler = (event) => {
    event.preventDefault();
    setDebouncedSearch(courseInput);
  };

  return (
    <>
      <div className="relative md:px-20 px-8 pt-20 text-left">
        <div className="flex md:flex-row flex-col gap-6 items-start justify-between w-full">
          <div className="flex flex-col gap-2">
            <h1>Course List</h1>
            <p>
              <Link to="/" className="text-blue-600 cursor-pointer">
                Home
              </Link>
              / <Link>Course list</Link>
            </p>
          </div>

          <form
            onSubmit={courseInputHandler}
            className="max-w-xl w-full md:h-14 h-12 p-0 flex items-center bg-white border border-gray-500/20 rounded"
          >
            <img
              src={assets.search_icon}
              alt="Search"
              className="md:w-auto w-10 px-3"
            />
            <input
              type="text"
              placeholder="Search for Courses.."
              className="w-full h-full outline-none text-gray-500/80"
              value={courseInput}
              onChange={(e) => setCourseInput(e.target.value)}
            />
            <button
              type="submit"
              className="bg-blue-500 rounded text-white md:px-10 px-7 md:py-2 py-1 mx-1 cursor-pointer hover:bg-gray-200 hover:text-blue-600"
            >
              Search
            </button>
          </form>
        </div>
      </div>
      
      {courseInput && (
        <div className="inline-flex items-center gap-4 px-3 ml-20 py-2 border rounded mt-8 text-gray-700">
          <p>{courseInput}</p>
          <img
            src={assets.cross_icon}
            alt="cross"
            className="cursor-pointer"
            onClick={() => setCourseInput("")}
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 my-20 gap-6 px-2 md:px-20">
        {catalogStatus === "idle" || catalogStatus === "loading"
          ? Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          : catalogStatus === "failed"
            ? (
              <div className="col-span-full rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
                <p>{catalogError}</p>
                <button
                  type="button"
                  onClick={() => dispatch(loadAllCourses())}
                  className="mt-2 underline focus-visible:outline focus-visible:outline-2"
                >
                  Try again
                </button>
              </div>
            )
            : filteredCourses.length === 0
              ? (
                <div className="col-span-full rounded-xl border border-gray-200 bg-gray-50 p-10 text-center text-gray-600">
                  No courses match your search.
                </div>
              )
              : filteredCourses.map((course) => (
                  <CourseCard key={course._id} course={course} />
                ))}
      </div>
      <Footer />
    </>
  );
};

export default CoursesList;
