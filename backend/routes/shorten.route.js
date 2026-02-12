
import express from "express";
import { createShortUrl } from "../controllers/shorten.controller.js";
import protect from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/url/shorten", protect, createShortUrl);
// router.get("/:code", redirectUrl);

export default router;
