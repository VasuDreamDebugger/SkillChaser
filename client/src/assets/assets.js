import logo from "./logo.svg";
import logo_dark from "./logo_dark.svg";
import search_icon from "./search_icon.svg";
import cross_icon from "./cross_icon.svg";
import upload_area from "./upload_area.svg";
import sketch from "./sktech.svg";
import microsoft_logo from "./microsoft_logo.svg";
import walmart_logo from "./walmart_logo.svg";
import accenture_logo from "./accenture_logo.svg";
import adobe_logo from "./adobe_logo.svg";
import paypal_logo from "./paypal_logo.svg";
import course_1_thumbnail from "./course_1.png";
import course_2_thumbnail from "./course_2.png";
import course_3_thumbnail from "./course_3.png";
import course_4_thumbnail from "./course_4.png";
import star from "./rating_star.svg";
import star_blank from "./star_dull_icon.svg";
import profile_img_1 from "./profile_img_1.png";
import profile_img_2 from "./profile_img_2.png";
import profile_img_3 from "./profile_img_3.png";
import arrow_icon from "./arrow_icon.svg";
import down_arrow_icon from "./down_arrow_icon.svg";
import time_left_clock_icon from "./time_left_clock_icon.svg";
import time_clock_icon from "./time_clock_icon.svg";
import user_icon from "./user_icon.svg";
import home_icon from "./home_icon.svg";
import add_icon from "./add_icon.svg";
import my_course_icon from "./my_course_icon.svg";
import person_tick_icon from "./person_tick_icon.svg";
import facebook_icon from "./facebook_icon.svg";
import instagram_icon from "./instagram_icon.svg";
import twitter_icon from "./twitter_icon.svg";
import file_upload_icon from "./file_upload_icon.svg";
import appointments_icon from "./appointments_icon.svg";
import earning_icon from "./earning_icon.svg";
import dropdown_icon from "./dropdown_icon.svg";
import patients_icon from "./patients_icon.svg";
import play_icon from "./play_icon.svg";
import blue_tick_icon from "./blue_tick_icon.svg";
import course_4 from "./course_4.png";
import profile_img from "./profile_img.png";
import profile_img2 from "./profile_img2.png";
import profile_img3 from "./profile_img3.png";
import lesson_icon from "./lesson_icon.svg";

export const assets = {
  logo,
  search_icon,
  sketch,
  microsoft_logo,
  walmart_logo,
  accenture_logo,
  adobe_logo,
  paypal_logo,
  course_1_thumbnail,
  course_2_thumbnail,
  course_3_thumbnail,
  course_4_thumbnail,
  star,
  star_blank,
  profile_img_1,
  profile_img_2,
  profile_img_3,
  arrow_icon,
  dropdown_icon,
  cross_icon,
  upload_area,
  logo_dark,
  down_arrow_icon,
  time_left_clock_icon,
  time_clock_icon,
  user_icon,
  home_icon,
  add_icon,
  my_course_icon,
  person_tick_icon,
  facebook_icon,
  instagram_icon,
  twitter_icon,
  course_4,
  file_upload_icon,
  appointments_icon,
  earning_icon,
  patients_icon,
  profile_img,
  profile_img2,
  profile_img3,
  play_icon,
  blue_tick_icon,
  lesson_icon,
};

export const dummyEducatorData = {
  _id: "675ac1512100b91a6d9b8b24",
  name: "GreatStack",
  email: "user.greatstack@gmail.com",
  imageUrl:
    "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18yclFkaDBOMmFqWnBoTTRBOXZUanZxVlo0aXYifQ",
  createdAt: "2024-12-12T10:56:17.930Z",
  updatedAt: "2024-12-12T10:56:17.930Z",
  __v: 0,
};

export const dummyTestimonial = [
  {
    name: "Donald Jackman",
    role: "SWE 1 @ Amazon",
    image: assets.profile_img_1,
    rating: 5,
    feedback:
      "I've been using Imagify for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
  },
  {
    name: "Richard Nelson",
    role: "SWE 2 @ Samsung",
    image: assets.profile_img_2,
    rating: 4,
    feedback:
      "I've been using Imagify for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
  },
  {
    name: "James Washington",
    role: "SWE 2 @ Google",
    image: assets.profile_img_3,
    rating: 4.5,
    feedback:
      "I've been using Imagify for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
  },
];

