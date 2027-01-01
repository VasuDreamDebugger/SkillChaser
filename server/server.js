// server.js
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";

import connectDB from "./configs/mongodb.js";
import connectCloudinary from "./configs/cloudinary.js";

import { clerkWebhooks, stripeWebhooks } from "./controllers/webhooks.js";
import educatorRoutes from "./routes/educatorRoutes.js";
import userRouter from "./routes/userRoutes.js";
import courseRouter from "./routes/courseRoutes.js";
import aiCourseRouter from "./routes/aiCourseRoutes.js";

const app = express();

// Configured CORS whitelist
const allowedOrigins = [
  "http://localhost:5175",
  "http://127.0.0.1:4173",
  "https://skill-chaser-frontend.vercel.app",
];
if (process.env.CLIENT_URL) {
  allowedOrigins.push(process.env.CLIENT_URL);
}

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, server-to-server, webhooks, or test runners)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS origin '${origin}' not allowed`));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "svix-id",
    "svix-timestamp",
    "svix-signature",
    "stripe-signature",
  ],
};

// Middlewares
app.use(cors(corsOptions));
app.use(clerkMiddleware());

// Routes that use JSON body
app.use("/api/educator", express.json(), educatorRoutes);
app.use("/api/user", express.json(), userRouter);
app.use("/api/course", express.json(), courseRouter);
app.use("/api/ai-courses", express.json(), aiCourseRouter);

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.get("/api/ping", (req, res) => {
  res.json({ ok: true, message: "pong from server" });
});

// Webhook routes MUST use raw body and come BEFORE any body parser for that path
app.post("/clerk", express.raw({ type: "application/json" }), clerkWebhooks);
app.post("/stripe", express.raw({ type: "application/json" }), stripeWebhooks);

// Start function (skip automatic port binding in test environment)
export const startServer = async () => {
  await connectDB();
  await connectCloudinary();

  if (process.env.ENVIRONMENT === "development") {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Local server running at http://localhost:${PORT}`);
    });
  }
};

const isTestEnv =
  process.env.NODE_ENV === "test" ||
  process.argv.some((arg) => arg.includes("test"));

if (!isTestEnv) {
  startServer().catch((err) => {
    console.error("Server startup error:", err);
  });
}

export default app;

// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("Hello directly from Windows Node.js!");
// });

// server.listen(3000, "0.0.0.0", () => {
//   console.log("Listening on http://0.0.0");
// });
