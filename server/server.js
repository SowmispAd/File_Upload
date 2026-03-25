import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import uploadRoutes from "./routes/uploadRoutes.js";
import postRoutes from "./routes/postRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/upload", uploadRoutes);
app.use("/api/posts", postRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("MongoDB connected");
});

app.listen(port, () => {
  console.log("Server running on port 3000");
});