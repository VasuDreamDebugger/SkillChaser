import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  const { currency, calculateAvgRating } = useContext(AppContext);
  const { courseThumbnail, courseTitle, educator, coursePrice, discount } =
    course;
  const rating = calculateAvgRating(course);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Link
      to={"/course/" + course._id}
      className="border border-gray-500/30 pb-6 overflow-hidden rounded-lg transform transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 flex flex-col h-full"
      onClick={() => {
        scrollTo(0, 0);
      }}
    >
      <div className="w-full aspect-video bg-gray-200 relative">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-300 animate-pulse"></div>
        )}
        <img 
          src={courseThumbnail} 
          alt={courseTitle} 
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`} 
        />
      </div>
      <div className="p-3 text-left flex flex-col flex-grow">
        <h3 className="text-base font-semibold line-clamp-2">{courseTitle}</h3>
        <p className="text-gray-500 mt-1 flex-grow">{educator.name}</p>
        <div className="flex items-center space-x-2 mt-2">
          <p className="text-yellow-700">{rating}</p>
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                src={i < Math.floor(rating) ? assets.star : assets.star_blank}
                alt="star"
                className="w-3.5 h-3.5"
              />
            ))}
          </div>
          <p className="text-gray-500">{course.courseRatings.length}</p>
        </div>
        <p className="text-base font-semibold text-gray-800 mt-2">
          {currency + " "}
          {(coursePrice - discount * (coursePrice / 100)).toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default CourseCard;
