import Url from "../models/url.model.js";
import { nanoid } from "nanoid";
import redisClient from "../config/redis.js";

export const createShortUrl = async (req, res) => {
  try {
    const { originalUrl, expiryDays } = req.body;
    if (!originalUrl) {
      return res.status(400).json({ error: "originalUrl is required" });
    }
    const existingUrl = await Url.findOne({ originalUrl });
    
    if (existingUrl) {
      console.log("Existing URL found:", existingUrl);
      console.log("Attempting to cache - key:", existingUrl.shortUrl, "value:", existingUrl.originalUrl);
      if (existingUrl.originalUrl) {
        await redisClient.set(existingUrl.shortUrl, existingUrl.originalUrl);
      } else {
        console.error("Existing URL has no originalUrl field!");
      }
      
      return res.status(200).json({
        shortUrl: `http://localhost:5000/${existingUrl.shortUrl}`
      });
    }
    const shortUrl = nanoid(7);
    const expiresAt = new Date();
    const days = expiryDays ? Number(expiryDays) : 30;
    expiresAt.setDate(expiresAt.getDate() + days);

    console.log("Creating new URL - originalUrl:", originalUrl, "shortUrl:", shortUrl);
    const url = await Url.create({
      originalUrl,
      shortUrl,
      expiresAt
    });

    console.log("Created URL:", url);
    console.log("Attempting to cache - key:", shortUrl, "value:", originalUrl);
    if (originalUrl && shortUrl) {
      await redisClient.set(shortUrl, originalUrl);
    } else {
      console.error("Cannot cache - missing data:", { shortUrl, originalUrl });
    }

    res.status(201).json({
      shortUrl: `http://localhost:5000/${shortUrl}`
    });
  } catch (error) {
    console.error("Error in createShortUrl:", error);
    console.error("Error stack:", error.stack);
    res.status(500).json({ error: "Internal server error" });
  }
};