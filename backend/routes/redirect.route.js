
import express from "express";
import { redirectUrl} from "../controllers/redirect.controller.js";

const router = express.Router();

//router.post("/shorten", createShortUrl);
router.get("/:shortUrl", redirectUrl);

export default router;