export const dummyDashboardData = {
  totalEarnings: 707.38,
  enrolledStudentsData: [
    {
      courseTitle: "Introduction to JavaScript",
      student: {
        _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
        name: "Great Stack",
        imageUrl:
          "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
      },
    },
    {
      courseTitle: "Advanced Python Programming",
      student: {
        _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
        name: "Great Stack",
        imageUrl:
          "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
      },
    },
    {
      courseTitle: "Web Development Bootcamp",
      student: {
        _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
        name: "Great Stack",
        imageUrl:
          "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
      },
    },
    {
      courseTitle: "Data Science with Python",
      student: {
        _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
        name: "Great Stack",
        imageUrl:
          "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
      },
    },
    {
      courseTitle: "Cybersecurity Basics",
      student: {
        _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
        name: "Great Stack",
        imageUrl:
          "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
      },
    },
  ],
  totalCourses: 8,
};

export const dummyStudentEnrolled = [
  {
    student: {
      _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
      name: "GreatStack",
      imageUrl:
        "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
    },
    courseTitle: "Introduction to JavaScript",
    purchaseDate: "2024-12-20T08:39:55.509Z",
  },
  {
    student: {
      _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
      name: "GreatStack",
      imageUrl:
        "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
    },
    courseTitle: "Introduction to JavaScript",
    purchaseDate: "2024-12-20T08:59:49.964Z",
  },
  {
    student: {
      _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
      name: "GreatStack",
      imageUrl:
        "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
    },
    courseTitle: "Advanced Python Programming",
    purchaseDate: "2024-12-20T11:03:42.931Z",
  },
  {
    student: {
      _id: "user_2qQlvXyr02B4Bq6hT0Gvaa5fT9V",
      name: "GreatStack",
      imageUrl:
        "https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJodHRwczovL2ltYWdlcy5jbGVyay5kZXYvb2F1dGhfZ29vZ2xlL2ltZ18ycVFsdmFMSkw3ckIxNHZMU2o4ZURWNEtmR2IifQ",
    },
    courseTitle: "Web Development Bootcamp",
    purchaseDate: "2024-12-20T11:04:48.798Z",
  },
];

