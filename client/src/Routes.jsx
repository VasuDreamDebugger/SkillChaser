import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/Common/ProtectedRoute";
import RouteLoading from "./components/Common/RouteLoading";

const Home = lazy(() => import("./pages/Student/Home"));
const CoursesList = lazy(() => import("./pages/Student/CoursesList"));
const CourseDetails = lazy(() => import("./pages/Student/CourseDetails"));
const MyEnrollments = lazy(() => import("./pages/Student/MyEnrollments"));
const Loading = lazy(() => import("./components/Student/Loading"));
const Player = lazy(() => import("./pages/Student/Player"));
const Educator = lazy(() => import("./pages/Educator/Educator"));
const Dashboard = lazy(() => import("./pages/Educator/Dashboard"));
const AddCourse = lazy(() => import("./pages/Educator/AddCourse"));
const MyCourses = lazy(() => import("./pages/Educator/MyCourses"));
const EditCourse = lazy(() => import("./pages/Educator/EditCourse"));
const StudentsEnrolled = lazy(() =>
  import("./pages/Educator/StudentsEnrolled")
);
const AllRoutes = () => (
  <Routes>
    <Route path="/" element={<Suspense fallback={<RouteLoading />}><Home /></Suspense>} />
    <Route path="/course-list" element={<Suspense fallback={<RouteLoading />}><CoursesList /></Suspense>} />
    <Route path="/course-list/:input" element={<Suspense fallback={<RouteLoading />}><CoursesList /></Suspense>} />
    <Route path="/course/:id" element={<Suspense fallback={<RouteLoading />}><CourseDetails /></Suspense>} />
    <Route path="/my-enrollments" element={<ProtectedRoute><Suspense fallback={<RouteLoading />}><MyEnrollments /></Suspense></ProtectedRoute>} />
    <Route path="/player/:courseId" element={<ProtectedRoute><Suspense fallback={<RouteLoading />}><Player /></Suspense></ProtectedRoute>} />
    <Route path="/loading/:path" element={<Suspense fallback={<RouteLoading />}><Loading /></Suspense>} />
    <Route path="/educator" element={<ProtectedRoute requireEducator><Suspense fallback={<RouteLoading />}><Educator /></Suspense></ProtectedRoute>}>
      <Route path="" element={<Dashboard />} />
      <Route path="add-course" element={<AddCourse />} />
      <Route path="my-courses" element={<MyCourses />} />
      <Route path="course/:id/edit" element={<EditCourse />} />
      <Route path="student-enrolled" element={<StudentsEnrolled />} />
    </Route>
  </Routes>
);

export default AllRoutes;
