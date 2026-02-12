import Url from "../models/url.model.js";

export const getAnalytics = async (req, res) => {
  try {
    const urls = await Url.find({})
      .sort({ clickCount: -1 }) 
      .select('originalUrl shortUrl clickCount expiresAt createdAt');

    res.status(200).json({ urls }); 
  } catch (error) {
    console.error("Error fetching analytics:", error);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
};