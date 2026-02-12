import Url from "../models/url.model.js";
import redisClient from "../config/redis.js";

export const redirectUrl = async (req, res) => {
  try {
    const { shortUrl } = req.params;
    const code = shortUrl;

    console.log("Redirect request for code:", code);

    if (!code) {
      return res.status(400).send("Short URL code is required");
    }
    console.log("Checking Redis for key:", code);
    const cachedUrl = await redisClient.get(code);
    
    if (cachedUrl) {
      console.log("Cache hit:", cachedUrl);
      await Url.updateOne({ shortUrl: code }, { $inc: { clickCount: 1 } });
      return res.redirect(cachedUrl);
    }

    console.log("Cache miss, checking database");
    const url = await Url.findOne({ shortUrl: code });
    
    console.log("Database result:", url);
    
    if (!url) {
      return res.status(404).send("URL not found");
    }
    if (url.expiresAt && url.expiresAt < new Date()) {
      return res.status(410).send("URL expired");
    }
    if (!url.originalUrl) {
      console.error("Invalid DB record - missing originalUrl:", url);
      return res.status(500).send("Corrupted URL record");
    }

    console.log("Attempting to cache - key:", code, "value:", url.originalUrl);
    await redisClient.set(code, url.originalUrl);

    url.clickCount++;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    console.error("Error in redirectUrl:", error);
    console.error("Error stack:", error.stack);
    res.status(500).send("Internal server error");
  }
};