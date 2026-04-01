import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import predictionRoutes from "./routes/predictionRoutes.js";

dotenv.config();

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ Mongo connected");
} catch (error) {
  console.error(error);
}

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api", predictionRoutes);
app.listen(process.env.PORT || 5000, () => console.log("🚀 Backend running"));
