// server.js
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

// Routes
import router from "./routes/auth.route.js";
import reportRouter from "./routes/report.route.js";
import readReportRouter from "./routes/readReport.route.js"; // ✅ ES Module

// Load .env
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// CORS setup
const allowedOrigins = ["http://localhost:3000", "http://localhost:5173"];
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// Routes
app.use("/api/auth", router);
app.use("/api/reports", reportRouter);
app.use("/api/reports/read", readReportRouter); // ✅ PDF scan route

// Cloudinary keys check
console.log("CLOUD NAME:", process.env.CLOUDINARY_CLOUD_NAME || "❌ Missing");
console.log("API KEY:", process.env.CLOUDINARY_API_KEY || "❌ Missing");
console.log("API SECRET:", process.env.CLOUDINARY_API_SECRET ? "✅ Loaded" : "❌ Missing");

// Gemini AI key check
console.log(
  "GEMEN API KEY:",
  process.env.GEMEN_API_KEY ? "✅ Loaded" : "❌ Missing"
);

// Start server
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
