import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/Course.js";
import User from "./models/User.js";

dotenv.config();

const rawCourses = [
  {
    title: "React Fundamentals",
    category: "Frontend",
    instructor: "Codevolution",
    thumbnail: "https://img.youtube.com/vi/bMknfKXIFA8/maxresdefault.jpg",
    chapters: [
      {
        title: "Getting Started",
        lectures: [
          {
            title: "Introduction to React",
            duration: "10:20",
            videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8"
          },
          {
            title: "React Setup & Tooling",
            duration: "12:10",
            videoUrl: "https://www.youtube.com/embed/w7ejDZ8SWv8"
          }
        ]
      },
      {
        title: "Core Concepts",
        lectures: [
          {
            title: "Components & Props",
            duration: "14:30",
            videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0"
          },
          {
            title: "State & Events",
            duration: "18:00",
            videoUrl: "https://www.youtube.com/embed/O6P86uwfdR0"
          }
        ]
      }
    ]
  },
  {
    title: "Node.js & Express",
    category: "Backend",
    instructor: "Traversy Media",
    thumbnail: "https://img.youtube.com/vi/fBNz5xF-Kx4/maxresdefault.jpg",
    chapters: [
      {
        title: "Node Basics",
        lectures: [
          {
            title: "Intro to Node.js",
            duration: "11:00",
            videoUrl: "https://www.youtube.com/embed/fBNz5xF-Kx4"
          },
          {
            title: "Modules & File System",
            duration: "13:45",
            videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4"
          }
        ]
      },
      {
        title: "Express Framework",
        lectures: [
          {
            title: "Express Basics",
            duration: "16:20",
            videoUrl: "https://www.youtube.com/embed/L72fhGm1tfE"
          },
          {
            title: "Routing & Middleware",
            duration: "20:00",
            videoUrl: "https://www.youtube.com/embed/SccSCuHhOw0"
          }
        ]
      }
    ]
  },
  {
    title: "MongoDB Crash Course",
    category: "Database",
    instructor: "Web Dev Simplified",
    thumbnail: "https://img.youtube.com/vi/ofme2o29ngU/maxresdefault.jpg",
    chapters: [
      {
        title: "MongoDB Basics",
        lectures: [
          {
            title: "Introduction to NoSQL",
            duration: "15:30",
            videoUrl: "https://www.youtube.com/embed/ofme2o29ngU"
          },
          {
            title: "CRUD Operations",
            duration: "22:15",
            videoUrl: "https://www.youtube.com/embed/pWbMrx5rVBE"
          }
        ]
      },
      {
        title: "Advanced MongoDB",
        lectures: [
          {
            title: "Mongoose & Schemas",
            duration: "19:40",
            videoUrl: "https://www.youtube.com/embed/2QQGWYe7IDU"
          },
          {
            title: "Aggregation Pipeline",
            duration: "25:10",
            videoUrl: "https://www.youtube.com/embed/DZBGEVgL2eE"
          }
        ]
      }
    ]
  },
  {
    title: "REST APIs with Express & MongoDB",
    category: "Backend",
    instructor: "Fireship",
    thumbnail: "https://img.youtube.com/vi/pKd0Rpw7O48/maxresdefault.jpg",
    chapters: [
      {
        title: "API Design",
        lectures: [
          {
            title: "What is a REST API?",
            duration: "12:50",
            videoUrl: "https://www.youtube.com/embed/pKd0Rpw7O48"
          },
          {
            title: "Building Endpoints",
            duration: "18:20",
            videoUrl: "https://www.youtube.com/embed/fgTGADljAeg"
          }
        ]
      },
      {
        title: "Testing & Security",
        lectures: [
          {
            title: "Testing with Postman",
            duration: "14:15",
            videoUrl: "https://www.youtube.com/embed/Z57566JBaVA"
          },
          {
            title: "API Security Best Practices",
            duration: "21:05",
            videoUrl: "https://www.youtube.com/embed/-MTSQjw5DrM"
          }
        ]
      }
    ]
  },
  {
    title: "Full Stack MERN",
    category: "Full Stack",
    instructor: "Academind",
    thumbnail: "https://img.youtube.com/vi/7CqJlxCEpgE/maxresdefault.jpg",
    chapters: [
      {
        title: "Frontend & Backend Connection",
        lectures: [
          {
            title: "MERN Stack Overview",
            duration: "16:45",
            videoUrl: "https://www.youtube.com/embed/7CqJlxCEpgE"
          },
          {
            title: "Authentication in MERN",
            duration: "28:30",
            videoUrl: "https://www.youtube.com/embed/O3BvH8O_wBw"
          }
        ]
      },
      {
        title: "State & Deployment",
        lectures: [
          {
            title: "Context API & State Management",
            duration: "22:10",
            videoUrl: "https://www.youtube.com/embed/ngc9gnGgUdA"
          },
          {
            title: "Deploying MERN Apps",
            duration: "30:00",
            videoUrl: "https://www.youtube.com/embed/CvCiNeLnZ00"
          }
        ]
      }
    ]
  },
  {
    title: "Tailwind CSS from Scratch",
    category: "CSS",
    instructor: "Traversy Media",
    thumbnail: "https://img.youtube.com/vi/UBOj6rqRUME/maxresdefault.jpg",
    chapters: [
      {
        title: "Getting Started with Tailwind",
        lectures: [
          {
            title: "Tailwind Crash Course",
            duration: "24:50",
            videoUrl: "https://www.youtube.com/embed/UBOj6rqRUME"
          },
          {
            title: "Configuration & Themes",
            duration: "15:20",
            videoUrl: "https://www.youtube.com/embed/dFgzHOX84xQ"
          }
        ]
      },
      {
        title: "Advanced Tailwind",
        lectures: [
          {
            title: "Responsive Design Patterns",
            duration: "18:40",
            videoUrl: "https://www.youtube.com/embed/tS7upsfwNWU"
          },
          {
            title: "Implementing Dark Mode",
            duration: "12:15",
            videoUrl: "https://www.youtube.com/embed/lCxcTsOHrjo"
          }
        ]
      }
    ]
  }
];

