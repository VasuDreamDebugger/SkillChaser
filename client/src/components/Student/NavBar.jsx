import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../../context/AppContext.js";
import axios from "axios";
import { toast } from "react-hot-toast";

const NavBar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const { isEducator, getToken, setIsEducator, backendUrl } =
    useContext(AppContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const becomeEducator = async () => {
    try {
      if (!user) {
        toast.error("Please sign in to become an educator");
        openSignIn();
        return;
      }
      if (user.publicMetadata?.role === "educator") {
        navigate("/educator");
      } else {
        const token = await getToken();
        const { data } = await axios.post(
          backendUrl + "/api/educator/update-role",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (data.message) {
          setIsEducator(true);
          toast.success(data.message || "You are now an educator");
          navigate("/educator");
        } else {
          toast.error(data.error || "Failed to become educator");
        }
      }
    } catch (error) {
      console.error("Error in becoming educator:", error);
      const errorMsg =
        error.response?.data?.error ||
        error.message ||
        "Error updating educator status";
      toast.error(errorMsg);
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-decoration-none group"
            aria-label="LearnFlow Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                <path d="M9 10h6" />
                <path d="M9 14h4" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
                Learn<span className="text-blue-600">Flow</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600">
            <Link
              to="/"
              className={`hover:text-blue-600 transition-colors ${
                location.pathname === "/" ? "text-blue-600 font-semibold" : ""
              }`}
            >
              Home
            </Link>
            <a
              href="#features"
              className="hover:text-blue-600 transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-blue-600 transition-colors"
            >
              How It Works
            </a>
            <Link
              to="/course-list"
              className={`hover:text-blue-600 transition-colors ${
                location.pathname.startsWith("/course-list")
                  ? "text-blue-600 font-semibold"
                  : ""
              }`}
            >
              Explore Courses
            </Link>
          </div>

          {/* User & Auth Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={becomeEducator}
                  className="text-xs font-medium text-gray-600 hover:text-blue-600 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200 transition-colors cursor-pointer"
                >
                  {isEducator ? "Educator Dashboard" : "Become Educator"}
                </button>
                <Link
                  to="/my-enrollments"
                  className="text-xs font-medium text-gray-600 hover:text-blue-600 px-2 py-1.5 transition-colors"
                >
                  My Enrollments
                </Link>
                <div className="ml-1">
                  <UserButton afterSignOutUrl="/" />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => openSignIn()}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Log In
                </button>
                <button
                  onClick={() => openSignIn()}
                  className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {user && <UserButton afterSignOutUrl="/" />}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Home
          </Link>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            How It Works
          </a>
          <Link
            to="/course-list"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            Explore Courses
          </Link>

          {user ? (
            <div className="pt-2 border-t border-gray-100 space-y-2">
              <Link
                to="/my-enrollments"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                My Enrollments
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  becomeEducator();
                }}
                className="w-full text-left py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                {isEducator ? "Educator Dashboard" : "Become Educator"}
              </button>
            </div>
          ) : (
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openSignIn();
                }}
                className="w-full py-2 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg text-center"
              >
                Log In
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openSignIn();
                }}
                className="w-full py-2 text-sm font-medium text-white bg-blue-600 rounded-lg text-center shadow-sm"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default NavBar;