export const dummyCourses = [
  {
    _id: "course_1",
    courseTitle: "Complete React Developer in 2025 (w/ Redux, Hooks, GraphQL)",
    courseDescription:
      "<h2>Master React Modern Practices</h2><p>Learn React from the ground up, including Hooks, Redux Toolkit, Context API, Next.js, and more. This course is built for both beginners and experienced developers wanting to master modern web development.</p><ul><li>Build enterprise-level React applications</li><li>Master Redux state management</li><li>Learn routing with React Router</li></ul>",
    coursePrice: 89.99,
    isPublished: true,
    discount: 20,
    courseContent: [
      {
        chapterId: "chapter1",
        chapterOrder: 1,
        chapterTitle: "React Basics",
        chapterContent: [
          {
            lectureId: "lecture1",
            lectureTitle: "What is React?",
            lectureDuration: 12,
            lectureUrl: "https://youtu.be/SqcY0GlETPk",
            isPreviewFree: true,
            lectureOrder: 1,
          },
          {
            lectureId: "lecture2",
            lectureTitle: "Setting Up Development Environment",
            lectureDuration: 18,
            lectureUrl: "https://youtu.be/SqcY0GlETPk",
            isPreviewFree: false,
            lectureOrder: 2,
          },
        ],
      },
    ],
    educator: dummyEducatorData,
    enrolledStudents: [],
    courseRatings: [
      { userId: "user1", rating: 5, _id: "r1" },
      { userId: "user2", rating: 4.5, _id: "r2" },
    ],
    createdAt: "2024-12-17T08:16:53.622Z",
    updatedAt: "2025-01-02T04:47:44.701Z",
    courseThumbnail: "https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto,w_600/https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "course_2",
    courseTitle: "Node.js, Express, MongoDB & More: The Complete Bootcamp",
    courseDescription:
      "<h2>Build fast, scalable backend systems</h2><p>Master Node.js by building a real-world RESTful API and web app. Learn Express, MongoDB, Mongoose, Security, Authentication, Deployment, and more.</p><ul><li>Build a complete API with Express</li><li>Connect to a MongoDB Database</li><li>Implement JWT Authentication</li></ul>",
    coursePrice: 99.99,
    isPublished: true,
    discount: 15,
    courseContent: [
      {
        chapterId: "chapter1",
        chapterOrder: 1,
        chapterTitle: "Introduction to Node.js",
        chapterContent: [
          {
            lectureId: "lecture1",
            lectureTitle: "Node.js Architecture",
            lectureDuration: 15,
            lectureUrl: "https://youtu.be/Oe421EPjeBE",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: dummyEducatorData,
    enrolledStudents: [],
    courseRatings: [
      { userId: "user1", rating: 4.8, _id: "r3" },
    ],
    createdAt: "2024-12-17T08:16:53.622Z",
    updatedAt: "2025-01-02T06:47:54.446Z",
    courseThumbnail: "https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto,w_600/https://images.unsplash.com/photo-1618477247222-ac60ceb1a995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "course_3",
    courseTitle: "UI/UX Design Masterclass: Strategy, Design, Prototyping",
    courseDescription:
      "<h2>Create stunning and intuitive user interfaces</h2><p>Learn Figma, Wireframing, Prototyping, and the entire UX design process. Build beautiful web and mobile app designs from scratch.</p><ul><li>Master Figma for UI design</li><li>Understand UX principles</li><li>Create interactive prototypes</li></ul>",
    coursePrice: 79.99,
    isPublished: true,
    discount: 25,
    courseContent: [
      {
        chapterId: "chapter1",
        chapterOrder: 1,
        chapterTitle: "Figma Fundamentals",
        chapterContent: [
          {
            lectureId: "lecture1",
            lectureTitle: "Getting Started with Figma",
            lectureDuration: 22,
            lectureUrl: "https://youtu.be/jwMmCEX1iXw",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: dummyEducatorData,
    enrolledStudents: [],
    courseRatings: [
      { userId: "user1", rating: 4.9, _id: "r4" },
    ],
    createdAt: "2024-12-27T11:30:00.000Z",
    updatedAt: "2024-12-31T04:14:49.773Z",
    courseThumbnail: "https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto,w_600/https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "course_4",
    courseTitle: "DevOps Bootcamp: Docker, Kubernetes & CI/CD",
    courseDescription:
      "<h2>Automate, deploy, and scale apps like a pro</h2><p>Learn DevOps from scratch. Master Docker containers, Kubernetes orchestration, and continuous integration using GitHub Actions.</p><ul><li>Containerize apps with Docker</li><li>Orchestrate with Kubernetes</li><li>Set up CI/CD pipelines</li></ul>",
    coursePrice: 109.99,
    isPublished: true,
    discount: 30,
    courseContent: [
      {
        chapterId: "chapter1",
        chapterOrder: 1,
        chapterTitle: "Docker Basics",
        chapterContent: [
          {
            lectureId: "lecture1",
            lectureTitle: "What is a Container?",
            lectureDuration: 20,
            lectureUrl: "https://youtu.be/3c-iBn73dVU",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: dummyEducatorData,
    enrolledStudents: [],
    courseRatings: [
      { userId: "user1", rating: 4.7, _id: "r5" },
    ],
    createdAt: "2024-12-17T08:16:53.622Z",
    updatedAt: "2024-12-31T05:31:27.290Z",
    courseThumbnail: "https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto,w_600/https://images.unsplash.com/photo-1618331835717-801e976710b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "course_5",
    courseTitle: "100 Days of Code: The Complete Python Pro Bootcamp",
    courseDescription:
      "<h2>Master Python by building 100 projects in 100 days</h2><p>Learn Python for Data Science, Automation, Game Development, web scraping, web development and machine learning.</p><ul><li>Master Python Programming</li><li>Build 100 real-world projects</li><li>Create web apps with Flask</li></ul>",
    coursePrice: 89.99,
    isPublished: true,
    discount: 10,
    courseContent: [
      {
        chapterId: "chapter1",
        chapterOrder: 1,
        chapterTitle: "Python Fundamentals",
        chapterContent: [
          {
            lectureId: "lecture1",
            lectureTitle: "Variables and Data Types",
            lectureDuration: 18,
            lectureUrl: "https://youtu.be/kqtD5dpn9C8",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: dummyEducatorData,
    enrolledStudents: [],
    courseRatings: [
      { userId: "user1", rating: 5.0, _id: "r6" },
    ],
    createdAt: "2024-12-17T08:16:53.622Z",
    updatedAt: "2024-12-31T05:32:55.357Z",
    courseThumbnail: "https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto,w_600/https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "course_6",
    courseTitle: "Advanced Machine Learning & Deep Learning",
    courseDescription:
      "<h2>Build scalable AI solutions</h2><p>Learn the mathematics and code behind Artificial Intelligence. Master Neural Networks, TensorFlow, and PyTorch for advanced predictions and classifications.</p><ul><li>Build deep neural networks</li><li>Implement NLP and Vision models</li><li>Deploy AI apps to production</li></ul>",
    coursePrice: 119.99,
    isPublished: true,
    discount: 15,
    courseContent: [
      {
        chapterId: "chapter1",
        chapterOrder: 1,
        chapterTitle: "Intro to Neural Networks",
        chapterContent: [
          {
            lectureId: "lecture1",
            lectureTitle: "How Neural Networks Work",
            lectureDuration: 25,
            lectureUrl: "https://youtu.be/aircAruvnKk",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: dummyEducatorData,
    enrolledStudents: [],
    courseRatings: [
      { userId: "user1", rating: 4.9, _id: "r7" },
    ],
    createdAt: "2024-12-27T10:00:00.000Z",
    updatedAt: "2024-12-31T09:57:48.992Z",
    courseThumbnail: "https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto,w_600/https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "course_7",
    courseTitle: "Fullstack Web3 and Smart Contract Development",
    courseDescription:
      "<h2>The ultimate guide to building decentralized applications</h2><p>Learn Solidity, Ethereum, Hardhat, Ethers.js, and Next.js to build modern DApps.</p><ul><li>Write secure Smart Contracts</li><li>Deploy to Ethereum testnets</li><li>Connect React apps to Web3</li></ul>",
    coursePrice: 129.99,
    isPublished: true,
    discount: 20,
    courseContent: [
      {
        chapterId: "chapter1",
        chapterOrder: 1,
        chapterTitle: "Blockchain Basics",
        chapterContent: [
          {
            lectureId: "lecture1",
            lectureTitle: "What is Blockchain?",
            lectureDuration: 14,
            lectureUrl: "https://youtu.be/gyMwXuJrbJQ",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: dummyEducatorData,
    enrolledStudents: [],
    courseRatings: [
      { userId: "user1", rating: 4.6, _id: "r8" },
    ],
    createdAt: "2024-12-17T08:16:53.622Z",
    updatedAt: "2025-01-02T06:53:59.753Z",
    courseThumbnail: "https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto,w_600/https://images.unsplash.com/photo-1639762681485-074b7f4fc8fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    _id: "course_8",
    courseTitle: "Advanced CSS and Sass: Flexbox, Grid, Animations",
    courseDescription:
      "<h2>The most advanced and modern CSS course on the internet</h2><p>Master advanced CSS concepts like Flexbox, CSS Grid, custom properties, and Sass. Create beautiful, responsive layouts and animations.</p><ul><li>Build complex CSS Grid layouts</li><li>Master Flexbox for alignments</li><li>Write modular Sass architecture</li></ul>",
    coursePrice: 69.99,
    isPublished: true,
    discount: 0,
    courseContent: [
      {
        chapterId: "chapter1",
        chapterOrder: 1,
        chapterTitle: "Sass Fundamentals",
        chapterContent: [
          {
            lectureId: "lecture1",
            lectureTitle: "Variables and Nesting",
            lectureDuration: 10,
            lectureUrl: "https://youtu.be/Zz6eOVaaelI",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: dummyEducatorData,
    enrolledStudents: [],
    courseRatings: [
      { userId: "user1", rating: 4.8, _id: "r9" },
    ],
    createdAt: "2024-12-17T08:16:53.622Z",
    updatedAt: "2025-01-02T06:56:13.208Z",
    courseThumbnail: "https://res.cloudinary.com/demo/image/fetch/f_auto,q_auto,w_600/https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];
