import React, { useState, useEffect, useRef, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import uniqid from "uniqid";
import Quill from "quill";
import { assets } from "../../assets/assets";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const initialLectureDetails = {
  lectureTitle: "",
  lectureDuration: "",
  lectureUrl: "",
  lectureNotes: "",
  isPreviewFree: false,
};

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { backendUrl, getToken, isEducator } = useContext(AppContext);

  const [isLoading, setIsLoading] = useState(true);
  const [courseTitle, setCourseTitle] = useState("");
  const [coursePrice, setCoursePrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [image, setImage] = useState("");
  const [existingThumbnail, setExistingThumbnail] = useState("");
  const [chapters, setChapters] = useState([]);
  
  const [currentChapterId, setCurrentChapterId] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [lectureDetails, setLectureDetails] = useState(initialLectureDetails);
  
  const quillRef = useRef(null);
  const editorRef = useRef(null);

  // Fetch existing course data
  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const { data } = await axios.get(backendUrl + `/api/course/${id}`);
        if (data.success) {
          const course = data.courseData;
          setCourseTitle(course.courseTitle || "");
          setCoursePrice(course.coursePrice || 0);
          setDiscount(course.discount || 0);
          setExistingThumbnail(course.courseThumbnail || "");
          setChapters(course.courseContent || []);
          
          if (quillRef.current) {
            quillRef.current.root.innerHTML = course.courseDescription || "";
          }
        } else {
          toast.error(data.message || "Failed to load course");
        }
      } catch (error) {
        toast.error("Error fetching course data");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchCourseData();
    }
  }, [id, backendUrl]);

  // Initiate Quill only Once
  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
      });
    }
  }, [isLoading]);

  const handleChapter = (action, chapterId) => {
    if (action == "add") {
      const title = prompt("Enter Chapter Name:");
      if (title) {
        const newChapter = {
          chapterId: uniqid(),
          chapterTitle: title,
          chapterContent: [],
          collapsed: false,
          chapterOrder:
            chapters.length > 0 ? chapters.slice(-1)[0].chapterOrder + 1 : 1,
        };
        setChapters([...chapters, newChapter]);
      }
    } else if (action === "remove") {
      setChapters(
        chapters.filter((chapter) => chapter.chapterId !== chapterId)
      );
    } else if (action === "toggle") {
      setChapters(
        chapters.map((chapter) =>
          chapter.chapterId === chapterId
            ? { ...chapter, collapsed: !chapter.collapsed }
            : chapter
        )
      );
    }
  };

  const handleLecture = (action, chapterId, lectureIndex) => {
    if (action == "add") {
      setCurrentChapterId(chapterId);
      setShowPopup(true);
    } else if (action === "remove") {
      setChapters(
        chapters.map((chapter) => {
          if (chapter.chapterId === chapterId) {
            chapter.chapterContent.splice(lectureIndex, 1);
          }
          return chapter;
        })
      );
    }
  };

  const resetLectureDetails = () => {
    setLectureDetails(initialLectureDetails);
  };

  const addLecture = () => {
    setChapters(
      chapters.map((chapter) => {
        if (chapter.chapterId === currentChapterId) {
          const newLecture = {
            ...lectureDetails,
            lectureId: uniqid(),
            lectureOrder:
              chapter.chapterContent.length > 0
                ? chapter.chapterContent.slice(-1)[0].lectureOrder + 1
                : 1,
          };
          chapter.chapterContent.push(newLecture);
        }
        return chapter;
      })
    );
    setShowPopup(false);
    resetLectureDetails();
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      if (!isEducator) {
        toast.error("Not authorized");
        return;
      }

      const courseData = {
        courseTitle,
        courseDescription: quillRef.current ? quillRef.current.root.innerHTML : "",
        coursePrice: Number(coursePrice),
        discount: Number(discount),
        courseContent: chapters,
      };

      const formData = new FormData();
      formData.append("courseData", JSON.stringify(courseData));
      if (image) {
        formData.append("image", image);
      }

      const token = await getToken();
      
      const { data } = await axios.put(
        backendUrl + `/api/educator/course/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success(data.message || "Course updated successfully");
        navigate("/educator/my-courses");
      } else {
        toast.error(data.message || "Failed to update course");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-scroll flex flex-col items-start justify-between md:p-8 md:pb-0 p-4 pt-8 pb-0">
      <div className="w-full mb-4 flex justify-between items-center">
        <h2 className="text-xl font-medium">Edit Course</h2>
        <button 
          onClick={() => navigate("/educator/my-courses")}
          className="text-gray-500 hover:text-black transition"
        >
          &larr; Back to My Courses
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col lg:flex-row gap-8 w-full text-gray-500 mb-10"
      >
        {/* Left Column: Basic Details */}
        <div className="flex flex-col gap-4 w-full lg:w-1/3">
          <div className="flex flex-col gap-1">
            <p className="font-medium text-gray-700">Course Title</p>
            <input
              type="text"
              placeholder="Type here"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500"
              required
              onChange={(e) => setCourseTitle(e.target.value)}
              value={courseTitle}
            />
          </div>
          
          <div className="flex flex-col gap-1">
            <p className="font-medium text-gray-700">Description</p>
            <div ref={editorRef} className="bg-white"></div>
          </div>
          
          <div className="flex gap-4 w-full">
            <div className="flex flex-col gap-1 w-1/2">
              <p className="font-medium text-gray-700">Course Price</p>
              <input
                type="number"
                onChange={(e) => setCoursePrice(e.target.value)}
                value={coursePrice}
                placeholder="0"
                className="outline-none py-2 px-3 rounded border border-gray-500 w-full"
                min={0}
                required
              />
            </div>
            <div className="flex flex-col gap-1 w-1/2">
              <p className="font-medium text-gray-700">Discount %</p>
              <input
                onChange={(e) => setDiscount(e.target.value)}
                value={discount}
                type="number"
                placeholder="0"
                min={0}
                max={100}
                className="outline-none py-2 px-3 rounded border border-gray-500 w-full"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1 mt-2">
            <p className="font-medium text-gray-700">Course Thumbnail</p>
            <label htmlFor="thumbnailImage" className="flex items-center gap-3 cursor-pointer">
              <img
                src={assets.file_upload_icon}
                alt="upload"
                className="p-3 bg-blue-500 rounded"
              />
              <input
                type="file"
                id="thumbnailImage"
                onChange={(e) => setImage(e.target.files[0])}
                accept="image/*"
                hidden
              />
              <div className="h-20 w-32 border border-gray-300 rounded overflow-hidden flex items-center justify-center bg-gray-50">
                {image ? (
                  <img
                    className="w-full h-full object-cover"
                    src={URL.createObjectURL(image)}
                    alt="New thumbnail"
                  />
                ) : existingThumbnail ? (
                  <img
                    className="w-full h-full object-cover"
                    src={existingThumbnail}
                    alt="Current thumbnail"
                  />
                ) : (
                  <span className="text-xs text-gray-400">No Image</span>
                )}
              </div>
            </label>
            <p className="text-xs text-gray-400 italic">Upload a new image to replace the current thumbnail.</p>
          </div>
          
          <button type="submit" className="bg-black text-white py-3 px-8 rounded mt-6 w-full font-medium hover:bg-gray-800 transition">
            Save Changes
          </button>
        </div>

        {/* Right Column: Chapters & Lectures */}
        <div className="flex flex-col gap-4 w-full lg:w-2/3">
          <div className="flex justify-between items-center mb-2">
            <p className="font-medium text-gray-700 text-lg">Course Content Editor</p>
            <div
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg cursor-pointer font-medium hover:bg-blue-200 transition"
              onClick={() => handleChapter("add")}
            >
              + Add Chapter
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            {chapters.length === 0 ? (
              <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">No chapters added yet. Click "+ Add Chapter" to start building your course.</p>
              </div>
            ) : null}

            {chapters.map((chapter, chapterIndex) => (
              <div key={chapter.chapterId} className="bg-white border shadow-sm rounded-lg overflow-hidden">
                <div className="flex flex-col justify-between items-center p-4">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                      <div 
                        onClick={() => handleChapter("toggle", chapter.chapterId)}
                        className="p-1 rounded hover:bg-gray-100 cursor-pointer transition-colors"
                      >
                        <img
                          src={assets.dropdown_icon}
                          width={14}
                          alt="toggle"
                          className={`transition-transform duration-200 ${
                            chapter.collapsed ? "-rotate-90" : "rotate-0"
                          }`}
                        />
                      </div>
                      <span className="font-semibold text-gray-800 text-lg">
                        {chapterIndex + 1}. {chapter.chapterTitle}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500 text-sm bg-gray-100 px-2 py-1 rounded">
                        {chapter.chapterContent.length} Lectures
                      </span>
                      <img
                        src={assets.cross_icon}
                        alt="delete"
                        className="cursor-pointer opacity-50 hover:opacity-100 transition"
                        title="Delete Chapter"
                        onClick={() => {
                          if(window.confirm("Are you sure you want to delete this chapter?")) {
                            handleChapter("remove", chapter.chapterId);
                          }
                        }}
                      />
                    </div>
                  </div>

                  {!chapter.collapsed && (
                    <div className="w-full mt-4 pt-4 border-t">
                      {chapter.chapterContent.map((lecture, lectureIndex) => (
                        <div
                          key={lectureIndex}
                          className="flex justify-between items-center p-3 mb-2 bg-gray-50 rounded border border-gray-100 group"
                        >
                          <div className="flex flex-col gap-1">
                            <span className="font-medium text-gray-700">
                              {lectureIndex + 1}. {lecture.lectureTitle}
                            </span>
                            <div className="flex gap-3 text-xs text-gray-500">
                              <span>⏱ {lecture.lectureDuration} mins</span>
                              <a
                                href={lecture.lectureUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-500 hover:underline flex items-center gap-1"
                              >
                                View Video
                              </a>
                              {lecture.isPreviewFree && (
                                <span className="bg-green-100 text-green-700 px-1.5 rounded">Free Preview</span>
                              )}
                            </div>
                          </div>
                          <img
                            src={assets.cross_icon}
                            alt="remove lecture"
                            className="cursor-pointer opacity-40 hover:opacity-100 transition"
                            title="Delete Lecture"
                            onClick={() => handleLecture("remove", chapter.chapterId, lectureIndex)}
                          />
                        </div>
                      ))}
                      
                      <div
                        className="inline-flex items-center gap-2 text-sm text-blue-600 bg-blue-50/50 hover:bg-blue-50 p-2 px-3 rounded cursor-pointer mt-2 transition border border-dashed border-blue-200"
                        onClick={() => handleLecture("add", chapter.chapterId)}
                      >
                        <span>+ Add Lecture</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Lecture Popup */}
        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-900/50 z-50 backdrop-blur-sm">
            <div className="bg-white text-gray-700 p-6 rounded-lg shadow-xl relative w-full max-w-md">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-semibold text-gray-800">Add New Lecture</h2>
                <img
                  src={assets.cross_icon}
                  onClick={() => {
                    setShowPopup(false);
                    resetLectureDetails();
                  }}
                  className="w-4 cursor-pointer opacity-50 hover:opacity-100"
                  alt="close"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-sm font-medium mb-1">Lecture Title</p>
                  <input
                    type="text"
                    className="w-full border border-gray-300 focus:border-blue-500 outline-none rounded py-2 px-3"
                    value={lectureDetails.lectureTitle}
                    onChange={(e) =>
                      setLectureDetails({
                        ...lectureDetails,
                        lectureTitle: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <p className="text-sm font-medium mb-1">Duration (minutes)</p>
                  <input
                    type="number"
                    className="w-full border border-gray-300 focus:border-blue-500 outline-none rounded py-2 px-3"
                    value={lectureDetails.lectureDuration}
                    onChange={(e) =>
                      setLectureDetails({
                        ...lectureDetails,
                        lectureDuration: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <p className="text-sm font-medium mb-1">Lecture URL</p>
                  <input
                    type="text"
                    placeholder="https://youtu.be/..."
                    className="w-full border border-gray-300 focus:border-blue-500 outline-none rounded py-2 px-3"
                    value={lectureDetails.lectureUrl}
                    onChange={(e) =>
                      setLectureDetails({
                        ...lectureDetails,
                        lectureUrl: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="flex items-center gap-3 mt-2 p-3 bg-gray-50 rounded border">
                  <input
                    type="checkbox"
                    id="freePreview"
                    className="w-4 h-4 text-blue-600 rounded border-gray-300"
                    checked={lectureDetails.isPreviewFree}
                    onChange={(e) =>
                      setLectureDetails({
                        ...lectureDetails,
                        isPreviewFree: e.target.checked,
                      })
                    }
                  />
                  <label htmlFor="freePreview" className="text-sm font-medium cursor-pointer">
                    Is this a free preview lecture?
                  </label>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowPopup(false);
                    resetLectureDetails();
                  }}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition"
                >
                  Cancel
                </button>
                <button
                  onClick={addLecture}
                  type="button"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition font-medium"
                >
                  Add Lecture
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default EditCourse;