const parseDuration = (durationStr) => {
  const parts = durationStr.split(":");
  if (parts.length === 2) {
    return parseInt(parts[0], 10);
  }
  return 15;
};

const seedDB = async () => {
  try {
    console.log("Connecting to Database...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    console.log("Clearing existing Course data...");
    await Course.deleteMany({});
    console.log("Existing Course data cleared.");

    // Fallback educator ID if no users exist
    let educatorId = "675ac1512100b91a6d9b8b24";
    const user = await User.findOne({});
    if (user) {
      educatorId = user._id;
    }

    const formattedCourses = rawCourses.map((c, cIndex) => ({
      courseTitle: c.title,
      courseDescription: `<h2>${c.title}</h2><p>Learn ${c.category} with ${c.instructor}. This course will guide you through all the fundamental and advanced concepts.</p><ul><li>Understand the fundamentals of ${c.category}</li><li>Build real-world applications</li><li>Best practices and standard patterns</li></ul>`,
      courseThumbnail: c.thumbnail,
      coursePrice: 49.99 + cIndex * 10,
      discount: 10 + cIndex * 2,
      educator: educatorId,
      enrolledStudents: [],
      courseRatings: [],
      courseContent: c.chapters.map((ch, chIndex) => ({
        chapterId: `chap_${cIndex}_${chIndex}`,
        chapterOrder: chIndex + 1,
        chapterTitle: ch.title,
        chapterContent: ch.lectures.map((l, lIndex) => ({
          lectureId: `lec_${cIndex}_${chIndex}_${lIndex}`,
          lectureTitle: l.title,
          lectureDuration: parseDuration(l.duration),
          lectureUrl: l.videoUrl.replace("www.youtube.com/embed/", "youtu.be/"),
          lectureOrder: lIndex + 1,
          isPreviewFree: (chIndex === 0 && lIndex === 0) ? "true" : "false"
        }))
      }))
    }));

    console.log("Inserting new courses...");
    await Course.insertMany(formattedCourses);
    console.log("Seeding complete! Successfully inserted", formattedCourses.length, "courses.");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedDB();
