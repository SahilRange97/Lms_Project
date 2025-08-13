import { Redis } from "ioredis"
require("dotenv").config()

const redisClient = () => {
    if (process.env.REDIS_URL) {
        console.log(`Redis connected with server: ${process.env.REDIS_URL}`);
        return process.env.REDIS_URL;
    }
    throw new Error("Redis URL is not defined");
}

export const redis = new Redis(redisClient());