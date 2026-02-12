import { createClient } from "redis";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.REDIS_URL) {
  throw new Error("REDIS_URL is missing");
}

const redisClient = createClient({
  url: process.env.REDIS_URL,
  socket: {
    tls: true,             
    rejectUnauthorized: false
  }
});

redisClient.on("error", (err) => {
  console.error("Redis error:", err);
});

await redisClient.connect();
console.log("Redis server connected");

export default redisClient;
