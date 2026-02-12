import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import shortenRoutes from "./routes/shorten.route.js";
import redirectRoutes from "./routes/redirect.route.js"
import analyticsRoutes from "./routes/analytics.route.js";
import authRoutes from "./routes/auth.route.js";
dotenv.config();
connectDB();

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(express.json()); 

app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use("/api", shortenRoutes);
app.use("/",redirectRoutes);
app.use("/api", analyticsRoutes);
app.use("/api/auth", authRoutes);
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
