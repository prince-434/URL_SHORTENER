
import express from "express";
import { getAnalytics } from "../controllers/analytics.controller.js";
import {requireAdmin}  from "../middleware/adminMiddleware.js";
const router = express.Router();

//router.post("/shorten", createShortUrl);
router.get("/analytics", requireAdmin, getAnalytics);

export default router;
